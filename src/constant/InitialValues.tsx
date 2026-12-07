export interface TitleItem {
  title: string;
  description: string;
}

export interface EmployeeFormValues {
  firstName: string;
  lastName: string;
  userName: string;
  email: string;
  phone: string;
  gender: string;
  department: string;
  birthDate: string;
  skills: string[];
  titles: TitleItem[];
  isActive: boolean;
  address: string;
  agreeToTerms: boolean;
}

export const initialValues: EmployeeFormValues = {
  firstName: "",
  lastName: "",
  userName: "",
  email: "",
  phone: "",
  gender: "",
  department: "",
  birthDate: "",
  address: "",
  skills: [],
  titles: [
    {
      title: "",
      description: "",
    },
  ],
  isActive: true,
  agreeToTerms: false,
};
