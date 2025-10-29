// src/UserList.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Card, Container, Row, Col } from "react-bootstrap";

const UserList = () => {
  const [listOfUser, setListOfUser] = useState([]);

  // 🔁 useEffect pour récupérer les utilisateurs quand le composant se monte
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setListOfUser(response.data);
      })
      .catch((error) => {
        console.error("Erreur lors du chargement des utilisateurs :", error);
      });
  }, []);

  return (
    <Container className="mt-4">
      <h2 className="text-center mb-4">Liste des utilisateurs</h2>
      <Row>
        {listOfUser.map((user) => (
          <Col key={user.id} md={4} sm={6} className="mb-3">
            <Card className="shadow-sm">
              <Card.Body>
                <Card.Title>{user.name}</Card.Title>
                <Card.Subtitle className="mb-2 text-muted">
                  @{user.username}
                </Card.Subtitle>
                <Card.Text>
                  <strong>Email:</strong> {user.email} <br />
                  <strong>Téléphone:</strong> {user.phone} <br />
                  <strong>Ville:</strong> {user.address.city}
                </Card.Text>
                <Card.Link href={`https://${user.website}`} target="_blank">
                  🌐 {user.website}
                </Card.Link>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default UserList;
