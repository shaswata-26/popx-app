import { Avatar, Box, Text, VStack } from "@chakra-ui/react";

export default function Account({ user }) {
  if (!user) return <Text p={6}>Please login first.</Text>;

  return (
    <Box p={6}>
      <Text fontSize="xl" fontWeight="bold">Account Settings</Text>
      <VStack mt={4} align="start">
        <Avatar name={user.name} src="https://randomuser.me/api/portraits/women/1.jpg" />
        <Text fontWeight="bold">{user.name}</Text>
        <Text color="gray.600">{user.email}</Text>
        <Text>Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt.</Text>
      </VStack>
    </Box>
  );
}
