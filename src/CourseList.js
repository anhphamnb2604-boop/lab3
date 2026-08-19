import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Container, Row, Col, Form, Card, Badge, Nav, Alert, Button } from 'react-bootstrap';
import { fetchCourse } from './courseAPI';

function CourseList() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [lastRefreshed, setLastRefreshed] = useState(new Date());

  const [searchParams, setSearchParams] = useSearchParams();
  const searchTerm = searchParams.get('search') || '';
  const selectedSemester = searchParams.get('semester') || '';

  const loadCourses = async () => {
    try {
      setLoading(true);
      const data = await fetchCourse();
      setCourses(data);
      setLastRefreshed(new Date());
    } catch (error) {
      console.error('Lỗi khi tải danh sách khóa học:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCourses();
  }, []);

  const semesters = useMemo(() => {
    const allSemesters = courses.map((item) => item.semester).filter(Boolean);
    return [...new Set(allSemesters)];
  }, [courses]);

  const handleFilterChange = (key, value) => {
    const newParams = new URLSearchParams(searchParams);
    if (value && value !== 'All') {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    setSearchParams(newParams);
  };

  const filteredCourses = useMemo(() => {
    return courses.filter((item) => {
      const matchSearch =
        (item.code || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (item.nameEn || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (item.nameVi || '').toLowerCase().includes(searchTerm.toLowerCase());

      const matchSemester =
        !selectedSemester || selectedSemester === 'All' || item.semester === selectedSemester;

      return matchSearch && matchSemester;
    });
  }, [courses, searchTerm, selectedSemester]);

  const minutesAgo = Math.floor((new Date() - lastRefreshed) / 60000);
  const timeAgoText = minutesAgo <= 0 ? 'just now' : `${minutesAgo} min ago`;

  return (
    <Container className="py-4">
      {/* Top Navigation Tabs */}
      <Nav variant="pills" className="bg-light p-1 rounded-3 d-inline-flex mb-4">
        <Nav.Item>
          <Nav.Link active className="text-dark bg-white fw-semibold shadow-sm rounded-3">
            Courses
          </Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link className="text-secondary">Projects</Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link className="text-secondary">Title Confirmation</Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link className="text-secondary">Reference</Nav.Link>
        </Nav.Item>
      </Nav>

      {/* Header & Controls */}
      <Row className="align-items-end mb-4">
        <Col md={6}>
          <div className="text-secondary small">Welcome back, Student</div>
          <h2 className="fw-bold mb-0">My Courses</h2>
        </Col>
        <Col md={6} className="d-flex justify-content-md-end align-items-center gap-2 mt-3 mt-md-0">
          <div>
            <Form.Label className="small text-secondary mb-1 d-block">Semester</Form.Label>
            <Form.Select
              value={selectedSemester}
              onChange={(e) => handleFilterChange('semester', e.target.value)}
              className="fw-bold"
              style={{ width: '160px' }}
            >
              <option value="All">All Semesters</option>
              {semesters.map((sem) => (
                <option key={sem} value={sem}>
                  {sem}
                </option>
              ))}
            </Form.Select>
          </div>
          <Button
            variant="outline-secondary"
            className="mt-auto d-flex align-items-center gap-1"
            onClick={loadCourses}
            disabled={loading}
          >
            Refresh
          </Button>
        </Col>
      </Row>

      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <Form.Control
          type="text"
          placeholder="Search courses..."
          value={searchTerm}
          onChange={(e) => handleFilterChange('search', e.target.value)}
          style={{ maxWidth: '300px' }}
          className="rounded-3"
        />
        <div className="text-secondary">
          <strong className="text-dark">{filteredCourses.length}</strong>{' '}
          {filteredCourses.length === 1 ? 'course' : 'courses'}
        </div>
      </div>

      {/* Course Cards Grid */}
      {loading ? (
        <div className="text-center py-5 text-secondary">Đang tải dữ liệu...</div>
      ) : filteredCourses.length === 0 ? (
        <div className="text-center py-5 text-secondary">Không tìm thấy khóa học nào.</div>
      ) : (
        <Row className="g-4">
          {filteredCourses.map((course) => (
            <Col key={course.id} xs={12} md={6} lg={4}>
              <Card className="h-100 border shadow-sm rounded-4">
                <Card.Body className="d-flex flex-column justify-content-between">
                  <div>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <span
                        className="fw-bold p-2 rounded-3 text-primary d-inline-flex align-items-center justify-content-center"
                        style={{
                          width: '40px',
                          height: '40px',
                          backgroundColor: '#eef2ff',
                          color: '#4f46e5'
                        }}
                      >
                        {course.badge || (course.code ? course.code.slice(0, 2) : 'CS')}
                      </span>
                      <Badge bg="light" className="text-secondary border px-2 py-1">
                        {course.category || 'GENERAL'}
                      </Badge>
                    </div>
                    <div className="text-secondary small fw-semibold mb-1">{course.code}</div>
                    <h5 className="fw-bold text-dark mb-1">{course.nameEn}</h5>
                    <p className="text-secondary small mb-0">{course.nameVi}</p>
                  </div>
                  <div className="border-top pt-3 mt-4 d-flex justify-content-between align-items-center">
                    <Link
                      to={`/detail/${course.id}`}
                      className="text-decoration-none text-secondary small d-flex align-items-center gap-1"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                      </svg>
                      Get started
                    </Link>
                    <Link
                      to={`/detail/${course.id}`}
                      className="btn btn-light btn-sm rounded-circle text-secondary d-inline-flex align-items-center justify-content-center"
                      style={{ width: '32px', height: '32px' }}
                    >
                      &rarr;
                    </Link>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
}

export default CourseList;
