 import { WarningIcon } from "@chakra-ui/icons";
 import { Box, Card, Center, Container, Grid, GridItem } from "@chakra-ui/react";
 import React from "react";
 import Cards from "./Cards";

const App = () => {
   return (
     <>
       <Box>hello</Box>
       <Center bg="tomato" h="100px" w="100%" color="white">
         this is center
       </Center>
       <Container maxW="100%" p={2}>
         Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quisquam,
         molestiae.
       </Container>
       <WarningIcon w={8} h={8} color="red.500" />

       <Grid templateColumns="repeat(4, 1fr)" gap={6}>
         <GridItem w="100%" h="10" bg="blue.500" />
         <GridItem w="100%" h="10" bg="blue.500" />
        <GridItem w="100%" h="10" bg="blue.500" />
        <GridItem w="100%" h="10" bg="blue.500" />
         <GridItem w="100%" h="10" bg="blue.500" />
       </Grid>
    </>
   ); 
  };

 export default App;

/*import React from "react";
import Card from "./Card";
import Cards from "./Cards";

const App = () => {
  return (
    <div>
      <Cards title="this is card title" style={{ backgroundColor: "#f0f0f0" }}>
        <p>this is children content</p>
      </Cards>
      <Cards title="this is card title" style={{ backgroundColor: "blue" }}>
        <p>this is children content</p>
      </Cards>
    </div>
  );
};

export default App; */
