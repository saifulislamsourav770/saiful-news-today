export default function handler(req,res){
 const t=String(req.query.t||'The Daily Voice — প্রতিদিনের কণ্ঠ').slice(0,200);
 let img=String(req.query.img||'/og-image.png');
 if(img.startsWith('/')) img='https://the-daily-voice.vercel.app'+img;
 if(!/^https:\/\//.test(img)) img='https://the-daily-voice.vercel.app/og-image.png';
 const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const dest='https://the-daily-voice.vercel.app/?news='+encodeURIComponent(t);
 const self='https://the-daily-voice.vercel.app/api/news?t='+encodeURIComponent(t)+'&img='+encodeURIComponent(img.replace('https://the-daily-voice.vercel.app',''));
 const type=img.toLowerCase().endsWith('.png')?'image/png':'image/jpeg';
 res.setHeader('Content-Type','text/html; charset=utf-8');
 res.setHeader('Cache-Control','public, max-age=3600');
 res.status(200).send(`<!doctype html><html lang="bn"><head><meta charset="utf-8"><title>${esc(t)} | The Daily Voice</title><meta property="og:type" content="article"><meta property="og:site_name" content="The Daily Voice"><meta property="og:title" content="${esc(t)}"><meta property="og:description" content="বিস্তারিত পড়ুন The Daily Voice — প্রতিদিনের কণ্ঠে"><meta property="og:image" content="${esc(img)}"><meta property="og:image:secure_url" content="${esc(img)}"><meta property="og:image:type" content="${type}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:url" content="${esc(self)}"><link rel="canonical" href="${esc(self)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(t)}"><meta name="twitter:image" content="${esc(img)}"><meta http-equiv="refresh" content="0;url=${esc(dest)}"></head><body><a href="${esc(dest)}">${esc(t)}</a></body></html>`);
}
