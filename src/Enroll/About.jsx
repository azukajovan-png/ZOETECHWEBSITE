import {
  Box,
  Container,
  Heading,
  Text,
  SimpleGrid,
  Stack,
  Flex,
  Button,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import React from "react";

const MotionBox = motion(Box);

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const About = () => {
  return (
    <Box bg="gray.50" py="100px">
      <Container maxW="1100px">
        {/* Header */}
        <Stack spacing={4} textAlign="center" mb="60px">
          <Heading
            as="h2"
            size="xl"
            color="gray.700"
            letterSpacing="2px"
          >
            OUR OFFER
          </Heading>

          <Box w="80px" h="4px" bg="green.400" mx="auto" />

          <Text fontSize="lg" color="gray.600" maxW="700px" mx="auto">
            Choose from on-site sessions for a hands-on experience, one-on-one virtual sessions for personalized learning, or hybrid sessions that combine the best of both worlds. Our goal is to provide convenient and effective training solutions to meet your unique needs and empower you to thrive in the ever-evolving software landscape.
          </Text>
        </Stack>

        {/* Cards */}
        <SimpleGrid columns={{ base: 1, md: 3 }} spacing="30px">
          {/* CARD */}
          {[
            {
              title: "On-Site Sessions",
              icon: "🏫",
              text:
                "With on-site sessions, you and your team can engage in interactive learning, collaborate effectively, and gain practical skills in custom application development. Experience the convenience and focused training that our on-site sessions offer, tailored to meet your unique needs.",
            },
            {
              title: "One-On-One Virtual",
              icon: "💻",
              text:
                "With one-on-one virtual sessions, you'll have dedicated attention and the flexibility to learn from the comfort of your own space. Maximize your learning potential and achieve your software development objectives with our comprehensive one-on-one virtual sessions.",
            },
            {
              title: "Hybrid Sessions",
              icon: "🔁",
              text:
                "Whether you prefer the convenience of virtual learning or the immersive environment of in-person training, our hybrid sessions provide the best of both worlds. Join us to learn and grow in software development through our dynamic and adaptable hybrid training approach.",
            },
            {
              title: "Weekend Private",
              icon: "📅",
              text:
                "We understand that your schedule may be busy during weekdays. That's why we offer weekend private sessions to accommodate your availability. Our dedicated trainers will work closely with you to provide personalized and focused training on custom application development. Take advantage of the weekends to enhance your skills and unlock new opportunities in the software industry.",
            },
          ].map((item, index) => (
            <MotionBox
              key={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              bg="white"
              borderRadius="lg"
              boxShadow="md"
              overflow="hidden"
              role="group"
              _hover={{ boxShadow: "xl", transform: "translateY(-6px)" }}
              transition="all 0.3s ease"
            >
              {/* GREEN TOP STRIP */}
              <Box
                h="6px"
                bg="green.400"
                transform="scaleX(0)"
                transformOrigin="left"
                transition="0.3s"
                _groupHover={{ transform: "scaleX(1)" }}
              />

              {/* CONTENT */}
              <Box p="30px">
                {/* ICON */}
                <Flex
                  w="50px"
                  h="50px"
                  bg="green.400"
                  color="white"
                  align="center"
                  justify="center"
                  borderRadius="full"
                  fontSize="24px"
                  mb="20px"
                >
                  {item.icon}
                </Flex>

                <Heading size="md" mb={3} color="gray.800">
                  {item.title}
                </Heading>

                <Text color="gray.600">{item.text}</Text>
              </Box>
            </MotionBox>
          ))}

          <MotionBox
  variants={cardVariants}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
  gridColumn={{ base: "span 1", md: "span 2" }}
  bg="white"
  borderRadius="lg"
  boxShadow="lg"
  border="2px solid"
  borderColor="green.400"
  p="40px"
  _hover={{
    boxShadow: "2xl",
    transform: "translateY(-6px)",
    borderColor: "green.500",
  }}
>
  <Stack spacing={5}>
    <Heading size="lg" color="gray.800">
      Program Registration
    </Heading>

    <Text color="gray.600">
      Your application will be treated within <strong>3 days</strong>. Upon
      acceptance of your application, you will be required to make payment for
      the specific program you selected.
    </Text>

    <Text fontWeight="bold" color="green.600">
      Example Program Fee: ₦250,000 – ₦650,000
    </Text>

    {/* Info preview */}
    <Box>
      <Text fontSize="sm" color="gray.500">
        Required Information:
      </Text>
      <Text color="gray.600">
        • Full Name <br />
        • Email Address <br />
        • Phone Number <br />
        • Age Range <br />
        • Program of Interest <br />
        • Reason for Choice
      </Text>
    </Box>

    {/* Button */}
    <Button
      size="lg"
      bg="green.400"
      color="white"
      alignSelf="flex-start"
      px="40px"
      _hover={{
        bg: "green.500",
        transform: "translateY(-2px)",
        boxShadow: "lg",
      }}
      transition="0.3s"
    >
      Register Now
    </Button>
  </Stack>
</MotionBox>

        </SimpleGrid>
      </Container>
    </Box>
  );
};

export default About;
