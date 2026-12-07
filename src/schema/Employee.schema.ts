import * as Yup from "yup";

export const employeeSchema = Yup.object({
  firstName: Yup.string().trim().required("First name is required"),
  lastName: Yup.string().trim().required("Last name is required"),
  userName: Yup.string()
    .trim()
    .min(5, "Minimum 5 characters")
    .max(15, "Maximum 15 characters")
    .matches(/[a-zA-Z]/, "Must contain a letter")
    .matches(/[0-9]/, "Must contain a number")
    .matches(/[@_.-]/, "Must contain a special character")
    .required("Username is required"),
  email: Yup.string()
    .trim()
    .email("Invalid email address")
    .required("Email is required"),
  phone: Yup.string()
    .trim()
    .matches(
      /^[0-9+\-\s()]{8,20}$/,
      "Phone number must be 8-20 valid characters",
    )
    .required("Phone number is required"),
  birthDate: Yup.string()
    .required("Birth date is required")
    .test("not-future", "Birth date cannot be in the future", (value) => {
      if (!value) return true;
      return new Date(value) <= new Date();
    }),
  gender: Yup.string()
    .oneOf(["male", "female"], "Please select a valid gender")
    .required("Gender is required"),
  address: Yup.string()
    .trim()
    .min(10, "Minimum 10 characters")
    .required("Address is required"),
  titles: Yup.array()
    .of(
      Yup.object({
        title: Yup.string().trim().required("Title is required"),
        description: Yup.string().trim().required("Description is required"),
      }),
    )
    .min(1, "At least one title is required"),
  department: Yup.string().required("Department is required"),
  skills: Yup.array()
    .of(Yup.string().required())
    .min(1, "Select at least one skill"),
  isActive: Yup.boolean().required(),
  agreeToTerms: Yup.boolean().oneOf([true], "You must agree to the terms"),
});
