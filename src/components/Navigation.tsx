import { Link } from "react-router-dom";

const menuItems = [
  { title: "Home", url: "/" },
  { title: "Scala Training", url: "/scala-training" },
  { title: "Spark Training", url: "/spark-training" },
  { title: "About Me/ Contact", url: "/contact" },
];

export default function Navigation() {
  return (
    <ul className="basic">
      {menuItems.map((item) => (
        <li key={item.title}>
          <Link to={item.url}>{item.title}</Link>
        </li>
      ))}
    </ul>
  );
}
