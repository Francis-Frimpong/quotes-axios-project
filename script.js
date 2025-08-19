class Quotes {
  constructor(text, author = "") {
    this.text = text;
    this.author = author;
  }
}

class QuotesApp {
  constructor(resource, params) {
    this.resource = resource;
    this.params = params;
  }

  async getResource() {
    const response = await axios.get(`${this.resource}`, {
      params: { tags: `${this.params}` },
    });
    return response.data;
  }
}

// https://api.quotable.io/quotes/random',

// const quotes = new QuotesApp(
//   "https://api.quotable.io/quotes/random",
//   "inspirational|wisdom"
// );
// console.log(quotes);
// console.log(quotes.getResource());

axios
  .get("https://api.nasa.gov/planetary/apod", {
    params: { api_key: "YOUR_API_KEY" },
  })
  .then((res) => console.log(res.data))
  .catch((err) => console.error(err));
