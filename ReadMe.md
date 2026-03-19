```
cd graph-ql
node server

Appolo graph-ql Server: http://localhost:8000/graphql

```

```
cd client
cd my-app
yarn or yarn install
yarn dev
```

```
query ExampleQuery($id: ID!) {
 getUserById(id: $id) {
  name
  phone
 }
}



{
  "id": 3
}
```

```
query ExampleQuery {
  getTodos{
    id
    title
  }
  getUsers{
    name
  }

}

```
