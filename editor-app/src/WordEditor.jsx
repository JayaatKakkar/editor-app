import React, { useState } from "react";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import { saveAs } from "file-saver";
import htmlDocx from "html-docx-js/dist/html-docx";
import * as mammoth from "mammoth";

const WordEditor = () => {
  const [content, setContent] = useState("");

  const handleSave = () => {
    const html = `<!DOCTYPE html><html><head><meta charset="utf-8"></head><body>${content}</body></html>`;
    const docxBlob = htmlDocx.asBlob(html);
    saveAs(docxBlob, "exported.docx");
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    const arrayBuffer = await file.arrayBuffer();
    const result = await mammoth.convertToHtml({ arrayBuffer });
    setContent(result.value);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>📝 Word Editor (React 19 Compatible)</h2>

      <CKEditor
        editor={ClassicEditor}
        data={content}
        onChange={(event, editor) => {
          setContent(editor.getData());
        }}
      />

      <div style={{ marginTop: 20 }}>
        <button onClick={handleSave}>💾 Export to DOCX</button>
        <input type="file" accept=".docx" onChange={handleFileUpload} style={{ marginLeft: 20 }} />
      </div>
    </div>
  );
};

export default WordEditor;