import Button from "./components/Button";

export default function App() {
  return (
    <main>
      <p>Sample Custom Components</p>

      <section className="flex gap-5">
        <Button msg="Ngeks..">Ngeks...</Button>
        <Button>Click me</Button>
        <Button variance="create"  />
        <Button className={'bg-amber-400'}  />

        <button
          onClick={() => alert("HTML Button")}
          className="bg-blue-500 py-[.3rem] px-[.4rem] cursor-pointer"
        >Button</button>
      </section>
    </main>
  );
}
