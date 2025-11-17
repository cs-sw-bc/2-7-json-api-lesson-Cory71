import express from 'express';//opened up express module
import cors from 'cors'; //imported cors module

const app = express(); //created an express api application
app.use(cors()); //enabled CORS on this express application

app.listen(3000, () => {
    console.log('Server is running on port 3000'); //started server on port 3000
    //clients never see this message its only for the developer to know server is working
});

app.get('/helloworld', (req, res) => {
    res.send('Welcome to my World! Hello to you'); //added a route that sends "Welcome to my World! Hello to you" when accessed
});

app.get('/hello/:username', (req, res) => {
    const input = req.params.username; //captures the username from the URL
    //res.send(`Welcome to my World! Hello ${input}`); //sends a personalized welcome message
    res.json({status: "success", message: `Welcome to my World! Hello ${input}`}); //sends a personalized welcome message in JSON format   
});
//localhost:3000/search?release_year=1990&duration=120&filmmaker=coppola
app.get('/search', (req, res) => {
    const releaseYear = Number(req.query.release_year); //captures release_year from query parameters
    const duration = Number(req.query.duration); //captures duration from query parameters
    const filmmaker = req.query.filmmaker; //captures filmmaker from query parameters
    res.json({
        search_results: `Here are the movies released in ${releaseYear} under ${duration} minutes by filmmaker ${filmmaker}`
    }); //sends a JSON response with the search results
});




