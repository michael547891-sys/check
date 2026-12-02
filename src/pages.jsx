import React, { useState, useEffect, useRef } from 'react';
import { useParams } from "react-router-dom";

export function Page() {
  const { page } = useParams();
  const [$content, setContent] = useState("");
  const contentRef = useRef(null);

  useEffect(() => {
    if (page === "verify") setContent("Hello verify");
    if (page === "check") setContent("Hello check");
    if (page === "validate") setContent("Hello validate");
  }, [page]);

  return React.createElement("span", { ref: contentRef }, $content);
}
