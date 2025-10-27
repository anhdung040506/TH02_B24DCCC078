import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";

interface Student {
  id: number;
  name: string;
  email: string;
  phone: string;
  website: string;
  address: { city: string };
}

export default function StudentDetail() {
  const { id } = useParams();
  const [student, setStudent] = useState<Student | null>(null);

  useEffect(() => {
    axios
      .get(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => setStudent(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!student) return <p>Đang tải...</p>;

  return (
    <div>
      <h2>Chi tiết sinh viên</h2>
      <p>Họ tên: {student.name}</p>
      <p>Email: {student.email}</p>
      <p>Điện thoại: {student.phone}</p>
      <p>Thành phố: {student.address.city}</p>
      <p>Website: {student.website}</p>
      <Link to="/students">← Quay lại danh sách</Link>
    </div>
  );
}
