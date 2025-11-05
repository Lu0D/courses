import axios from "axios";
import React from "react";
import Table from "react-bootstrap/Table";

// components // pages
import RemoveUser from "./User/RemoveUser";
import EditUser from "./User/EditUser";

const baseURL = "http://localhost:5000/users";

export default function TableUsers() {
  const [post, setPost] = React.useState(null);

  React.useEffect(() => {
    axios.get(baseURL).then((data) => {
      // console.log(data);
      setPost(data?.data);
    });
  }, []);

  if (!post) return null;

  // console.log(post);

  return (
    <div>
      <h3>Listagem de usuários</h3>
      <Table responsive>
        <thead>
          <tr>
            <th>Nome</th>
            <th>E-mail</th>
            <th>Data de Nascimento</th>
            <th>Cidade</th>
            <th>Estado</th>
            <th>Sexo</th>
            <th>Ativo</th>
            <th>Editar</th>
            <th>Excluir</th>
          </tr>
        </thead>
        {post.map((item, i) => {
          return (
            <tbody key={i}>
              <tr>
                <td>{item?.nm_users}</td>
                <td>{item?.email}</td>
                <td>{item?.dt_b_day}</td>
                <td>{item?.city}</td>
                <td>{item?.state}</td>
                <td>{item?.gender}</td>
                <td>{item?.ative}</td>
                <td>
                  <EditUser user={item} />
                </td>
                <td>
                  <RemoveUser user={item} />
                </td>
              </tr>
            </tbody>
          );
        })}
      </Table>
    </div>
  );
}
