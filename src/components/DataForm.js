import React from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { addUser } from "../features/tableSlice";

const DataForm = () => {
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = (data) => {
    dispatch(addUser({ id: Date.now(), ...data }));
    reset();
  };

  return (
    <div>
      <h2>Add User Form</h2>

      <form onSubmit={handleSubmit(onSubmit)} style={formStyle}>
        {/* Name */}
        <input
          placeholder="Name"
          {...register("name", { required: "Name is required" })}
        />
        <p>{errors.name?.message}</p>

        {/* Email */}
        <input
          placeholder="Email"
          {...register("email", {
            required: "Email required",
            pattern: {
              value: /^\S+@\S+$/i,
              message: "Invalid email format",
            },
          })}
        />
        <p>{errors.email?.message}</p>

        {/* Age */}
        <input
          placeholder="Age"
          type="number"
          {...register("age", {
            required: "Age required",
            min: { value: 18, message: "Minimum age is 18" },
          })}
        />
        <p>{errors.age?.message}</p>

        <button type="submit">Add User</button>
      </form>
    </div>
  );
};

const formStyle = {
  display: "flex",
  flexDirection: "column",
  width: "250px",
  gap: "10px",
};

export default DataForm;
