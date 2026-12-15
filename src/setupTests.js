import "@testing-library/jest-dom";
import { TextEncoder, TextDecoder } from "util";

// Provide TextEncoder/TextDecoder for react-router-dom v7 inside Jest's jsdom environment
if (typeof global.TextEncoder === "undefined") {
  global.TextEncoder = TextEncoder;
}
if (typeof global.TextDecoder === "undefined") {
  global.TextDecoder = TextDecoder;
}

// Stub window.scrollTo for ScrollToTop component inside jsdom
window.scrollTo = jest.fn();
