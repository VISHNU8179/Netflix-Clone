import React, { useEffect, useRef, useState } from 'react'
import './TitleCards.css';
import cards_data from '../../assets/Cards_data';
import { Link } from 'react-router-dom';


const TitleCards = ( {title, category} ) => {
  const [movies , setMoives]  = useState([]);
  const cardsRef = useRef();

  const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlNjUwMTE2M2ZkNDU0ODYwNzgzNWIxOTFmOWUyY2MzMyIsIm5iZiI6MTc2OTY3Njk3OC42ODMsInN1YiI6IjY5N2IyMGIyNzcwMzgyNTI2ZGEwOGM3OSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.f41aLpevg2BGYAEp9u3T3PLV51Bv3ZilwhP6aEgHUEM'
  }
};

  // const handleWheel = (event)=>{
    // event.preventDefault();
    // cardsRef.current.scrollLeft += event.deltaY;
  // }
  
  useEffect(() =>{
    fetch(`https://api.themoviedb.org/3/movie/${category?category:"now_playing"}?language=en-US&page=1`, options)
    .then(res => res.json())
    .then(res => setMoives(res.results))
    .catch(err => console.error(err));

    // cardsRef.current.addEventListener('wheel' , handleWheel);
  }, []);


  return (
    <div className='title-cards'>
      <h2>{title?title:"Popular on Netflix"}</h2>
      <div className="card-list" ref= {cardsRef} >
        {movies.map((card , index)=>{
          return <Link to={`/player/${card.id}`} className="card" key={index}>
            <img src={`https://image.tmdb.org/t/p/w500` + card.backdrop_path}/>
            <p> {card.original_title} </p>
          </Link>
        })}
      </div>
    </div>
  )
}

export default TitleCards
