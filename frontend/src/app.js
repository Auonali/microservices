import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:3000";

function App() {
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [userName, setUserName] = useState("");
  const [productName, setProductName] = useState("");

  const fetchData = async () => {
    const u = await axios.get(`${API}/users`);
    const p = await axios.get(`${API}/products`);
    setUsers(u.data);
    setProducts(p.data);
  };

  useEffect(() => {
    fetchData();
  }, []);
