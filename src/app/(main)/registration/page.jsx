'use client';

import { postRegistrationData } from '@/lib/post';
import { useStudentData } from '@/context/StudentDataContext';
import Link from 'next/link';
import { useState } from 'react';
import {
  FaGraduationCap,
  FaUser,
  FaPhone,
  FaBook,
  FaCheckCircle,
} from 'react-icons/fa';

export default function AdmissionRegistrationPage() {
  const { setStudentData } = useStudentData();
  const [submissionMessage, setSubmissionMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [photoUrl, setPhotoUrl] = useState('');
  const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);
  const [photoUploadError, setPhotoUploadError] = useState('');

  const handlePhotoChange = async (event) => {
    const input = event.currentTarget;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;

    if (!file.type.startsWith('image/') || file.size > 5 * 1024 * 1024) {
      setPhotoUploadError('Choose an image file no larger than 5 MB.');
      return;
    }

    setPhotoUploadError('');
    setIsUploadingPhoto(true);

    const uploadData = new FormData();
    uploadData.append('image', file);

    try {
      const response = await fetch('/api/upload-image', {
        method: 'POST',
        body: uploadData,
      });
      const result = await response.json();

      if (!response.ok || typeof result.url !== 'string') {
        throw new Error(result.error || 'Photo upload failed.');
      }

      setPhotoUrl(result.url);
    } catch (error) {
      setPhotoUploadError(
        error instanceof Error ? error.message : 'Photo upload failed.'
      );
    } finally {
      setIsUploadingPhoto(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isUploadingPhoto) {
      setSubmissionMessage('Please wait for the photo upload to finish.');
      return;
    }

    const form = e.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    if (photoUrl) {
      data.photoUrl = photoUrl;
    }
    setIsSubmitting(true);
    setSubmissionMessage('');

    try {
      const response = await postRegistrationData(data);
      const record = response?.student ?? response?.data ?? response?.result ?? response;
      const studentId =
        record?._id ??
        record?.id ??
        record?.insertedId ??
        response?.insertedId ??
        response?.inserted_id;

      if (!studentId) {
        throw new Error('Registration response did not include a student ID.');
      }

      setStudentData({ ...data, ...record, _id: studentId });
      setSubmissionMessage('Registration successful. Select My Data in the navigation to view your details.');
    } catch (error) {
      setSubmissionMessage(
        error instanceof Error ? error.message : 'Registration failed. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="registration-print-page min-h-screen bg-slate-50 dark:bg-slate-900 py-10 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
      <div className="registration-print-content max-w-4xl mx-auto">

        {/* Header / Institution Banner */}
        <div className="registration-print-header bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6 sm:p-8 mb-8 border border-slate-100 dark:border-slate-700/60 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-cyan-500 to-blue-600" />

          <Link href="/" className="inline-flex items-center gap-2 mb-3">
            <div className="p-3 bg-cyan-500 text-white rounded-xl shadow-md shadow-cyan-500/20">
              <FaGraduationCap className="w-8 h-8" />
            </div>
          </Link>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white uppercase tracking-wide">
            Youth Training Center Admission Form
          </h1>
          <p className="mt-1 text-xs sm:text-sm font-medium text-cyan-600 dark:text-cyan-400">
            Computer & Technical Skill Development Program
          </p>
        </div>

        {/* Main Admission Form Card */}
        <div className="registration-print-card bg-white dark:bg-slate-800 shadow-xl rounded-2xl p-6 sm:p-10 border border-slate-100 dark:border-slate-700/60 transition-colors duration-200">

          <form onSubmit={handleSubmit} className="registration-print-form space-y-8">

            {/* Section 1: Course Selection */}
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-700 pb-2 mb-4 flex items-center gap-2">
                <FaBook className="text-cyan-500" />
                1. Course & Duration Selection
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="courseName" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Select Course Program <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="courseName"
                    required
                    className="block w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:ring-2 focus:ring-cyan-500 text-sm"
                  >
                    <option value="">-- Choose Course --</option>
                    <option value="office_application">Computer Office Application</option>
                    <option value="graphics_design">Graphics Design & Multimedia</option>
                    <option value="web_development">Web Development & Software</option>
                    <option value="hardware_troubleshooting">Hardware & Troubleshooting</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="courseDuration" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Course Duration <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="courseDuration"
                    name="courseDuration"
                    required
                    className="block w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:ring-2 focus:ring-cyan-500 text-sm"
                  >
                    <option value="">-- Select Duration --</option>
                    <option value="3_months">3 Months Certificate Course</option>
                    <option value="6_months">6 Months Diploma Course</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Section 2: Personal Information */}
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-700 pb-2 mb-4 flex items-center gap-2">
                <FaUser className="text-cyan-500" />
                2. Personal Information
              </h2>

              <div className="space-y-4">
                {/* Full Name */}
                <div className='grid grid-cols-1 md:grid-cols-2 gap-5 w-full'>
                  <div>
                    <label htmlFor="fullName" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                      Applicant's Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      placeholder="Enter full name in block letters"
                      className="mt-1 block w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="fullNameBangla" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                      Applicant's Full Name (বাংলা) <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="fullNameBangla"
                      name="fullNameBangla"
                      type="text"
                      required
                      placeholder="Enter full name in block letters"
                      className="mt-1 block w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 text-sm"
                    />
                  </div>
                </div>

                {/* Parents Name Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="fatherName" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                      Father's Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="fatherName"
                      name="fatherName"
                      type="text"
                      required
                      placeholder="Father's full name"
                      className="mt-1 block w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 text-sm"
                    />
                  </div>

                  <div>
                    <label htmlFor="motherName" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                      Mother's Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="motherName"
                      name="motherName"
                      type="text"
                      required
                      placeholder="Mother's full name"
                      className="mt-1 block w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 text-sm"
                    />
                  </div>
                </div>

                {/* DOB & NID/BC Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="dob" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                      Date of Birth <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="dob"
                      name="dob"
                      type="date"
                      required
                      className="mt-1 block w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:ring-2 focus:ring-cyan-500 text-sm"
                    />
                  </div>

                  <div>
                    <label htmlFor="nidOrBirth" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                      NID or Birth Certificate No.
                    </label>
                    <input
                      id="nidOrBirth"
                      name="nidOrBirth"
                      type="text"
                      required
                      placeholder="NID or Birth Reg Number"
                      className="mt-1 block w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 text-sm"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Applicant Photo */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="flex h-32 w-28 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-slate-50 text-center text-xs text-slate-500 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-300">
                {photoUrl ? (
                  <img
                    src={photoUrl}
                    alt="Applicant passport photo"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="p-2">Passport photo preview</span>
                )}
              </div>
              <div className="space-y-2">
                <label htmlFor="applicantPhoto" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Applicant Passport Photo <span className="font-normal text-slate-500">(optional)</span>
                </label>
                <input
                  id="applicantPhoto"
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  disabled={isUploadingPhoto}
                  aria-describedby="photoUploadStatus"
                  className="block w-full text-sm text-slate-700 file:mr-3 file:rounded-lg file:border-0 file:bg-cyan-600 file:px-4 file:py-2 file:font-semibold file:text-white hover:file:bg-cyan-700 disabled:opacity-60 dark:text-slate-300 print:hidden"
                />
                <p id="photoUploadStatus" role="status" className="text-xs text-slate-500 dark:text-slate-400 print:hidden">
                  {isUploadingPhoto ? 'Uploading photo...' : 'Select an image up to 5 MB.'}
                </p>
                {photoUploadError && (
                  <p role="alert" className="text-xs text-red-600 print:hidden">
                    {photoUploadError}
                  </p>
                )}
              </div>
            </div>

            {/* Section 3: Educational Qualification */}
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-700 pb-2 mb-4 flex items-center gap-2">
                <FaGraduationCap className="text-cyan-500" />
                3. Educational Qualification
              </h2>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[600px]">
                  <thead>
                    <tr className="bg-slate-100 dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 text-xs font-bold uppercase tracking-wider">
                      <th className="p-3 border border-slate-200 dark:border-slate-700">Examination</th>
                      <th className="p-3 border border-slate-200 dark:border-slate-700">Institution</th>
                      <th className="p-3 border border-slate-200 dark:border-slate-700">Board / University</th>
                      <th className="p-3 border border-slate-200 dark:border-slate-700">Year</th>
                      <th className="p-3 border border-slate-200 dark:border-slate-700">Result</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-700 text-sm">

                    {/* JSC / Equivalent Row */}
                    <tr className="bg-white dark:bg-slate-800">
                      <td className="p-2 border border-slate-200 dark:border-slate-700 font-semibold text-gray-200 dark:text-slate-200">
                        JSC / Equivalent
                        <input type="hidden" name="exam_1" value="JSC / Equivalent" />
                      </td>
                      <td className="p-2 border border-slate-200 dark:border-slate-700">
                        <input
                          type="text"
                          name="institution_jsc"
                          placeholder="School Name"
                          className="w-full px-2.5 py-1.5 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded text-slate-900 dark:text-white text-xs focus:ring-1 focus:ring-cyan-500"
                        />
                      </td>
                      <td className="p-2 border border-slate-200 dark:border-slate-700">
                        <input
                          type="text"
                          name="board_jsc"
                          placeholder="e.g. Dhaka"
                          className="w-full px-2.5 py-1.5 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded text-slate-900 dark:text-white text-xs focus:ring-1 focus:ring-cyan-500"
                        />
                      </td>
                      <td className="p-2 border border-slate-200 dark:border-slate-700">
                        <input
                          type="text"
                          name="year_jsc"
                          placeholder="Year"
                          className="w-full px-2.5 py-1.5 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded text-slate-900 dark:text-white text-xs focus:ring-1 focus:ring-cyan-500"
                        />
                      </td>
                      <td className="p-2 border border-slate-200 dark:border-slate-700">
                        <input
                          type="text"
                          name="result_jsc"
                          placeholder="GPA"
                          className="w-full px-2.5 py-1.5 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded text-slate-900 dark:text-white text-xs focus:ring-1 focus:ring-cyan-500"
                        />
                      </td>
                    </tr>

                    {/* SSC / Equivalent Row */}
                    <tr className="bg-white dark:bg-slate-800">
                      <td className="p-2 border border-slate-200 dark:border-slate-700 font-semibold text-gray-200 dark:text-slate-200">
                        SSC / Equivalent
                        <input type="hidden" name="exam_2" value="SSC / Equivalent" />
                      </td>
                      <td className="p-2 border border-slate-200 dark:border-slate-700">
                        <input
                          type="text"
                          name="institution_ssc"
                          placeholder="School Name"
                          className="w-full px-2.5 py-1.5 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded text-slate-900 dark:text-white text-xs focus:ring-1 focus:ring-cyan-500"
                        />
                      </td>
                      <td className="p-2 border border-slate-200 dark:border-slate-700">
                        <input
                          type="text"
                          name="board_ssc"
                          placeholder="e.g. Mymensingh"
                          className="w-full px-2.5 py-1.5 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded text-slate-900 dark:text-white text-xs focus:ring-1 focus:ring-cyan-500"
                        />
                      </td>
                      <td className="p-2 border border-slate-200 dark:border-slate-700">
                        <input
                          type="text"
                          name="year_ssc"
                          placeholder="Year"
                          className="w-full px-2.5 py-1.5 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded text-slate-900 dark:text-white text-xs focus:ring-1 focus:ring-cyan-500"
                        />
                      </td>
                      <td className="p-2 border border-slate-200 dark:border-slate-700">
                        <input
                          type="text"
                          name="result_ssc"
                          placeholder="GPA"
                          className="w-full px-2.5 py-1.5 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded text-slate-900 dark:text-white text-xs focus:ring-1 focus:ring-cyan-500"
                        />
                      </td>
                    </tr>

                    {/* HSC / Equivalent Row */}
                    <tr className="bg-white dark:bg-slate-800">
                      <td className="p-2 border border-slate-200 dark:border-slate-700 font-semibold text-gray-200 dark:text-slate-200">
                        HSC / Equivalent
                        <input type="hidden" name="exam_3" value="HSC / Equivalent" />
                      </td>
                      <td className="p-2 border border-slate-200 dark:border-slate-700">
                        <input
                          type="text"
                          name="institution_hsc"
                          placeholder="College Name"
                          className="w-full px-2.5 py-1.5 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded text-slate-900 dark:text-white text-xs focus:ring-1 focus:ring-cyan-500"
                        />
                      </td>
                      <td className="p-2 border border-slate-200 dark:border-slate-700">
                        <input
                          type="text"
                          name="board_hsc"
                          placeholder="e.g. Dhaka"
                          className="w-full px-2.5 py-1.5 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded text-slate-900 dark:text-white text-xs focus:ring-1 focus:ring-cyan-500"
                        />
                      </td>
                      <td className="p-2 border border-slate-200 dark:border-slate-700">
                        <input
                          type="text"
                          name="year_hsc"
                          placeholder="Year"
                          className="w-full px-2.5 py-1.5 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded text-slate-900 dark:text-white text-xs focus:ring-1 focus:ring-cyan-500"
                        />
                      </td>
                      <td className="p-2 border border-slate-200 dark:border-slate-700">
                        <input
                          type="text"
                          name="result_hsc"
                          placeholder="GPA"
                          className="w-full px-2.5 py-1.5 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded text-slate-900 dark:text-white text-xs focus:ring-1 focus:ring-cyan-500"
                        />
                      </td>
                    </tr>

                  </tbody>
                </table>
              </div>
            </div>

            {/* Section 4: Address & Contact Details */}
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-700 pb-2 mb-4 flex items-center gap-2">
                <FaPhone className="text-cyan-500" />
                4. Contact Details & Address
              </h2>

              <div className="space-y-4">
                <div>
                  <label htmlFor="address" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                    Full Address <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="address"
                    name="address"
                    rows="2"
                    required
                    placeholder="Village/Road, Post Office, Upazila, District"
                    className="mt-1 block w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 text-sm"
                  ></textarea>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="studentMobile" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                      Student Mobile No. <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="studentMobile"
                      name="studentMobile"
                      type="tel"
                      required
                      placeholder="01XXXXXXXXX"
                      className="mt-1 block w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 text-sm"
                    />
                  </div>

                  <div>
                    <label htmlFor="guardianMobile" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                      Guardian Mobile No. <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="guardianMobile"
                      name="guardianMobile"
                      type="tel"
                      required
                      placeholder="01XXXXXXXXX"
                      className="mt-1 block w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-500 text-sm"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Submit Action */}
            <div className="registration-print-actions pt-4">
              {submissionMessage && (
                <p role="status" className="mb-4 text-sm text-slate-700 dark:text-slate-200">
                  {submissionMessage}
                </p>
              )}
              <button
                type="submit"
                disabled={isSubmitting || isUploadingPhoto}
                className="w-full flex justify-center items-center gap-2 py-3.5 px-4 border border-transparent rounded-xl shadow-lg text-base font-semibold text-white bg-cyan-500 hover:bg-cyan-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 transition-all duration-200 active:scale-[0.99]"
              >
                <FaCheckCircle className="w-5 h-5" />
                <span>
                  {isUploadingPhoto
                    ? 'Uploading photo...'
                    : isSubmitting
                      ? 'Submitting...'
                      : 'Submit Student Application'}
                </span>
              </button>
            </div>

          </form>

        </div>
      </div>
      <style jsx global>{`
        @page {
          size: A4;
          margin: 8mm;
        }

        @media print {
          html,
          body {
            margin: 0 !important;
            background: #fff !important;
          }

          body {
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }

          .registration-print-page {
            width: 133.333% !important;
            min-height: 0 !important;
            padding: 0 !important;
            background: #fff !important;
            zoom: 0.75;
          }

          .registration-print-content {
            width: 100% !important;
            max-width: none !important;
            margin: 0 !important;
          }

          .registration-print-header,
          .registration-print-card {
            border: 0 !important;
            border-radius: 0 !important;
            box-shadow: none !important;
            background: #fff !important;
          }

          .registration-print-header {
            margin: 0 0 8px !important;
            padding: 0 0 8px !important;
          }

          .registration-print-card {
            padding: 0 !important;
          }

          .registration-print-form {
            gap: 0 !important;
          }

          .registration-print-page form > :not(:last-child) {
            margin-block-end: 8px !important;
          }

          .registration-print-page .space-y-4 > :not(:last-child) {
            margin-block-end: 5px !important;
          }

          .registration-print-page .grid {
            column-gap: 12px !important;
            row-gap: 5px !important;
          }

          .registration-print-page h2 {
            margin-bottom: 5px !important;
            padding-bottom: 3px !important;
          }

          .registration-print-page label {
            font-size: 10px !important;
            line-height: 1.15 !important;
          }

          .registration-print-page input,
          .registration-print-page select,
          .registration-print-page textarea {
            padding: 3px 5px !important;
            font-size: 10px !important;
            line-height: 1.2 !important;
          }

          .registration-print-page textarea {
            height: 32px !important;
          }

          .registration-print-page table {
            min-width: 0 !important;
          }

          .registration-print-page th,
          .registration-print-page td {
            padding: 3px !important;
          }

          .registration-print-page .overflow-x-auto {
            overflow: visible !important;
          }

          .registration-print-actions {
            display: none !important;
          }

          .registration-print-page a {
            color: inherit;
            text-decoration: none;
          }
        }
      `}</style>
    </div>
  );
}