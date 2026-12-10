(() => {
  if (customElements.get('upgs-talk')) return;
  const base = new URL('.', document.currentScript.src);
  const chapters = [
    ['Introduction', 0], ['Prior Work', 117.333], ['Methodology', 186.367],
    ['Results', 314.700], ['Conclusion', 392.800]
  ];
  customElements.define('upgs-talk', class extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) return;
      const root = this.attachShadow({mode:'open'});
      root.innerHTML = `<style>
        :host{display:block;width:100%;min-width:0;font:16px -apple-system,BlinkMacSystemFont,Arial,sans-serif}
        section{background:white;border-radius:10px;overflow:hidden}
        video{width:100%;display:block;aspect-ratio:16/9;background:#132843}
        nav{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:3px;container-type:inline-size}
        button{position:relative;border:0;padding:16px 0 12px;background:white;color:#47607a;font:inherit;cursor:pointer;min-width:0}
        button:hover{background:#e8f9fd;color:#0f2842}
        button:focus-visible{outline:3px solid #10c5e8;outline-offset:-4px}
        button[aria-current]{background:#132843;color:white}
        span{display:block;font-weight:600;font-size:clamp(10px,2.8cqw,17px);letter-spacing:-.02em}
        i{position:absolute;inset:0 0 auto;height:5px;background:#cfdae4}
        i:after{content:'';display:block;background:#10c5e8;width:var(--progress,0%);height:100%}
        button[aria-current] i{background:#47617a}
        button[aria-current] i:after{background:#ffd231}
        @container (max-width:340px){span{font-size:2.7cqw}}
      </style>
      <section lang="en"><video aria-label="UPGS presentation at Pacific Graphics 2026" controls playsinline preload="metadata"></video>
      <nav aria-label="Jump to a chapter"></nav></section>`;
      const v = root.querySelector('video');
      v.poster = new URL('poster.jpg',base);
      const track = document.createElement('track');
      Object.assign(track,{kind:'captions',label:'English',srclang:'en',src:new URL('captions.vtt',base).href});
      v.append(track);
      v.src = this.getAttribute('src') || new URL('upgs.mp4',base).href;
      const buttons = chapters.map(([title,start])=>{
        const b = document.createElement('button');
        b.type = 'button';
        b.innerHTML = '<span>'+title+'</span><i></i>';
        b.onclick = ()=>{ v.currentTime=start; v.play().catch(()=>{}); };
        root.querySelector('nav').append(b);
        return b;
      });
      function draw(){
        const t=v.currentTime;
        buttons.forEach((b,i)=>{
          const start=chapters[i][1], end=chapters[i+1]?.[1]??(v.duration||424.3);
          if(t>=start && (t<end || i===buttons.length-1)) b.setAttribute('aria-current','step');
          else b.removeAttribute('aria-current');
          b.style.setProperty('--progress',Math.max(0,Math.min(100,100*(t-start)/(end-start)))+'%');
        });
      }
      ['loadedmetadata','timeupdate','seeking','seeked','ended'].forEach(e=>v.addEventListener(e,draw));
      draw();
    }
  });
})();
