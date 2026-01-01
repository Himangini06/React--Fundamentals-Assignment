import React, { Component } from "react";

class Users extends Component {
  constructor() {
    super();
    this.state = {
      users: [],
      loading: true,
    };
  }

  componentDidMount() {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        this.setState({
          users: data,
          loading: false,
        });
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        this.setState({ loading: false });
      });
  }

  render() {
    const { users, loading } = this.state;

    return (
      <div style={{ padding: "20px" }}>
        <h2>User List</h2>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <ul>
            {users.map((user) => (
              <li key={user.id}>
                <strong>{user.name}</strong> – {user.email}
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }
}

export default Users;
