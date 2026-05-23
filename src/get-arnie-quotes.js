const { httpGet } = require('./mock-http-interface');

/**
 * @param {GetArnieQuotesInput} urls
 * @returns {ArnieQuoteResponse}
 */
const getArnieQuotes = async (urls) => {
  return Promise.all(
    urls.map(async (url) => {
      const { status, body } = await httpGet(url);
      const { message } = JSON.parse(body);

      if (status === 200) {
        return { 'Arnie Quote': message };
      }

      return { 'FAILURE': message };
    }),
  );
};

module.exports = {
  getArnieQuotes,
};
