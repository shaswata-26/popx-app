// @ts-ignore
import { Box, Button, FormControl, FormLabel, Input, Radio, RadioGroup, Stack, Text, VStack } from "@chakra-ui/react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup({ setUser }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "yes"
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = () => {
    if (form.name && form.email && form.password) {
      setUser({ name: form.name, email: form.email, company: form.company });
      navigate("/account");
    }
  };

  return (
    <Box p={6}>
      <Text fontSize="2xl" fontWeight="bold">Create your PopX account</Text>
      <VStack 
// @ts-ignore
      spacing={4} mt={4}>
        <FormControl isRequired>
          <FormLabel>Full Name</FormLabel>
          <Input name="name" placeholder="Enter full name" onChange={handleChange} />
        </FormControl>
        <FormControl isRequired>
          <FormLabel>Phone number</FormLabel>
          <Input name="phone" placeholder="Enter phone number" onChange={handleChange} />
        </FormControl>
        <FormControl isRequired>
          <FormLabel>Email address</FormLabel>
          <Input name="email" type="email" placeholder="Enter email address" onChange={handleChange} />
        </FormControl>
        <FormControl isRequired>
          <FormLabel>Password</FormLabel>
          <Input name="password" type="password" placeholder="Enter password" onChange={handleChange} />
        </FormControl>
        <FormControl>
          <FormLabel>Company name</FormLabel>
          <Input name="company" placeholder="Enter company name" onChange={handleChange} />
        </FormControl>
        <FormControl isRequired>
          <FormLabel>Are you an Agency?</FormLabel>
          <
// @ts-ignore
          RadioGroup onChange={(val) => setForm({ ...form, agency: val })} defaultValue="yes">
            <Stack direction="row">
              <Radio value="yes">Yes</Radio>
              <Radio value="no">No</Radio>
            </Stack>
          </RadioGroup>
        </FormControl>
        <Button colorScheme="purple" w="100%" onClick={handleSignup}>Create Account</Button>
      </VStack>
    </Box>
  );
}
