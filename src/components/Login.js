// @ts-ignore
import { Box, Button, FormControl, FormLabel, Input, Text, VStack } from "@chakra-ui/react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (email && password) {
      setUser({ name: "Marry Doe", email });
      navigate("/account");
    }
  };

  return (
    <Box p={6}>
      <Text fontSize="2xl" fontWeight="bold">Signin to your PopX account</Text>
      <Text color="gray.500">Lorem ipsum dolor sit amet, consectetur adipiscing elit,</Text>
      <VStack 
// @ts-ignore
      spacing={4} mt={4}>
        <FormControl>
          <FormLabel>Email Address</FormLabel>
          <Input type="email" placeholder="Enter email address" value={email} onChange={(e) => setEmail(e.target.value)} />
        </FormControl>
        <FormControl>
          <FormLabel>Password</FormLabel>
          <Input type="password" placeholder="Enter password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </FormControl>
        <Button colorScheme="purple" w="100%" onClick={handleLogin}>Login</Button>
      </VStack>
    </Box>
  );
}
