const axios = require('axios');
const cheerio = require('cheerio');
const fs = require('fs');

async function scrape() {
  try {
    const { data } = await axios.get('https://mikanani.me/', {
      headers: { 'User-Agent': 'Mozilla/5.0' }
    });
    const $ = cheerio.load(data);
    const results = [];

    $('.an-info .an-text').each((i, el) => {
      const title = $(el).attr('title');
      if (title) {
        results.push({ title });
      }
    });

    const unique = Array.from(new Set(results.map(a => a.title))).map(t => ({ title: t }));
    const finalData = unique.slice(0, 50);

    fs.writeFileSync('anime.json', JSON.stringify(finalData, null, 2));
    console.log('数据抓取成功！');
  } catch (error) {
    console.error('抓取失败:', error.message);
  }
}
scrape();