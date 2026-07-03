import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import App from "./App.tsx"

const root = document.getElementById("root")

if (!root) {
  const span = document.createElement("span")
  span.innerText = "渲染错误"
  document.body.append(span)
} else {
  createRoot(root).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
