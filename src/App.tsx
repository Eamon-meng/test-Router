import type React from "react"
import { createContext, useContext, useState } from "react"

const routes = [
  { path: "/home", component: Home, name: "Home" },
  { path: "/about", component: About, name: "About" },
  { path: "/contact", component: Contact, name: "Contact" },
]

// 创建context
const RouteContext = createContext({
  pathname: "/home",
  setPathname: (path: string) => {},
})

// 创建provider组件
function RouteProvider({ children }: { children: React.ReactNode }) {
  const [pathname, setPathname] = useState("/home")
  return (
    <RouteContext.Provider value={{ pathname, setPathname }}>
      {children}
    </RouteContext.Provider>
  )
}

// 创建useRoute Hook
function useRoute() {
  return useContext(RouteContext)
}

// 创建一个通用的导航链接组件
function RouteLink({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  const { setPathname } = useRoute()
  return (
    <button type="button" onClick={() => setPathname(href)}>
      {children}
    </button>
  )
}
type RouteType = {
  path: string
  component: React.ComponentType
  name: string
}

function RouteSlot({ routes }: { routes: RouteType[] }) {
  const { pathname } = useRoute()
  const route = routes.find(r => r.path === pathname)
  if (!route) {
    return <div>404 - Page Not Found</div>
  }
  const Component = route.component
  return <Component />
}

function Home() {
  return <div>but0000000000</div>
}

function About() {
  return <div>but11111111111</div>
}
function Contact() {
  return <div>but22222222222</div>
}

function App() {
  return (
    <RouteProvider>
      <div>
        <RouteLink href="/home">Home</RouteLink>
        <RouteLink href="/about">About</RouteLink>
        <RouteLink href="/contact">Contact</RouteLink>
      </div>
      <RouteSlot routes={routes} />
    </RouteProvider>
  )
}
export default App
// 1.先得有路径的概念

// 2.把路由配置提取出来，提取到数组里

// 3.把路由静态转换为动态形式的， 有路由配置的数组了就可以动态生成导航按钮，动态渲染组件了

// 4.创建RouterLink组件，封装导航按钮

// 5.创建路由上下文 创建provider组件

// 6.创建 useRoute hook

// 7.更新 RouteLink

// 8.创建RouteSlot组件
