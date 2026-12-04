import { createContext, useContext, useReducer, useEffect } from 'react';

const ReadingListContext = createContext();

// The Reducer
const readingListReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_BOOK':
      // Prevent duplicates
      if (state.find((b) => b.id === action.payload.id)) return state;
      return [...state, action.payload];
    case 'REMOVE_BOOK':
      return state.filter((b) => b.id !== action.payload);
    case 'CLEAR_LIST':
      return [];
    case 'INITIALIZE':
      return action.payload;
    default:
      return state;
  }
};

export function ReadingListProvider({ children }) {
  // Load from localStorage on initial mount
  const savedList = JSON.parse(localStorage.getItem('readingList')) || [];
  const [readingList, dispatch] = useReducer(readingListReducer, savedList);

  // Sync to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('readingList', JSON.stringify(readingList));
  }, [readingList]);

  return (
    <ReadingListContext.Provider value={{ readingList, dispatch }}>
      {children}
    </ReadingListContext.Provider>
  );
}

export const useReadingList = () => useContext(ReadingListContext);