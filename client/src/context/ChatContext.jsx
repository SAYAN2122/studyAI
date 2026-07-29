import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

const ChatContext = createContext();

const API_URL = import.meta.env.VITE_API_URL;

export const ChatProvider = ({ children }) => {

  const [chats, setChats] = useState([]);

  const [loadingChats, setLoadingChats] =
    useState(false);

  /*
  ======================================
  Load Chats
  ======================================
  */

  const loadChats = async () => {

    try {

      setLoadingChats(true);

      const token =
        localStorage.getItem("token");

      const response = await fetch(

        `${API_URL}/api/chats`,

        {

          headers: {

            Authorization:
              `Bearer ${token}`,

          },

        }

      );

      const data =
        await response.json();

      if (data.success) {

        setChats(data.chats);

      }

    } catch (error) {

      console.error(error);

    } finally {

      setLoadingChats(false);

    }

  };

  /*
  ======================================
  Create Chat
  ======================================
  */

  const createChat = (chat) => {

    setChats((prev)=>[

      chat,

      ...prev,

    ]);

  };

  /*
  ======================================
  Delete Chat
  ======================================
  */

  const removeChat = (id)=>{

    setChats((prev)=>

      prev.filter(

        (chat)=>

          chat._id!==id

      )

    );

  };

  /*
  ======================================
  Rename Chat
  ======================================
  */

  const renameChat=(id,title)=>{

    setChats((prev)=>

      prev.map((chat)=>{

        if(chat._id===id){

          return{

            ...chat,

            title,

          };

        }

        return chat;

      })

    );

  };

  /*
  ======================================
  Refresh Chat
  ======================================
  */

  const updateChat=(chat)=>{

    setChats((prev)=>{

      const exists=

        prev.find(

          c=>c._id===chat._id

        );

      if(exists){

        return prev.map(c=>

          c._id===chat._id

          ? chat

          : c

        );

      }

      return[

        chat,

        ...prev,

      ];

    });

  };

  useEffect(()=>{

    loadChats();

  },[]);

  return(

    <ChatContext.Provider

      value={{

        chats,

        loadingChats,

        loadChats,

        createChat,

        removeChat,

        renameChat,

        updateChat,

      }}

    >

      {children}

    </ChatContext.Provider>

  );

};

export const useChats=()=>{

  return useContext(ChatContext);

};