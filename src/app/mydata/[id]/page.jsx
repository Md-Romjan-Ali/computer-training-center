import { getCourses } from '@/lib/get';
import React from 'react';
import StudentAdmissionPage from '../Data';

const AddmissionDataPage = async ({ params }) => {
    const { id } = await params;
    const student = await getCourses(id);
    console.log(student._id, 'from addmission page');
    return (
        <div>
            <StudentAdmissionPage student={student} />
        </div>
    );
};

export default AddmissionDataPage;