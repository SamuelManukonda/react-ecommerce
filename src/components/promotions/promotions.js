import { Box, Slide } from "@mui/material";
import {
  MessageText,
  PromotionsContainer,
} from "../../styles/theme/Promotions";
import { useEffect, useState } from "react";

const messages = [
  "Free extended warranty on all certified pre-owned cars",
  "Trade-in bonus: Get an extra $2,000 on your trade-in",
  "100% financing for qualified buyers on select models",
];

export default function Promotions() {
  const [messageIndex, setMessageIndex] = useState(0);
  const [show, setShow] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setShow(false);
    }, 3000);

    const interval = setInterval(() => {
      setMessageIndex((prevIndex) => (prevIndex + 1) % messages.length);
      setShow(true);
      setTimeout(() => {
        setShow(false);
      }, 3000);
    }, 4000);

    return () => clearInterval(interval); // Cleanup interval on component unmount
  }, []);

  return (
    <PromotionsContainer>
      <Slide
        direction={show ? "left" : "right"}
        in={show}
        timeout={{ enter: 500, exit: 100 }}
      >
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          width="100%"
          overflow="hidden"
        >
          <MessageText>{messages[messageIndex]}</MessageText>
        </Box>
      </Slide>
    </PromotionsContainer>
  );
}
