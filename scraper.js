const fs = require('fs');

async function scrape() {
  try {
    // 直接请求国内公开接口，不带防盗链
    const response = await fetch('https://api.oioweb.cn/api/ani/getList');
    const json = await response.json();

    if (json && json.code === 200 && json.data) {
      // 仅提取需要的字段，精简数据
      const cleanData = json.data.map(item => ({
        title: item.title || item.name,
        cover: item.cover || item.pic
      }));
      
      fs.writeFileSync('anime.json', JSON.stringify(cleanData, null, 2));
      console.log('数据抓取成功！');
    }
  } catch (error) {
    console.error('抓取失败:', error.message);
  }
}
scrape();
