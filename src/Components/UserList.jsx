import React, { useState, useEffect } from "react";
import UserCard from "./UserCard";

function UserList() {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState(""); // state للبحث
  const [isLoading, setIsLoading] = useState(true); // حالة التحميل

  useEffect(() => {
    fetch("/users.json")
      .then((response) => {
        if (!response.ok) throw new Error("Fetch response was not ok");
        return response.json();
      })
      .then((data) => {
        if (data && data.users) {
          setUsers(data.users);
        }
        setIsLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        setIsLoading(false);
      });
  }, []);

  const filteredUsers = users.filter((user) =>
    `${user.firstName} ${user.lastName}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="container my-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-primary">Team Members</h2>
        <span className="badge bg-secondary">
          {filteredUsers.length} Users Found
        </span>
      </div>

      <div className="search-wrapper mb-5 shadow-sm">
        <input
          type="text"
          className="form-control form-control-lg"
          placeholder="🔍 Search by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {isLoading ? (
        <div className="text-center my-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-5">
          {filteredUsers.length > 0 ? (
            filteredUsers.map((user) => (
              <div className="col" key={user.id}>
                <UserCard userItem={user} />
              </div>
            ))
          ) : (
            <div className="col-12 text-center my-5">
              <p className="text-muted fs-4">
                No users found matching "{searchTerm}"
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default UserList;
