import { PRINT_SCALE } from "./constants.js";

export function captureAndPrint() {
  const element = document.body; // 캡처할 대상 (전체 페이지)

  html2canvas(element, { scale: PRINT_SCALE }).then(canvas => {
    const imgData = canvas.toDataURL("image/png"); // 캡처된 화면을 PNG로 변환

    const printWindow = window.open("", "_blank");
    if (!printWindow || printWindow.closed || typeof printWindow.closed == 'undefined') {
      alert("팝업 차단이 활성화되어 있습니다. 팝업 차단을 해제해주세요.");
      return;
    }

    printWindow.document.open();
    printWindow.document.write(`
      <html>
        <head>
          <title>프린트</title>
          <style>
          *{padding:0;margin:0;}
          body{text-align: center;display: flex; justify-content: center; align-items: center; }}
          img{border:0;max-width:100%;}
          </style>
        </head>
        <body>
          <img id="printImg" src="${imgData}" />
          <script>
            document.addEventListener("DOMContentLoaded", function() {
              setTimeout(function() {
                window.print();
                setTimeout(function() { window.close(); }, 100);
              }, 100);
            });
          <\/script>
        </body>
      </html>
    `);
    printWindow.document.close();
  }).catch(error => {
    console.error("캡처 중 오류 발생:", error);
    alert("화면 캡처에 실패했습니다.");
  });
}
