import React from "react";

function UserCard({ userItem }) {
  const roleColors = {
    admin: { bg: "#e30017", text: "#fff" },
    user: { bg: "#28a745", text: "#fff" },
    moderator: { bg: "#ffc107", text: "#333" },
    default: { bg: "#6c757d", text: "#fff" },
  };

  const currentStyle = roleColors[userItem.role] || roleColors.default;

  return (
    <div className="card h-100  transition-hover mt-3 shadow-sm">
      {/* Role Badge - Positioned Absolute */}
      <div className="position-relative">
        <img
          src={userItem.image}
          className="card-img-top bg-light"
          alt={`${userItem.firstName} profile`}
          style={{ height: "200px", objectFit: "contain" }}
        />
        <span
          className="position-absolute top-0 end-0 m-2 shadow-sm"
          style={{
            backgroundColor: currentStyle.bg,
            color: currentStyle.text,
            padding: "4px 12px",
            borderRadius: "20px",
            fontSize: "0.7rem",
            fontWeight: "800",
            letterSpacing: "0.5px",
            textTransform: "uppercase",
          }}
        >
          {userItem.role}
        </span>
      </div>

      <div className="card-body d-flex flex-column">
        <h5 className="card-title fw-bold mb-1 text-dark">
          {userItem.firstName} {userItem.lastName}
        </h5>
        <p className="text-muted small mb-3">
          <i className="fa-solid fa-envelope me-2 text-primary"></i>{" "}
          {userItem.email}
        </p>
        <div className="mt-auto border-top pt-3">
          <div className="d-flex justify-content-between align-items-center mb-1">
            <span className="text-secondary small fw-medium">
              <i className="fa-solid fa-phone me-1"></i> Phone:
            </span>
            <span className="small text-dark fw-bold">{userItem.phone}</span>
          </div>
        </div>
        <div className="mt-auto border-top pt-3">
          <div className="d-flex justify-content-between align-items-center mb-1">
            <span className="text-secondary small fw-medium">
              <i className="fa-solid fa-birthday-cake me-1"></i> Birthday:
            </span>
            <span className="small text-dark">{userItem.birthDate}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserCard;
