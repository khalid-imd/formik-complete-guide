import { FieldArray, FormikProvider, useFormik } from "formik";

import ThemeToggle from "./components/ThemeToggle";
import { Toaster } from "./components/ui/toast";
import { toast } from "./components/ui/toast-manager";
import {
  initialValues,
  type EmployeeFormValues,
  type TitleItem,
} from "./constant/InitialValues";
import { employeeSchema } from "./schema/Employee.schema";
import { InputParent } from "./components/input/InputParent";
import { InputRenderer } from "./components/input/InputRenderer";
import { RadioRenderer } from "./components/input/RadioRenderer";
import { SwitchRenderer } from "./components/input/SwitchRenderer";
import { SelectRenderer } from "./components/input/SelectRenderer";
import { TextareaRenderer } from "./components/input/TextareaRenderer";
import { CheckboxRenderer } from "./components/input/CheckboxRenderer";
import { DatePickerRenderer } from "./components/input/DatePickerRenderer";
import { CheckboxGroupRenderer } from "./components/input/CheckboxGroupRenderer";
import { Button } from "./components/ui/button";

interface FormStatus {
  success: boolean;
  message: string;
}

interface SubmitResponse {
  success: boolean;
  message: string;
  fieldErrors: Partial<Record<keyof EmployeeFormValues, string>>;
}

