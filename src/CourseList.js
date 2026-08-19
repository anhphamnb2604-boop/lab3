import React ,{useState,useEffect,useMemo} from 'react';
import { useSearchParams,Link } from 'react-router-dom';
import { Container,Card,Row,Col,Form,Table,Badge,CardHeader ,Nav, CardBody, CardFooter} from 'react-bootstrap';
import { fetchCourse } from './courseAPI';
function CourseList() {

    const[courses,setCourses] = useState([]);
    const[loading,setLoading] = useState(false);

    const [searchParams, setSearchParams] = useSearchParams();
  const searchTerm = searchParams.get('search') || '';
  const selectedSemester = searchParams.get('semester') || '';

  const semesters = useMemo(() => {
    const allSemesters = courses.map((item) => item.semester);
    return [...new Set(allSemesters)];
  }, [courses]);
// tai du lieu
  useEffect(() => {
    const loadCourses = async () => {
      try {
        setLoading(true);
        const data = await fetchCourse();
        setCourses(data);
      } catch (error) {
        console.error('Lỗi khi tải danh sách khóa học:', error);
      } finally {
        setLoading(false);
      }
    };
    loadCourses();
  }, []);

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

      const matchSemester = selectedSemester  || item.semester === selectedSemester;

      return matchSearch && matchSemester;
    });
  }, [courses, searchTerm, selectedSemester]);

  if (loading) {
    return <Container className="py-5 text-center">Đang tải dữ liệu từ Server...</Container>;
  }

  return (
   <Container className="py-4">

<Card className="p mb border-0 shadow-sm bg-light">
    <navigation>

    
    <Nav className="mx-auto my-2 my-lg-0 gap-lg-1 text-center">
              <Nav.Link href="#home" className="fw-semibold px-3 text-dark nav-link-custom active-custom">Course</Nav.Link>
              <Nav.Link href="#products" className="fw-semibold px-3 text-dark-50 nav-link-custom">Projects</Nav.Link>
              <Nav.Link href="#men" className="fw-semibold px-3 text-dark-50 nav-link-custom">Review</Nav.Link>
              <Nav.Link href="#women" className="fw-semibold px-3 text-dark-50 nav-link-custom">Title Confirmation</Nav.Link>
              <Nav.Link href="#contact" className="fw-semibold px-3 text-dark-50 nav-link-custom">Reference</Nav.Link>
            </Nav>
            </navigation>
</Card>


 <Row className="g-3 align-items-center">
          <Col md={3}>
   <div>  <h5 text-white>Welcome back Lecture</h5></div>
   <div><h2>My Courses</h2></div>
            <Form.Control
              type="text"
              placeholder="Tìm kiếm theo Code, NameEn hoặc NameVi..."
              value={searchTerm}
              onChange={(e) => handleFilterChange('search', e.target.value)}
            />
          </Col>
          <Col md={6}>
          </Col>
          <Col md={3} className="d-flex align-items-center gap-2">
            <strong>Semester:</strong>
            <Form.Select
              value={selectedSemester}
              onChange={(e) => handleFilterChange('semester', e.target.value)}
            >
              <option value="All">All Semesters</option>
              {semesters.map((sem) => (
                <option key={sem} value={sem}>
                  {sem}
                </option>
              ))}
            </Form.Select>
          </Col>
        </Row>     


   </Container>
  )
}

export default CourseList

