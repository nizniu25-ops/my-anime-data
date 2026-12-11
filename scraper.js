const fs = require('fs');

async function scrape() {
  try {
    // 使用这个国内直连的动漫 API
    const response = await fetch('https://api.oioweb.cn/api/ani/getList');
    const json = await response.json();
    
    // 提取数据
    const cleanData = json.data.map(item => ({
      title: item.title || item.name,
      cover: item.cover || item.pic
    }));
    
    fs.writeFileSync('anime.json', JSON.stringify(cleanData, null, 2));
    console.log('成功生成 anime.json');
  } catch (error) {
    console.error('抓取失败:', error);
  }
}
scrape();
