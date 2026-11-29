/* 管理画面の共通の部品（Excel の部品の読み込み・ファイルの保存）。いくつかの画面（来場受付・来店表・組み合わせ表・CSV）で使う */
(function (root) {
  'use strict';
  var EXCEL = 'https://cdn.jsdelivr.net/npm/exceljs@4.4.0/dist/exceljs.min.js', XLSX = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', wait = null;
  // Excel を作る部品（ExcelJS）を、使うときだけ読み込む
  function loadExcel() {
    if (root.ExcelJS) return Promise.resolve(root.ExcelJS);
    if (wait) return wait;
    wait = new Promise(function (ok, ng) { var s = document.createElement('script'); s.src = EXCEL; s.onload = function () { ok(root.ExcelJS); }; s.onerror = function () { wait = null; ng(new Error('Excelの部品を読み込めませんでした（電波をご確認ください）')); }; document.head.appendChild(s); });
    return wait;
  }
  // ファイルとして保存する（ダウンロード）
  function save(data, name, type) {
    var a = document.createElement('a'); a.href = URL.createObjectURL(data instanceof Blob ? data : new Blob([data], { type: type || 'application/octet-stream' })); a.download = name;
    document.body.appendChild(a); a.click(); setTimeout(function () { a.remove(); URL.revokeObjectURL(a.href); }, 1500);
  }
  function saveXlsx(buf, name) { save(buf, name, XLSX); }
  function safeName(s) { return String(s || '').replace(/[\\/:*?"<>|]/g, ''); }
  root.U = { loadExcel: loadExcel, save: save, saveXlsx: saveXlsx, safeName: safeName };
})(window);