function App() {
  const formik = useFormik<EmployeeFormValues>({
    initialValues,
    enableReinitialize: true,
    validateOnChange: true,
    validateOnMount: true,
    validationSchema: employeeSchema,
    onSubmit: async (values, helpers) => {
      try {
        const response = await submitEmployee(values);

        if (!response.success) {
          for (const [field, message] of Object.entries(response.fieldErrors)) {
            if (message) {
              helpers.setFieldError(field, message);
            }
          }

          helpers.setStatus({
            success: false,
            message: response.message,
          } satisfies FormStatus);

          handleShowToast(response.message, "error");
          return;
        }

        helpers.setStatus({
          success: true,
          message: response.message,
        } satisfies FormStatus);
        handleShowToast(response.message, "success");
      } catch (error) {
        const message =
          error instanceof Error
            ? error.message
            : "An unexpected error occurred";

        helpers.setStatus({
          success: false,
          message,
        } satisfies FormStatus);
        handleShowToast(message, "error");
      }
    },
  });

  const submitEmployee = async (
    values: EmployeeFormValues,
  ): Promise<SubmitResponse> => {
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Simulasi email sudah terdaftar
    if (values.email.trim().toLowerCase() === "existing@gmail.com") {
      return {
        success: false,
        message: "Please check your input",
        fieldErrors: {
          email: "Email is already registered",
        },
      };
    }

    return {
      success: true,
      message: "Employee successfully saved!",
      fieldErrors: {},
    };
  };

  const handleShowToast = (
    message: string,
    type: "success" | "error" | "info" | "warning",
  ) => {
    toast.add({
      type,
      description: message,
    });
  };

  const getFieldError = <K extends keyof EmployeeFormValues>(
    field: K,
  ): string | undefined => {
    const error = formik.errors[field];
    return formik.touched[field] && typeof error === "string"
      ? error
      : undefined;
  };

  const getTitleItemError = (
    index: number,
    field: keyof TitleItem,
  ): string | undefined => {
    const errors = formik.errors.titles;
    const touched = formik.touched.titles;

    if (!Array.isArray(errors) || !Array.isArray(touched)) {
      return undefined;
    }

    const itemTouched = touched[index];
    const itemError = errors[index];

    if (
      itemTouched &&
      typeof itemTouched === "object" &&
      itemTouched[field] &&
      itemError &&
      typeof itemError === "object"
    ) {
      return itemError[field];
    }

    return undefined;
  };

  const formStatus = formik.status as FormStatus | undefined;
  const titlesArrayError =
    typeof formik.errors.titles === "string" ? formik.errors.titles : undefined;

  return (
    <>
      <Toaster />
      <main className="min-h-screen bg-background text-foreground">
        <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
          {/* Header */}
          <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <h1 className="text-3xl font-bold tracking-tight">
                Employee Information
              </h1>

              <p className="text-sm text-muted-foreground">
                Employee form playground
              </p>
            </div>

            <ThemeToggle />
          </header>

          {/* Form Section */}
          <FormikProvider value={formik}>
            <form
              onSubmit={formik.handleSubmit}
              noValidate
              className="mt-8 rounded-xl border border-border bg-card p-5 shadow-sm sm:p-7"
            >
              {formStatus?.message && (
                <div
                  role="status"
                  className={`mb-6 rounded-lg border px-4 py-3 text-sm ${
                    formStatus.success
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                      : "border-destructive/30 bg-destructive/10 text-destructive"
                  }`}
                >
                  {formStatus.message}
                </div>
              )}

              <section className="mb-12">
                <div className="mb-6 border-b border-border pb-4">
                  <h2 className="text-lg font-semibold">Personal Information</h2>

                  <p className="mt-1 text-sm text-muted-foreground">
                    Enter the employee&apos;s personal information below.
                  </p>
                </div>

                <InputParent columns={4}>
                  <InputRenderer
                    label="First Name"
                    name="firstName"
                    type="text"
                    placeholder="Enter first name"
                    required
                    colSpan={2}
                    value={formik.values.firstName}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={getFieldError("firstName")}
                  />
                  <InputRenderer
                    label="Last Name"
                    name="lastName"
                    type="text"
                    placeholder="Enter last name"
                    required
                    colSpan={2}
                    value={formik.values.lastName}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={getFieldError("lastName")}
                  />
                  <InputRenderer
                    label="User Name"
                    name="userName"
                    type="text"
                    value={formik.values.userName}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={getFieldError("userName")}
                    placeholder="Enter user name"
                    required
                    colSpan={4}
                  />
                  <InputRenderer
                    label="Email Address"
                    name="email"
                    type="email"
                    value={formik.values.email}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={getFieldError("email")}
                    placeholder="Enter email address"
                    required
                    colSpan={4}
                  />
                  <InputRenderer
                    label="Phone"
                    name="phone"
                    type="tel"
                    required
                    value={formik.values.phone}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={getFieldError("phone")}
                    placeholder="Enter your phone number"
                    colSpan={4}
                  />
                  <DatePickerRenderer
                    label="BirthDate"
                    name="birthDate"
                    required
                    value={formik.values.birthDate}
                    onChange={(date) => formik.setFieldValue("birthDate", date)}
                    onBlur={() => formik.setFieldTouched("birthDate", true)}
                    error={getFieldError("birthDate")}
                    colSpan={2}
                  />
                  <RadioRenderer
                    label="Gender"
                    name="gender"
                    required
                    options={genderOptions}
                    value={formik.values.gender}
                    onChange={(value) => formik.setFieldValue("gender", value)}
                    onBlur={() => formik.setFieldTouched("gender", true)}
                    error={getFieldError("gender")}
                    colSpan={2}
                  />

                  <TextareaRenderer
                    label="Address"
                    name="address"
                    required
                    placeholder="Enter full address"
                    value={formik.values.address}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={getFieldError("address")}
                    colSpan={4}
                    rows={3}
                  />
                </InputParent>
              </section>

              <section className="mb-12">
                <div className="mb-6 border-b border-border pb-4">
                  <h2 className="text-lg font-semibold">Titles &amp; Roles</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Add one or more job titles held by the employee.
                  </p>
                </div>

                <FieldArray name="titles">
                  {({ push, remove }) => (
                    <div className="space-y-4">
                      {formik.values.titles.map((item, index) => (
                        <div
                          key={index}
                          className="grid grid-cols-1 gap-4 rounded-lg border p-4 md:grid-cols-2"
                        >
                          <div className="col-span-full flex items-center justify-between">
                            <h3 className="font-medium">Title #{index + 1}</h3>

                            {formik.values.titles.length > 1 && (
                              <Button
                                type="button"
                                variant="destructive"
                                size="sm"
                                onClick={() => remove(index)}
                              >
                                Remove
                              </Button>
                            )}
                          </div>

                          <InputRenderer
                            label="Title"
                            name={`titles.${index}.title`}
                            placeholder="e.g. Senior Frontend Engineer"
                            required
                            value={item.title}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={getTitleItemError(index, "title")}
                          />

                          <InputRenderer
                            label="Description"
                            name={`titles.${index}.description`}
                            placeholder="Brief role description"
                            required
                            value={item.description}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={getTitleItemError(index, "description")}
                          />
                        </div>
                      ))}

                      {titlesArrayError && (
                        <p className="text-xs text-destructive">
                          {titlesArrayError}
                        </p>
                      )}

                      <Button
                        type="button"
                        variant="outline"
                        onClick={() =>
                          push({
                            title: "",
                            description: "",
                          })
                        }
                      >
                        Add Title
                      </Button>
                    </div>
                  )}
                </FieldArray>
              </section>

              <section className="mb-12">
                <div className="mb-6 border-b pb-4">
                  <h2 className="text-lg font-semibold">
                    Employment Information
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Configure employee department and skills.
                  </p>
                </div>

                <InputParent columns={4}>
                  <SelectRenderer
                    label="Department"
                    name="department"
                    required
                    options={departmentOptions}
                    placeholder="Select department"
                    value={formik.values.department}
                    onChange={(value) =>
                      formik.setFieldValue("department", value)
                    }
                    onBlur={() => formik.setFieldTouched("department", true)}
                    error={getFieldError("department")}
                    colSpan={4}
                  />

                  <CheckboxGroupRenderer
                    label="Technical Skills"
                    name="skills"
                    required
                    options={skillsOptions}
                    value={formik.values.skills}
                    onChange={(value) => formik.setFieldValue("skills", value)}
                    onBlur={() => formik.setFieldTouched("skills", true)}
                    error={getFieldError("skills")}
                    colSpan={4}
                  />

                  <SwitchRenderer
                    label="Active Employee"
                    name="isActive"
                    description="Enable or disable employee status."
                    value={formik.values.isActive}
                    onChange={(value) =>
                      formik.setFieldValue("isActive", value)
                    }
                    onBlur={() => formik.setFieldTouched("isActive", true)}
                    error={getFieldError("isActive")}
                    colSpan={2}
                  />

                  <CheckboxRenderer
                    label="Agree to Terms"
                    name="agreeToTerms"
                    required
                    description="I confirm that the information provided is correct."
                    value={formik.values.agreeToTerms}
                    onChange={(value) =>
                      formik.setFieldValue("agreeToTerms", value)
                    }
                    onBlur={() => formik.setFieldTouched("agreeToTerms", true)}
                    error={getFieldError("agreeToTerms")}
                    colSpan={2}
                  />
                </InputParent>
              </section>

              <div className="flex justify-end gap-3">
                {formik.dirty && (
                  <Button
                    type="button"
                    variant="outline"
                    disabled={formik.isSubmitting}
                    onClick={() => formik.resetForm()}
                  >
                    Reset
                  </Button>
                )}

                <Button type="submit" disabled={formik.isSubmitting}>
                  {formik.isSubmitting ? "Submitting..." : "Submit"}
                </Button>
              </div>
            </form>
          </FormikProvider>
        </div>
      </main>
    </>
  );
}

const departmentOptions = [
  { label: "Engineering", value: "engineering" },
  { label: "Human Resources", value: "hr" },
  { label: "Finance", value: "finance" },
  { label: "Marketing", value: "marketing" },
  { label: "Operations", value: "operations" },
];

const genderOptions = [
  { label: "Male", value: "male" },
  { label: "Female", value: "female" },
];

const skillsOptions = [
  { label: "React.js", value: "react" },
  { label: "JavaScript", value: "javascript" },
  { label: "TypeScript", value: "typescript" },
  { label: "Node.js", value: "nodejs" },
  { label: "Flutter", value: "flutter" },
];

export default App;
