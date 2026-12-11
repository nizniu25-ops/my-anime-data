const fs = require('fs');

async function scrape() {
  try {
    // 使用国内公开的动漫 API
    const response = await fetch('https://api.oioweb.cn/api/ani/getList');
    const json = await response.json();

    if (json && json.code === 200 && json.data) {
      const cleanData = json.data.map(item => ({
        title: item.title || item.name,
        cover: item.cover || item.pic
      }));
      
      fs.writeFileSync('anime.json', JSON.stringify(cleanData, null, 2));
      console.log('数据抓取成功！共 ' + cleanData.length + ' 条');
    } else {
      console.error('接口返回数据格式错误');
    }
  } catch (error) {
    console.error('抓取失败:', error.message);
  }
}
scrape();
