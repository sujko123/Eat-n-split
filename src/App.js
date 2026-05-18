import { useState } from "react";

const initialFriends = [
  {
    id: 118836,
    name: "Ja (Maťo)",
    image: "https://i.pravatar.cc/48?u=118836",
    balance: 0,
  },
];

function Button({children,onClick}){
  return(
    <button className="button" onClick={onClick}> {children}</button>
  )
}

export default function App(){
  const [friends,setFriends]=useState(initialFriends);
  const [showfriend,setshowfriend]= useState(false);
  const [selectedFriend,setSelectedFriend] = useState(null);


  function handleshowadd(){
    setshowfriend((show)=>!show);
  }

  function handleAddFriend(friend){
    setFriends((friends)=>[...friends,friend]);
    setshowfriend(false);
  }

  function handleSelection(friend){
    //setSelectedFriend(friend);//
    setSelectedFriend((cur)=> cur?.id===friend.id ? null : friend);
    setshowfriend(false);
  }

  function handleSplitBill(value){
    console.log(value);
    setFriends((friends)=>
      friends.map(friend=>
        friend.id === selectedFriend.id
        ? {...friend, balance: friend.balance + value}: friend
      )
      );

      setSelectedFriend(null);
  }
  return(
    <div className="app">
      <div className="sidebar">
      <Friendslist friends={friends} onSelection={handleSelection} selectedFriend={selectedFriend}/>

      {showfriend && <FormAddFriend onAddFriend={handleAddFriend}/>}
      <Button onClick={handleshowadd}>{showfriend ? 'Close' : 'Add Friend'}</Button>
      </div>

      {selectedFriend && <FormSplitBill selectedFriend={selectedFriend} onSplitBill={handleSplitBill}/>}
    </div>
  )
}

function Friendslist({friends,onSelection,selectedFriend}){
  return (
    <ul>{friends.map( (friend)=> <Friend friend={friend} key={friend.id} onSelection={onSelection} selectedFriend={selectedFriend}/> )}</ul>
  )
}


function Friend({friend,onSelection,selectedFriend}) {
  const isSelected= selectedFriend?.id === friend.id;
  return(
    <div>
    <li className={isSelected ? "selected": ""}> 
        <img src={friend.image} alt={friend.name}/>
        <h3>{friend.name}</h3>
        {friend.balance < 0 ? 
        <p className="red">You owe {Math.abs(friend.balance)} € </p> 
        : <p>{friend.name} owe you {friend.balance} €</p>}

        <Button onClick={()=>onSelection(friend)}> {isSelected ? 'close' : 'select'}</Button>
    </li>
    </div>
  )
}
  

function FormAddFriend({onAddFriend}){
  const[name,setName]=useState('');
  const[image,setimage]=useState("https://i.pravatar.cc/48");


  function handlesubmit(e){
    e.preventDefault();
    if(!name || !image ) return;

    const id= crypto.randomUUID();
    const newFriend={
      id,
      name,
      image: `${image}?=${id}`,
      balance:0,
    };
  onAddFriend(newFriend);
  setName('');
  setimage("https://i.pravatar.cc/48");
  }

  return(
      <form className="form-add-friend" onSubmit={handlesubmit}> 
        <label>👧 Mneo</label>
        <input type='text' value={name} onChange={(e)=>setName(e.target.value)}/>

        <label>🖼 image URL</label>
        <input type='text' value={image} onChange={(e)=>setimage(e.target.value)}/>

        <Button>Add</Button>
      </form>
  )
}

function FormSplitBill({selectedFriend,onSplitBill}){
  const [bill,setbill]= useState("");
  const [paidByUser,setPaidByUser]=useState('');
  const [whoIsPaying,setWhoisPaying]= useState("user");
  const paidByFriend= bill ? bill - paidByUser : '';


  function handlesubmit(e){
    e.preventDefault();

    if(!bill || !paidByUser) return;
    onSplitBill(whoIsPaying === 'user'? paidByFriend : -paidByUser);
  }
  return(
    <form className="form-split-bill" onSubmit={handlesubmit}>
      <h2>Splitnúť {selectedFriend.name}</h2>

       <label>💲 Bill Value </label>
        <input type='text' value={bill} onChange={(e)=>setbill(Number(e.target.value))}/>

       <label>💲 Your Expense </label>
        <input type='text' value={paidByUser} onChange={(e)=>
          setPaidByUser(
            Number(e.target.value) > bill ? paidByUser : Number(e.target.value)
            )}/>

       <label>💲 {selectedFriend.name}' expense </label>
        <input type='text' disabled value={paidByFriend}/>

      <label>🤷‍♀️Who is paying the bill</label>
      <select onChange={(e)=>setWhoisPaying(e.target.value)}>
        <option value="user">You</option>
        <option value="friend">{selectedFriend.name}</option>
      </select>
        <Button>Add</Button>
    </form>
  )
}