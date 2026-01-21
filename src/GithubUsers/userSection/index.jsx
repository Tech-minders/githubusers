import SingleUserV2 from "./singleUserV2";
import users from "./../users.json";

function UsersSection() {
 function toMap(item) {
  return (
    <div>
      <SingleUserV2
       key={item.id}
       avatar_url={item.avatar_url}
       url={item.html_url}
       login={item.login}

      />
    </div>
  );
}

return (
  
    <div className=" flex flex-wrap">
      {users.map(toMap)}
    </div>
 
)
}

export default UsersSection;