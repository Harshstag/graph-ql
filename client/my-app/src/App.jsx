import "./App.css";
import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";

function App() {
  const GET_TODOS = gql`
    query TodoQuery {
      getTodos {
        id
        title
        completed
        user {
          name
        }
      }
    }
  `;

  function DisplayTodos() {
    const { loading, error, data } = useQuery(GET_TODOS);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error : {error.message}</p>;

    console.log(JSON.stringify(data));

    return data.getTodos.map(({ id, title, completed, user }) => (
      <div key={id}>
        <h3>Task: {title}</h3>
        <p>User: {user?.name ?? "Unknown"}</p>
        <p>status:{completed ? "Completed" : "Not completed"}</p>
        <br />
        <b></b>
      </div>
    ));
  }

  return (
    <>
      <section id="spacer"></section>
      <div className="ticks"></div>
      <DisplayTodos />

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  );
}

export default App;
