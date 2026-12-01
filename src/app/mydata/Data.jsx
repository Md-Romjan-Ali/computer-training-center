'use client';

import { useParams } from "next/navigation";
import { useState } from "react";

export default function StudentAdmissionPage({ student }) {
    const params = useParams()
    const [photoUrl, setPhotoUrl] = useState(student?.photoUrl || "");
    const [photoError, setPhotoError] = useState("");
    const [photoUploading, setPhotoUploading] = useState(false);
    console.log(params, 'from student dat apage params');
    // Replace this demo data with data fetched from your server
    // const student = {
    //     courseName: 'office_application',
    //     courseDuration: '3_months',
    //     fullName: 'Md Rhul amin',
    //     fatherName: 'Md Romjan Ali',
    //     motherName: 'Md Romjan Ali',
    //     dob: '2026-11-28',
    //     nidOrBirth: '16545212154',
    //     exam_1: 'JSC / Equivalent',
    //     institution_jsc: '',
    //     board_jsc: '',
    //     year_jsc: '',
    //     result_jsc: '',
    //     exam_2: 'SSC / Equivalent',
    //     institution_ssc: '',
    //     board_ssc: '',
    //     year_ssc: '',
    //     result_ssc: '',
    //     exam_3: 'HSC / Equivalent',
    //     institution_hsc: '',
    //     board_hsc: '',
    //     year_hsc: '',
    //     result_hsc: '',
    //     address: 'ghorjaripa  sreebordi sherpur',
    //     studentMobile: '01933067486',
    //     guardianMobile: '01933067486',
    // };
    console.log(student, 'from data page');

    const handlePhotoChange = async (event) => {
        const file = event.target.files?.[0];
        if (!file) return;

        if (!file.type.startsWith("image/") || file.size > 5 * 1024 * 1024) {
            setPhotoError("Choose an image file no larger than 5 MB.");
            return;
        }

        setPhotoError("");
        setPhotoUploading(true);

        const formData = new FormData();
        formData.append("image", file);

        try {
            const response = await fetch("/api/upload-image", {
                method: "POST",
                body: formData,
            });
            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || "Photo upload failed.");
            }

            setPhotoUrl(result.url);
        } catch (error) {
            setPhotoError(error instanceof Error ? error.message : "Photo upload failed.");
        } finally {
            setPhotoUploading(false);
        }
    };

    return (
        <div className=" bg-slate-200 py-6 px-4 print:bg-white print:p-0">
            {/* Print Button (Hidden on Print) */}
            <div className="max-w-[210mm] mx-auto mb-4 flex justify-end print:hidden">
                <button
                    type="button"
                    onClick={() => window.print()}
                    className="bg-cyan-600 hover:bg-cyan-700 text-white font-semibold px-5 py-2 rounded-lg cursor-pointer"
                >
                    Print A4 Page
                </button>
            </div>

            {/* A4 Page Box */}
            <div className="data-print-page w-full max-w-[210mm] min-h-[297mm] mx-auto bg-white text-slate-900 shadow-lg p-7 flex flex-col justify-between print:shadow-none print:p-6">
                <div>
                    {/* Top Header */}
                    <div className="bg-cyan-600 text-white p-5 rounded-lg mb-5 flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold">Student Admission Form</h1>
                            <p className="text-sm text-cyan-100">Computer Training Center</p>
                        </div>
                        <div>
                            <div className="relative w-24 h-28 overflow-hidden rounded bg-white text-slate-500 flex items-center justify-center text-xs text-center">
                                {photoUrl ? (
                                    <img
                                        src={photoUrl}
                                        alt="Student passport photo"
                                        className="absolute inset-0 h-full w-full object-cover"
                                    />
                                ) : (
                                    <span className="p-2">Passport Photo</span>
                                )}
                                <label className="absolute inset-0 flex items-end justify-center cursor-pointer print:hidden">
                                    <span className="w-full bg-black/70 px-1 py-1 text-[10px] text-white">
                                        {photoUploading ? "Uploading..." : photoUrl ? "Change photo" : "Choose photo"}
                                    </span>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handlePhotoChange}
                                        disabled={photoUploading}
                                        aria-label="Upload student passport photo"
                                        className="sr-only"
                                    />
                                </label>
                            </div>
                            {photoError && (
                                <p className="mt-1 max-w-24 text-[10px] text-red-600 print:hidden" role="alert">
                                    {photoError}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Course Info */}
                    <div className="grid grid-cols-2 gap-4 bg-cyan-50 border border-cyan-200 p-4 rounded-lg mb-5 text-sm">
                        <div>
                            <span className="text-slate-500">Course:</span>{' '}
                            <strong className="text-cyan-900">{student.courseName}</strong>
                        </div>
                        <div>
                            <span className="text-slate-500">Duration:</span>{' '}
                            <strong className="text-cyan-900">{student.courseDuration}</strong>
                        </div>
                    </div>

                    {/* Student Details */}
                    <h2 className="text-base font-bold text-cyan-800 border-b-2 border-cyan-600 pb-1 mb-3">
                        Student Information
                    </h2>
                    <div className="grid grid-cols-2 gap-3 text-sm mb-6">
                        <p><strong>Full Name:</strong> {student.fullName}</p>
                        <p><strong>Date of Birth:</strong> {student.dob}</p>
                        <p><strong>Father&apos;s Name:</strong> {student.fatherName}</p>
                        <p><strong>Mother&apos;s Name:</strong> {student.motherName}</p>
                        <p><strong>NID / Birth No:</strong> {student.nidOrBirth}</p>
                        <p><strong>Student Mobile:</strong> {student.studentMobile}</p>
                        <p><strong>Guardian Mobile:</strong> {student.guardianMobile}</p>
                        <p><strong>Address:</strong> {student.address}</p>
                    </div>

                    {/* Education Table */}
                    <h2 className="text-base font-bold text-cyan-800 border-b-2 border-cyan-600 pb-1 mb-3">
                        Educational Qualification
                    </h2>
                    <table className="w-full border-collapse border border-slate-300 text-sm mb-2">
                        <thead>
                            <tr className="bg-cyan-600 text-white">
                                <th className="border border-slate-300 p-2 text-left">Examination</th>
                                <th className="border border-slate-300 p-2 text-left">Institution</th>
                                <th className="border border-slate-300 p-2 text-left">Board / University</th>
                                <th className="border border-slate-300 p-2 text-left">Year</th>
                                <th className="border border-slate-300 p-2 text-left">Result</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td className="border border-slate-300 p-2 font-medium">{student.exam_1}</td>
                                <td className="border border-slate-300 p-2">{student.institution_jsc || '-'}</td>
                                <td className="border border-slate-300 p-2">{student.board_jsc || '-'}</td>
                                <td className="border border-slate-300 p-2">{student.year_jsc || '-'}</td>
                                <td className="border border-slate-300 p-2">{student.result_jsc || '-'}</td>
                            </tr>
                            <tr className="bg-cyan-50/50">
                                <td className="border border-slate-300 p-2 font-medium">{student.exam_2}</td>
                                <td className="border border-slate-300 p-2">{student.institution_ssc || '-'}</td>
                                <td className="border border-slate-300 p-2">{student.board_ssc || '-'}</td>
                                <td className="border border-slate-300 p-2">{student.year_ssc || '-'}</td>
                                <td className="border border-slate-300 p-2">{student.result_ssc || '-'}</td>
                            </tr>
                            <tr>
                                <td className="border border-slate-300 p-2 font-medium">{student.exam_3}</td>
                                <td className="border border-slate-300 p-2">{student.institution_hsc || '-'}</td>
                                <td className="border border-slate-300 p-2">{student.board_hsc || '-'}</td>
                                <td className="border border-slate-300 p-2">{student.year_hsc || '-'}</td>
                                <td className="border border-slate-300 p-2">{student.result_hsc || '-'}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                {/* Signatures */}
                <div className="flex justify-between items-center text-lg font-bold -mt-10">
                    <div className="border-t border-slate-400 pt-1">Student Signature</div>
                    <div className="border-t border-slate-400 pt-1">Authorized Signature</div>
                </div>
            </div>

            {/* Print Page Size */}
            <style jsx global>{`
        @page {
          size: A4;
          margin: 0;
        }
        @media print {
          html,
          body {
            width: 210mm;
            height: 297mm;
            margin: 0;
            padding: 0;
          }

          body {
            display: block;
            min-height: 0;
          }

          .data-print-page {
            box-sizing: border-box;
            width: 210mm;
            max-width: none;
            height: 297mm;
            min-height: 0;
            margin: 0;
            break-inside: avoid;
            page-break-inside: avoid;
          }

          body {
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
        }
      `}</style>
        </div>
    );
}