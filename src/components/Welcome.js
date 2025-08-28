// @ts-nocheck
import { Box, Button, Text, VStack } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <Box h="100vh" display="flex" justifyContent="center" alignItems="center">
      <VStack spacing={4}>
        <Text fontSize="2xl" fontWeight="bold">Welcome to PopX</Text>
        <Text color="gray.500">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</Text>
        <Button colorScheme="purple" w="250px" onClick={() => navigate("/signup")}>
          Create Account
        </Button>
        <Button variant="outline" w="250px" onClick={() => navigate("/login")}>
          Already Registered? Login
        </Button>
      </VStack>
    </Box>
  );
}
