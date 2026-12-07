/* GN7 标签 / 分类 / 展开器 */

var GN7_TAGS=["ancient-chinese","culture","food","retro","street","craft","feiyi","renwen","shougongyi","festival","jieqing","minsu","chuantong","shijing","sports","rural","difang","minzu","snow","dance","music","neon","ocean","ritual","family","nature","desert","animal","grassland","school","work","hongkong","sci-fi","soviet","y2k","cyberpunk","steampunk","western","scandinavian","tropical","polar","post-apocalyptic","medieval","renaissance","art-deco","bauhaus","hippie","disco","jazz","cold-war","space","egyptian","greek","mayan","incan","viking","nomad","mediterranean","latin","safari","modern","chinese-modern","wabi-sabi","xiyu","silk-road","hakka","minnan","huizhou","jinshang","shanbei","chuanxi","dianxi","liaojin","xixia","nanzhao","dali","tubo","uyghur","loulan","qiuci","dangxiang","xianbei","xiongnu","nuzhen","qidan","city","tech","northwest","southwest","northeast","jiangnan","plateau","island","border","winter"];
var GN7_CATS=[["period-historical","古风 / 历史"],["product-commercial","产品商业"],["asmr","ASMR"],["dance","舞蹈"],["sports","体育、赛车"],["documentary-landscape","纪实 / 风光"],["selfie-vlog","自拍 / Vlog"],["cinematic-story","电影感 / 剧情"],["soviet","苏联风"],["y2k-street","Y2K / 街景"],["fantasy-animation","奇幻 / 动画 CG"],["fashion-portrait","时尚人像"]];
var GN7_ROWS=[];

/* GN7 渐进展开：行数据分块到达后由主脚本分批展开（展开逻辑与编码端逐字对应） */
var GN7_LOADER = (function(){
  var expanded = 0, complete = false, chunkIdx = 0, cache = null, pos = 0;
  function ensure(){
    while (cache === null || pos >= cache.length){
      if (chunkIdx >= GN7_ROWS.length) return false;
      cache = GN7_ROWS[chunkIdx].split(";");
      chunkIdx++; pos = 0;
    }
    return true;
  }
  function n(s){ return parseInt(s, 36); }
  function expandOne(){
    var j, f = cache[pos].split("|"); pos++;
    var h = f[0].split("."), tz = "";
    for (j = 0; j < h.length; j++){ if (j) tz += "·"; tz += GN7_TZPARTS[n(h[j])]; }
    var tg = f[2] === "" ? [] : f[2].split(".");
    for (j = 0; j < tg.length; j++) tg[j] = GN7_TAGS[n(tg[j])];
    var sg = f[3], text = "";
    for (j = 0; j + 3 <= sg.length; j += 3) text += GN7_FRAGS[n(sg.substr(j, 3))];
    var cat = GN7_CATS[n(f[1].charAt(0))];
    PROMPTS.push({
      id: "GN" + (7999241 + expanded), tz: tz, te: "", cat: cat[0], catz: cat[1],
      au: "Muse 组合生成", au_url: null, url: null, date: "2026-12-03",
      sec: 10, asp: f[1].charAt(1) === "1" ? "16:9" : "9:16", ref: false, lang: "Chinese",
      text: text, chars: text.length, tags: tg
    });
    expanded++;
  }
  return {
    total: 2000000,
    loaded: function(){ return expanded; },
    done: function(){ return complete && expanded >= 2000000; },
    setComplete: function(){ complete = true; },
    expandBatch: function(limit){
      var end = expanded + limit;
      while (expanded < end && ensure()) expandOne();
      return expanded;
    }
  };
})();
