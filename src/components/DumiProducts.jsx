import Card from "react-bootstrap/Card";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";

function DumiProducts() {
  let products = [
     {
      imageSrc:
        "https://th.bing.com/th/id/OIP.L6Ns4xcwXH8wFraFHnclWAHaHQ?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
      title: "Cloths",
    },
    {
        imageSrc:"https://th.bing.com/th/id/OIP.voYpDv98f896J9i2gtw1aAHaEK?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
        title:'laptops'
    },
    {
        imageSrc:"https://i.gadgets360cdn.com/large/iqoo_z9s_pro_1_1722947885247.jpg",
        title:'Mobiles'
    },
    {
        imageSrc:"https://tse3.mm.bing.net/th/id/OIP.qsMjyus6N5VZFrgOPgwjJQHaHa?w=1280&h=1280&rs=1&pid=ImgDetMain&o=7&rm=3",
        title:"Shoes"
    }
  ];

  return (
    <Row xs={1} md={4} className="g-4">
      {products.map((item, idx) => (
        <Col key={idx}>
          <Card>
            <Card.Img variant="top" src={item.imageSrc} height="290px" width="190px" />
            <Card.Body>
              <Card.Title>{item.title}</Card.Title>
              <Card.Text>
                This is a longer card with supporting text below as a natural
                lead-in to additional content. This content is a little bit
                longer.
              </Card.Text>
              <button className="btn btn-warning">Add To card</button>
              <button className="btn btn-success mx-2">Buy</button>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  );
}

export default DumiProducts;