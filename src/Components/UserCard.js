import React from 'react';

const UserCard = (props) => {
  return (
    <div className="user-card">
      <img src={props.avatar} alt={props.name} />
      <h2>{props.name}</h2>
      <p><strong>Email:</strong> {props.email}</p>
      <p>{props.bio}</p>
    </div>
  );
};

export default UserCard;