import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Container, Card, Table, Badge, Accordion, ListGroup,Col,Row } from 'react-bootstrap';
import { fetchCourseById } from './courseAPI';

export default function DetailCourse() {
  const { id } = useParams();
  const [courseDetail, setCourseDetail] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDetail = async () => {
      try {
        setLoading(true);
        const data = await fetchCourseById(id);
        setCourseDetail(data);
      } catch (error) {
        console.error('Lỗi khi tải chi tiết khóa học:', error);
      } finally {
        setLoading(false);
      }
    };
    if (id) {
      loadDetail();
    }
  }, [id]);

  if (loading) {
    return (
      <Container className="py-5 text-center">
        <h4>Đang tải thông tin chi tiết khóa học...</h4>
      </Container>
    );
  }

  if (!courseDetail) {
    return (
      <Container className="py-5 text-center">
        <h4 className="text-danger">Không tìm thấy thông tin khóa học!</h4>
        <Link to="/courses" className="btn btn-primary mt-3">
          &larr; Quay lại danh sách khóa học
        </Link>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <h2 className="fw-bold m-0"></h2>
      <Link to="/courses" className="btn btn-secondary">
          &larr; Back
        </Link>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold m-0">Delete questions {courseDetail.code}</h2>
        <Link to="/courses" className="btn btn-secondary">
          &larr; Back
        </Link>
      </div>
<Row>
    <Col md={3}>
    <div>
    <Card className="p-4 mb-4 border-0 shadow-sm bg-light">
      <h4 className="text-primary mb-3">Classes</h4>
    </Card>
    </div>
    <div><Card>
        <h4 className="text-primary mb-3">Slot</h4>
        </Card></div>
    </Col>
    <Col md={9}>
    <Card> <h4 className="text-primary mb-3">Class sessions</h4>
        </Card></Col>
</Row>
      
    </Container>
  );
}
