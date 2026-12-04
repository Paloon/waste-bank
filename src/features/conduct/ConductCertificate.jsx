import React from "react";
import { createPortal } from "react-dom";
import { Printer, X } from "lucide-react";
import { policy } from "../../../shared/policy.js";

const longDate = (value) =>
  value
    ? new Date(value).toLocaleDateString("th-TH", {
        dateStyle: "long",
        timeZone: "Asia/Bangkok",
      })
    : "—";
const dateTime = (value) =>
  value
    ? new Date(value).toLocaleString("th-TH", {
        dateStyle: "medium",
        timeStyle: "short",
        timeZone: "Asia/Bangkok",
      })
    : "—";

// Black-and-white, print-ready certificate for an Admin-approved conduct-score request.
// Rendered in a portal so the print stylesheet can hide the rest of the app.
export default function ConductCertificate({ item, student, onClose }) {
  const approved = item.status === "Completed";
  return createPortal(
    <div className="certificate-overlay" role="dialog" aria-modal="true">
      <div className="certificate-toolbar">
        <button className="btn primary" onClick={() => window.print()}>
          <Printer size={18} /> พิมพ์ใบรับรอง
        </button>
        <button className="btn secondary" onClick={onClose}>
          <X size={18} /> ปิด
        </button>
      </div>
      <article className="certificate-sheet">
        <div className="certificate-frame">
          <div className="certificate-head">
            <small>ธนาคารขยะโรงเรียน · TING-KHAYA</small>
            <h1>เอกสารรับรองการแลกคะแนนความประพฤติ</h1>
            <p className="certificate-no">
              เลขที่เอกสาร <b>{item.code}</b>
            </p>
          </div>
          <p className="certificate-text">
            เอกสารฉบับนี้ออกให้เพื่อรับรองว่า <b>{student.name}</b> เลขประจำตัว{" "}
            <b>{student.id}</b> ชั้นมัธยมศึกษาปีที่ <b>{student.grade}</b> ห้อง{" "}
            <b>{student.room}</b> เลขที่ <b>{student.number || "—"}</b> ได้ใช้{" "}
            <b>{item.cost} Coins</b> จากบัญชีธนาคารขยะของตนเอง
            แลกเป็นคะแนนความประพฤติ จำนวน
          </p>
          <div className="certificate-points">
            <strong>{item.points}</strong>
            <span>คะแนน</span>
          </div>
          <table className="certificate-table">
            <tbody>
              <tr>
                <th>อัตราแลกเปลี่ยน</th>
                <td>
                  {policy.conductCoinsPerPoint} Coins = 1 คะแนนความประพฤติ
                </td>
              </tr>
              <tr>
                <th>Coins ที่หักจากบัญชี</th>
                <td>
                  {item.cost} Coins ({item.points} ×{" "}
                  {policy.conductCoinsPerPoint})
                </td>
              </tr>
              <tr>
                <th>วันที่ยื่นคำขอ</th>
                <td>{dateTime(item.at)}</td>
              </tr>
              <tr>
                <th>วันที่ Admin อนุมัติ</th>
                <td>
                  {approved ? dateTime(item.completedAt) : "ยังไม่อนุมัติ"}
                </td>
              </tr>
              <tr>
                <th>ผู้อนุมัติ (Admin)</th>
                <td>{approved ? item.approvedBy || item.staff || "—" : "—"}</td>
              </tr>
              <tr>
                <th>รหัสอ้างอิงในระบบ</th>
                <td>
                  <code>{item.id}</code>
                </td>
              </tr>
            </tbody>
          </table>
          <div className="certificate-signs">
            <div>
              <span />
              <p>นักเรียนผู้ขอ</p>
              <small>({student.name})</small>
            </div>
            <div>
              <span />
              <p>Admin ผู้อนุมัติ</p>
              <small>
                ({approved ? item.approvedBy || item.staff : "......"})
              </small>
            </div>
            <div>
              <span />
              <p>ครูผู้บันทึกคะแนน</p>
              <small>(......................................)</small>
            </div>
          </div>
          <div className="certificate-stamp">
            ตราประทับ
            <br />
            โรงเรียน
          </div>
          <div className="certificate-foot">
            <p>
              ตรวจสอบความถูกต้องโดยนำเลขที่เอกสารไปให้ Admin ค้นในระบบ
              เอกสารที่ไม่มีลายเซ็นผู้อนุมัติหรือเลขที่ไม่ตรงกับระบบถือเป็นโมฆะ
            </p>
            <small>พิมพ์เมื่อ {longDate(Date.now())}</small>
          </div>
        </div>
      </article>
    </div>,
    document.body,
  );
}
