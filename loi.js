/* NGÂN: lõi dùng chung. Mã phần tử WiPix nằm trong window.NGAN (khai ở Mã tùy chỉnh). */
window.N = window.N || {};
N.ID = window.NGAN || {}; N.at = k => document.getElementById(N.ID[k]);
N.BASE = document.currentScript.src.replace(/[^/]*$/, '');
N.HOME = /(^|\.)wipixplatform\.com$/.test(location.hostname) ? '/'+location.pathname.split('/')[1]+'/' : '/';
N.tasks = []; N.starts = [];
N.anh = (k, goc) => { const e = N.at(k), i = e && (e.tagName === 'IMG' ? e : e.querySelector('img')), s = e && (e.dataset.src || i && (i.dataset.src || i.getAttribute('src'))) || ''; return /^(https?:)?\/\/|^\//.test(s) && !s.includes('ngan-'+goc+'.') ? s : ''; }; // ảnh màn đầu thay trong WiPix; còn ảnh gốc thì trả về rỗng
N.link = p => N.HOME+(p.kind+' '+p.name).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')+'.html';
(function(){var e=`1.3.32`;function t(e,t,n){return Math.max(e,Math.min(t,n))}function n(e,t,n){return(1-n)*e+n*t}function r(e,t,r,i){return n(e,t,1-Math.exp(-r*i))}function i(e,t){return(e%t+t)%t}var a=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(e){if(!this.isRunning)return;let n=!1;if(this.duration&&this.easing){this.currentTime+=e;let r=t(0,this.currentTime/this.duration,1);n=r>=1;let i=n?1:this.easing(r);this.value=this.from+(this.to-this.from)*i}else this.lerp?(this.value=r(this.value,this.to,this.lerp*60,e),Math.abs(this.to-this.value)<.05&&(this.value=this.to,n=!0)):(this.value=this.to,n=!0);n&&this.stop(),this.onUpdate?.(this.value,n)}stop(){this.isRunning=!1}fromTo(e,t,{lerp:n,duration:r,easing:i,onStart:a,onUpdate:o}){this.from=this.value=e,this.to=t,this.lerp=n,this.duration=r,this.easing=i,this.currentTime=0,this.isRunning=!0,a?.(),this.onUpdate=o}};function o(e,t){let n;return function(...r){clearTimeout(n),n=setTimeout(()=>{n=void 0,e.apply(this,r)},t)}}var s=class{wrapper;content;width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(e,t,{autoResize:n=!0,debounce:r=250}={}){this.wrapper=e,this.content=t,n&&(this.debouncedResize=o(this.resize,r),this.wrapper instanceof Window?window.addEventListener(`resize`,this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener(`resize`,this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},c=class{events={};emit(e,...t){let n=this.events[e]||[];for(let e=0,r=n.length;e<r;e++)n[e]?.(...t)}on(e,t){return this.events[e]?this.events[e].push(t):this.events[e]=[t],()=>{this.events[e]=this.events[e]?.filter(e=>t!==e)}}off(e,t){this.events[e]=this.events[e]?.filter(e=>t!==e)}destroy(){this.events={}}};let l=/* @__PURE__ */ new Set([`button`,`checkbox`,`image`,`reset`,`submit`]);function u(e,t){return e instanceof HTMLElement?e.matches(`button, summary`)||e instanceof HTMLInputElement&&l.has(e.type)?t===` `:e.isContentEditable||e.matches(`input, textarea, select, video, audio, embed, object`)||e.localName.includes(`-`)&&!e.shadowRoot:!1}function d({key:e,shiftKey:t},n,r,i){if(t&&e!==` `)return;let a=n*.875;if(e===`ArrowUp`)return{deltaX:0,deltaY:-40};if(e===`ArrowDown`)return{deltaX:0,deltaY:40};if(e===`ArrowLeft`)return{deltaX:-40,deltaY:0};if(e===`ArrowRight`)return{deltaX:40,deltaY:0};if(e===`PageUp`)return{deltaX:0,deltaY:-a};if(e===`PageDown`)return{deltaX:0,deltaY:a};if(e===` `)return{deltaX:0,deltaY:t?-a:a};if(e===`Home`)return{deltaX:0,deltaY:-r};if(e===`End`)return{deltaX:0,deltaY:i-r}}let f={passive:!1};function p(e,t){return e===1?16.666666666666668:e===2?t:1}var m=class{element;options;touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new c;constructor(e,t={wheelMultiplier:1,touchMultiplier:1}){this.element=e,this.options=t,window.addEventListener(`resize`,this.onWindowResize),this.onWindowResize(),this.element.addEventListener(`wheel`,this.onWheel,f),this.element.addEventListener(`touchstart`,this.onTouchStart,f),this.element.addEventListener(`touchmove`,this.onTouchMove,f),this.element.addEventListener(`touchend`,this.onTouchEnd,f)}on(e,t){return this.emitter.on(e,t)}destroy(){this.emitter.destroy(),window.removeEventListener(`resize`,this.onWindowResize),this.element.removeEventListener(`wheel`,this.onWheel,f),this.element.removeEventListener(`touchstart`,this.onTouchStart,f),this.element.removeEventListener(`touchmove`,this.onTouchMove,f),this.element.removeEventListener(`touchend`,this.onTouchEnd,f)}onTouchStart=e=>{let{clientX:t,clientY:n}=e.targetTouches?e.targetTouches[0]:e;this.touchStart.x=t,this.touchStart.y=n,this.lastDelta={x:0,y:0},this.emitter.emit(`scroll`,{deltaX:0,deltaY:0,event:e})};onTouchMove=e=>{let{clientX:t,clientY:n}=e.targetTouches?e.targetTouches[0]:e,r=-(t-this.touchStart.x)*this.options.touchMultiplier,i=-(n-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=n,this.lastDelta={x:r,y:i},this.emitter.emit(`scroll`,{deltaX:r,deltaY:i,event:e})};onTouchEnd=e=>{this.emitter.emit(`scroll`,{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:e})};onWheel=e=>{let{deltaMode:t}=e,{deltaX:n,deltaY:r}=e,i=p(t,this.window.width),a=p(t,this.window.height);n*=i,r*=a,n*=this.options.wheelMultiplier,r*=this.options.wheelMultiplier,this.emitter.emit(`scroll`,{deltaX:n,deltaY:r,event:e})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}};let h=e=>Math.min(1,1.001-2**(-10*e)),g=/* @__PURE__ */ new WeakMap;var _=class n{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_isManuallyLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;_pressedNode=null;nestedInstances=/* @__PURE__ */ new Set;_nestedSweepFrame=0;_adopter=null;reducedMotionMediaQuery=window.matchMedia(`(prefers-reduced-motion: reduce)`);isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new a;emitter=new c;dimensions;virtualScroll;static get(e){return g.get(e)}constructor({wrapper:t=window,content:n=document.documentElement,eventsTarget:r=t,smoothWheel:i=!0,syncTouch:a=!1,syncTouchLerp:o=.075,touchInertiaExponent:c=1.7,duration:l,easing:u,lerp:d=.1,infinite:f=!1,orientation:p=`vertical`,gestureOrientation:_=p===`horizontal`?`both`:`vertical`,touchMultiplier:v=1,wheelMultiplier:y=1,autoResize:b=!0,prevent:x,virtualScroll:S,overscroll:C=!0,autoRaf:w=!1,anchors:T=!1,autoToggle:E=!1,allowNestedScroll:D=!1,__experimental__naiveDimensions:O=!1,naiveDimensions:k=O,stopInertiaOnNavigate:A=!1,respectReducedMotion:j=!0,smoothKeyboard:M=!1}={}){window.lenisVersion=e,window.lenis||(window.lenis={}),window.lenis.version=e,p===`horizontal`&&(window.lenis.horizontal=!0),a===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),t&&t!==document.documentElement||(t=window),typeof l==`number`&&typeof u!=`function`?u=h:typeof u==`function`&&typeof l!=`number`&&(l=1),this.options={wrapper:t,content:n,eventsTarget:r,smoothWheel:i,syncTouch:a,syncTouchLerp:o,touchInertiaExponent:c,duration:l,easing:u,lerp:d,infinite:f,gestureOrientation:_,orientation:p,touchMultiplier:v,wheelMultiplier:y,autoResize:b,prevent:x,virtualScroll:S,overscroll:C,autoRaf:w,anchors:T,autoToggle:E,allowNestedScroll:D,naiveDimensions:k,stopInertiaOnNavigate:A,respectReducedMotion:j,smoothKeyboard:M},this.dimensions=new s(t,n,{autoResize:b}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener(`scroll`,this.onNativeScroll),this.options.wrapper.addEventListener(`scrollend`,this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener(`click`,this.onClick),this.options.wrapper.addEventListener(`pointerdown`,this.onPointerDown),this.virtualScroll=new m(r,{touchMultiplier:v,wheelMultiplier:y}),this.virtualScroll.on(`scroll`,this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener(`keydown`,this.onKeyDown),window.addEventListener(`keydown`,this.onKeyDownCapture,{capture:!0}),window.addEventListener(`pointerdown`,this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener(`transitionend`,this.onTransitionEnd)),g.set(this.rootElement,this)}destroy(){for(let e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),g.get(this.rootElement)===this&&g.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener(`scroll`,this.onNativeScroll),this.options.wrapper.removeEventListener(`scrollend`,this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener(`pointerdown`,this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener(`click`,this.onClick),this.options.smoothKeyboard&&(window.removeEventListener(`keydown`,this.onKeyDown),window.removeEventListener(`keydown`,this.onKeyDownCapture,{capture:!0}),window.removeEventListener(`pointerdown`,this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener(`transitionend`,this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}onScrollEnd=e=>{e instanceof CustomEvent||(this.isScrolling===`smooth`||this.isScrolling===!1)&&e.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent(`scrollend`,{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let e=this.isHorizontal?`overflow-x`:`overflow-y`;return getComputedStyle(this.rootElement)[e]}checkOverflow(){[`hidden`,`clip`].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=e=>{e.propertyName?.includes(`overflow`)&&e.target===this.rootElement&&this.checkOverflow()};setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:`instant`}):this.options.wrapper.scrollTo({top:e,behavior:`instant`})}onClick=e=>{let t=e.composedPath().flatMap(e=>{if(!(e instanceof HTMLAnchorElement&&e.href))return[];try{return[new URL(e.href)]}catch{return[]}}),n=new URL(window.location.href);if(this.options.anchors){let e=t.find(e=>n.host===e.host&&n.pathname===e.pathname&&e.hash);if(e){let t=typeof this.options.anchors==`object`&&this.options.anchors?this.options.anchors:void 0,{hash:n}=e,r=document.getElementById(n.slice(1))?n:n.replace(/(?:%[\da-f]{2})+/gi,e=>{try{return decodeURIComponent(e)}catch{return e}});this.scrollTo(r,t);return}}this.options.stopInertiaOnNavigate&&t.some(e=>n.host===e.host&&n.pathname!==e.pathname)&&this.internalReset()};onPointerDown=e=>{e.button===1&&this.internalReset()};onPress=e=>{e.target instanceof Node&&(this._pressedNode=new WeakRef(e.target))};onKeyDownCapture=()=>{window.removeEventListener(`keydown`,this.onKeyDown),window.addEventListener(`keydown`,this.onKeyDown)};onKeyDown=e=>{if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;let t=e.composedPath();if(u(t[0],e.key))return;let n=this._pressedNode?.deref();if(t[0]===document.body&&n?.isConnected){t=[];for(let e=n;e;e=e.parentNode??e.host??null)t.push(e)}if(!t.includes(this.rootElement)||this.prefersReducedMotion)return;let r=d(e,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?i(this.targetScroll,this.limit):this.targetScroll,this.limit);r&&this.onVirtualScroll({...r,event:e},t)};isTouchOnSelectionHandle(e){let t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;let n=e.targetTouches[0]??e.changedTouches[0];if(!n)return!1;let r=t.getRangeAt(0).getClientRects();if(r.length===0)return!1;let i=r[0],a=r[r.length-1],o=Math.hypot(n.clientX-i.left,n.clientY-i.top)<=40,s=Math.hypot(n.clientX-a.right,n.clientY-a.bottom)<=40;return o||s}onVirtualScroll=(e,t=e.event.composedPath())=>{if(typeof this.options.virtualScroll==`function`&&this.options.virtualScroll(e)===!1)return;let{deltaX:n,deltaY:r,event:i}=e;if(this.emitter.emit(`virtual-scroll`,{deltaX:n,deltaY:r,event:i}),i.ctrlKey||i.lenisStopPropagation)return;let a=i.type.includes(`touch`),o=i.type.includes(`wheel`),s=i.type===`keydown`;if(a&&this.isIos&&(i.type===`touchstart`&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(i)),this._isDraggingSelection)){i.type===`touchend`&&(this._isDraggingSelection=!1);return}this.isTouching=i.type===`touchstart`||i.type===`touchmove`;let c=n===0&&r===0;if(this.options.syncTouch&&a&&i.type===`touchstart`&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}let l=this.options.gestureOrientation===`vertical`&&r===0||this.options.gestureOrientation===`horizontal`&&n===0,u=this.options.allowNestedScroll===`smooth`;if(c||l&&!u)return;let d=Math.abs(n)>=Math.abs(r)?`horizontal`:`vertical`;if(this._adopter&&d!==(this.isHorizontal?`horizontal`:`vertical`))return;let f=t.slice(0,t.indexOf(this.rootElement)),p=this.options.prevent,m=e=>typeof p==`function`&&p?.(e)||e.hasAttribute?.(`data-lenis-prevent`)||d===`vertical`&&e.hasAttribute?.(`data-lenis-prevent-vertical`)||d===`horizontal`&&e.hasAttribute?.(`data-lenis-prevent-horizontal`)||a&&e.hasAttribute?.(`data-lenis-prevent-touch`)||o&&e.hasAttribute?.(`data-lenis-prevent-wheel`)||s&&e.hasAttribute?.(`data-lenis-prevent-keyboard`),h=f.find(e=>e instanceof HTMLElement&&(m(e)||(this.options.allowNestedScroll||s)&&this.hasNestedScroll(e,{deltaX:n,deltaY:r})));if(h){u&&(o&&this.options.smoothWheel||a&&this.options.syncTouch)&&!f.slice(f.indexOf(h)).some(e=>e instanceof HTMLElement&&m(e))&&this.isNestedAdoptable(h)&&this.adoptNestedScroller(h,e);return}if(l)return;let g=this.options.syncTouch&&a||this.options.smoothWheel&&o||s,_=!g&&i.type===`touchmove`&&!i.cancelable;if(this.isStopped||this.isLocked&&!_){i.cancelable&&i.preventDefault();return}if(!g){this.isScrolling=`native`,this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),i.lenisStopPropagation=!0;return}let v=r;this.options.gestureOrientation===`both`?v=Math.abs(r)>Math.abs(n)?r:n:this.options.gestureOrientation===`horizontal`&&(v=n),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?v:r)>0||this.animatedScroll===this.limit&&(this._adopter?v:r)<0))&&(i.lenisStopPropagation=!0),i.cancelable&&i.preventDefault();let y=a&&this.options.syncTouch,b=a&&i.type===`touchend`;b&&(v=Math.sign(v)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+v,{programmatic:!1,...y?{lerp:b?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit(`scroll`,this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent)this._preventNextNativeScrollEvent=!1;else if(this.isScrolling===!1||this.isScrolling===`native`){let e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling=`native`),this.emit(),this.settleNativeScrollLater()}};settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!==`smooth`&&(this.isScrolling!==!1||this.velocity!==0)&&(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit())},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){this.isStopped&&(this.options.autoToggle?this.rootElement.style.removeProperty(`overflow`):this.internalStart())}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){this.isStopped||(this.options.autoToggle?this.rootElement.style.setProperty(`overflow`,`clip`):this.internalStop())}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}raf=e=>{let t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(let n of this.nestedInstances)n.time=t,n.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)};get isAnimating(){if(this.animate.isRunning)return!0;for(let e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();this.options.autoRaf&&this._rafId===null&&(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:n=0,immediate:r=!1,lock:i=!1,programmatic:a=!0,lerp:o=a?this.options.lerp:void 0,duration:s=a?this.options.duration:void 0,easing:c=a?this.options.easing:void 0,onStart:l,onComplete:u,force:d=!1,userData:f}={}){if(this.prefersReducedMotion&&(a?r=!0:(o=1,s=void 0,c=void 0)),(this.isStopped||this._isLocked)&&!d)return;let p=e,m=n;if(typeof p==`string`&&[`top`,`left`,`start`,`#`].includes(p))p=0;else if(typeof p==`string`&&[`bottom`,`right`,`end`].includes(p))p=this.limit;else{let e=null;if(typeof p==`string`?(e=p.startsWith(`#`)?document.getElementById(p.slice(1)):document.querySelector(p),e||(p===`#top`?p=0:console.warn(`Lenis: Target not found`,p))):p instanceof Element&&(e=p),e){if(this.options.wrapper!==window){let e=this.rootElement.getBoundingClientRect();m-=this.isHorizontal?e.left:e.top}let t=e.getBoundingClientRect(),n=getComputedStyle(e),r=this.isHorizontal?Number.parseFloat(n.scrollMarginLeft):Number.parseFloat(n.scrollMarginTop),i=getComputedStyle(this.rootElement),a=this.isHorizontal?Number.parseFloat(i.scrollPaddingLeft):Number.parseFloat(i.scrollPaddingTop);p=(this.isHorizontal?t.left:t.top)+this.animatedScroll-(Number.isNaN(r)?0:r)-(Number.isNaN(a)?0:a)}}if(typeof p==`number`){if(p+=m,this.options.infinite){if(a){this.targetScroll=this.animatedScroll=this.scroll;let e=p-this.animatedScroll;e>this.limit/2?p-=this.limit:e<-this.limit/2&&(p+=this.limit)}}else p=t(0,p,this.limit);p===this.targetScroll?(l?.(this),u?.(this)):(this.userData=f??{},r?(this.animatedScroll=this.targetScroll=p,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),u?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()})):(a||(this.targetScroll=p),typeof s==`number`&&typeof c!=`function`?c=h:typeof c==`function`&&typeof s!=`number`&&(s=1),this.animate.fromTo(this.animatedScroll,p,{duration:s,easing:c,lerp:o,onStart:()=>{i&&(this.isLocked=!0),this.isScrolling=`smooth`,l?.(this)},onUpdate:(e,t)=>{this.isScrolling=`smooth`,this.lastVelocity=this.velocity,this.velocity=e-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=e,this.setScroll(this.scroll),a&&(this.targetScroll=e),t||this.emit(),t&&(this.internalReset(),this.emit(),u?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()))}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(g.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,t){let r=getComputedStyle(e),i=[`auto`,`overlay`,`scroll`].includes(r.overflowX)&&e.scrollWidth>e.clientWidth,a=[`auto`,`overlay`,`scroll`].includes(r.overflowY)&&e.scrollHeight>e.clientHeight,o=i&&!a?`horizontal`:`vertical`,s=window.lenis?.horizontal,c=new n({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});c._adopter=this,window.lenis&&(window.lenis.horizontal=s),this.nestedInstances.add(c),t.event.type.includes(`touch`)&&(c.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,c.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,c.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,c.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),c.onVirtualScroll(t)}hasNestedScroll(e,{deltaX:t,deltaY:n}){let r=Date.now();e._lenis||={};let i=e._lenis,a,o,s,c,l,u,d,f,p,m;if(r-(i.time??0)>2e3){i.time=Date.now();let t=window.getComputedStyle(e);if(i.computedStyle=t,a=[`auto`,`overlay`,`scroll`].includes(t.overflowX),o=[`auto`,`overlay`,`scroll`].includes(t.overflowY),l=[`auto`].includes(t.overscrollBehaviorX),u=[`auto`].includes(t.overscrollBehaviorY),i.hasOverflowX=a,i.hasOverflowY=o,!(a||o))return!1;d=e.scrollWidth,f=e.scrollHeight,p=e.clientWidth,m=e.clientHeight,s=d>p,c=f>m,i.isScrollableX=s,i.isScrollableY=c,i.scrollWidth=d,i.scrollHeight=f,i.clientWidth=p,i.clientHeight=m,i.hasOverscrollBehaviorX=l,i.hasOverscrollBehaviorY=u}else s=i.isScrollableX,c=i.isScrollableY,a=i.hasOverflowX,o=i.hasOverflowY,d=i.scrollWidth,f=i.scrollHeight,p=i.clientWidth,m=i.clientHeight,l=i.hasOverscrollBehaviorX,u=i.hasOverscrollBehaviorY;if(!(a&&s||o&&c))return!1;let h=Math.abs(t)>=Math.abs(n)?`horizontal`:`vertical`,g,_,v,y,b,x;if(h===`horizontal`)g=Math.round(e.scrollLeft),_=d-p,v=t,y=a,b=s,x=l;else if(h===`vertical`)g=Math.round(e.scrollTop),_=f-m,v=n,y=o,b=c,x=u;else return!1;return!x&&(g>=_||g<=0)||(v>0?g<_:g>0)&&y&&b}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?`x`:`y`]}get isHorizontal(){return this.options.orientation===`horizontal`}get actualScroll(){let e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?i(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling===`smooth`}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e=`lenis`;return this.options.autoToggle&&(e+=` lenis-autoToggle`),this.isStopped&&(e+=` lenis-stopped`),this.isLocked&&(e+=` lenis-locked`),this.isScrolling&&(e+=` lenis-scrolling`),this.isScrolling===`smooth`&&(e+=` lenis-smooth`),e}updateClassName(){this.cleanUpClassName(),this.className.split(` `).forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(let e of Array.from(this.rootElement.classList))(e===`lenis`||e.startsWith(`lenis-`))&&this.rootElement.classList.remove(e)}};globalThis.Lenis=_,globalThis.Lenis.prototype=_.prototype})();
//# sourceMappingURL=lenis.min.js.map
/* Dữ liệu cửa hàng: sửa tên, giá, mô tả ở đây. */


/* Kích thước ảnh gốc (px) của từng nhạc cụ, dùng để giữ tỉ lệ. */
N.SIZE = {guitar:[633,1515],violin:[582,1516],sax:[777,1507],piano:[1388,984],drums:[1528,982],dantranh:[1519,428],classic:[345,942],electric:[368,950],ukulele:[285,838],cello:[338,1008],trumpet:[590,226],upright:[569,494],cajon:[392,516],nguyet:[279,590],bow:[1501,80]};

/* w: số cột trên lưới 4 cột. s: [bộ mẫu âm, câu nhạc thử [[phách, nốt MIDI, độ dài phách], ...]] */
N.PRODUCTS = [
 {id:'guitar',name:'Mộc Châu 41',kind:'Guitar thép',cat:'gay',price:8900000,w:1,note:'Gảy một dây, năm dây kia rung theo.',
  spec:[['Mặt đàn','Thông Sitka nguyên tấm'],['Lưng và hông','Gỗ cẩm lai'],['Khổ đàn','41 inch, khuyết vai'],['Đi kèm','Hộp cứng, dây dự phòng, capo']],
  riff:['guitar',[[0,45,2],[.5,52,2],[1,57,2],[1.5,60,2],[2,64,2],[2.5,60,1],[3,57,2]]]},
 {id:'violin',name:'Tràng An 4/4',kind:'Violin',cat:'keo',price:14500000,w:1,note:'Bốn dây, không phím, không chỗ nào để giấu lỗi.',
  spec:[['Mặt đàn','Vân sam phơi 8 năm'],['Lưng','Phong vân sóng'],['Cỡ','4/4'],['Đi kèm','Vĩ, nhựa thông, hộp vải']],
  riff:['violin',[[0,69,1],[1,74,1],[2,78,.5],[2.5,76,.5],[3,74,1.6]]]},
 {id:'piano',name:'Hồ Gươm 186',kind:'Đại dương cầm',cat:'phim',price:486000000,w:2,note:'Dài 186 cm. Nốt trầm cần chừng ấy chỗ để nằm.',
  spec:[['Bảng cộng hưởng','Vân sam nguyên tấm'],['Chiều dài','186 cm'],['Bàn phím','88 phím, búa nỉ'],['Vỏ','Óc chó đánh bóng'],['Đi kèm','Ghế, vận chuyển, hai lần lên dây']],
  riff:['piano',[[0,60,2],[.5,64,2],[1,67,2],[1.5,72,2],[2,76,2],[2.5,72,1],[3,67,2]]]},
 {id:'drums',name:'Đông Sơn 5',kind:'Trống jazz',cat:'go',price:21800000,w:2,note:'Năm trống, ba cymbal, và một lời xin lỗi hàng xóm.',
  spec:[['Thân trống','Gỗ phong 7 lớp'],['Bộ','Kick 22, tom 10 và 12, floor 16, snare 14'],['Cymbal','Hi-hat 14, crash 16, ride 20'],['Đi kèm','Ghế, pedal, chân cymbal']],
  riff:['drums',[[0,'kick',1],[0,'hat',1],[.5,'hat',1],[1,'snare',1],[1,'hat',1],[1.5,'kick',1],[2,'tom1',1],[2.25,'tom1',1],[2.5,'tom2',1],[2.75,'tom3',1],[3,'crash',1],[3,'kick',1]]]},
 {id:'sax',name:'Hải Vân Alto',kind:'Saxophone alto',cat:'hoi',price:32000000,w:1,note:'Làm bằng đồng, nhưng thuộc họ kèn gỗ. Nó thích thế.',
  spec:[['Giọng','Mi giáng'],['Thân','Đồng thau, loa khắc tay'],['Nút bấm','Xà cừ'],['Đi kèm','Miệng kèn, 5 dăm, dây đeo']],
  riff:['sax',[[0,64,.5],[.5,67,.5],[1,69,1],[2,72,.5],[2.5,69,.5],[3,67,1.6]]]},
 {id:'cello',name:'Sông Hồng 4/4',kind:'Cello',cat:'keo',price:26500000,w:1,note:'Ôm vào người, nghe bằng ngực trước khi nghe bằng tai.',
  spec:[['Mặt đàn','Vân sam phơi 8 năm'],['Lưng','Phong vân sóng'],['Cỡ','4/4'],['Đi kèm','Vĩ, túi, chốt chống trượt']],
  riff:['cello',[[0,43,1],[1,50,1],[2,59,1],[3,57,1.8]]]},
 {id:'classic',name:'Thu Bồn 39',kind:'Guitar cổ điển',cat:'gay',price:5200000,w:1,note:'Dây nylon, nhẹ tay với người mới bắt đầu.',
  spec:[['Mặt đàn','Tuyết tùng đỏ'],['Dây','Nylon'],['Khổ đàn','39 inch'],['Đi kèm','Bao da, ghế gác chân']],
  riff:['nylon',[[0,52,2],[.5,59,2],[1,64,2],[1.5,67,2],[2,64,2],[2.5,59,2],[3,52,2]]]},
 {id:'electric',name:'Chợ Lớn Semi',kind:'Guitar điện',cat:'gay',price:17900000,w:1,note:'Thân rỗng một nửa, nên cắm điện vẫn còn mùi gỗ.',
  spec:[['Thân','Phong ép, bán rỗng'],['Pickup','Hai humbucker'],['Màu','Đỏ anh đào'],['Đi kèm','Hộp cứng, dây tín hiệu']],
  riff:['elec',[[0,57,1],[.5,60,1],[1,62,1],[1.5,63,.5],[2,64,1],[2.5,67,1],[3,69,2]]]},
 {id:'dantranh',name:'Kinh Bắc 17',kind:'Đàn tranh',cat:'dantoc',price:6400000,w:2,note:'Mười bảy dây, một cú vuốt là đủ mở màn.',
  spec:[['Số dây','17 dây thép'],['Mặt đàn','Gỗ ngô đồng'],['Thành đàn','Cẩm lai khảm trai'],['Đi kèm','Bao, móng gảy, khóa lên dây']],
  riff:['koto',[[0,62,2],[.18,64,2],[.36,67,2],[.54,69,2],[.72,71,2],[.9,74,2],[1.5,71,1],[2,69,1],[2.5,67,1],[3,62,2]]]},
 {id:'trumpet',name:'Ba Đình Bb',kind:'Trumpet',cat:'hoi',price:9800000,w:2,note:'Ba van, hai lá phổi, nghe rõ từ đầu phố.',
  spec:[['Giọng','Si giáng'],['Thân','Đồng thau, loa dập nguyên tấm'],['Van','Ba van piston'],['Đi kèm','Miệng kèn, dầu van, hộp']],
  riff:['trumpet',[[0,67,.5],[.5,67,.5],[1,72,1],[2,76,.5],[2.5,74,.5],[3,72,1.6]]]},
 {id:'ukulele',name:'Phú Quốc 23',kind:'Ukulele',cat:'gay',price:1650000,w:1,note:'Bốn dây. Bài đầu tiên đến nhanh hơn bạn nghĩ.',
  spec:[['Gỗ','Koa'],['Cỡ','Concert 23 inch'],['Dây','Nylon'],['Đi kèm','Bao, máy lên dây']],
  riff:['nylon',[[0,67,1],[.12,60,1],[.24,64,1],[.36,69,1],[1,69,1],[1.12,64,1],[1.24,60,1],[2,67,1],[2.12,60,1],[2.24,65,1],[2.36,69,2]]]},
 {id:'nguyet',name:'Hà Đông',kind:'Đàn nguyệt',cat:'dantoc',price:3200000,w:1,note:'Hai dây thôi, mà đủ cho cả một đêm hát văn.',
  spec:[['Số dây','2 dây'],['Mặt đàn','Gỗ vông'],['Cần đàn','Gỗ trắc'],['Đi kèm','Bao, phím gảy']],
  riff:['nguyet',[[0,57,1],[.5,60,.5],[1,62,1],[1.5,64,.5],[2,67,.5],[2.25,64,.5],[2.5,62,.5],[3,57,1.5]]]},
 {id:'upright',name:'Đà Lạt 121',kind:'Piano đứng',cat:'phim',price:92000000,w:2,note:'Cao 121 cm, nép vào tường. Tiếng thì không nép.',
  spec:[['Chiều cao','121 cm'],['Bàn phím','88 phím, búa nỉ dày'],['Vỏ','Óc chó mờ'],['Đi kèm','Ghế, vận chuyển, một lần lên dây']],
  riff:['piano',[[0,55,2],[.5,59,2],[1,62,2],[1.5,67,2],[2,71,1],[2.5,69,1],[3,67,2]]]},
 {id:'cajon',name:'Cát Bà',kind:'Cajon',cat:'go',price:1950000,w:1,note:'Một cái hộp. Ngồi lên, gõ xuống, thành dàn trống.',
  spec:[['Mặt gõ','Bạch dương 3 mm'],['Dây','Lò xo chỉnh độ rung'],['Kích thước','30 × 30 × 48 cm'],['Đi kèm','Đệm ngồi, bao']],
  riff:['drums',[[0,'tom3',1],[1,'snare',1],[1.5,'tom3',1],[1.75,'tom3',1],[2.5,'tom3',1],[3,'snare',1]]]}
];
N.CATS = [['all','Tất cả'],['gay','Dây gảy'],['keo','Dây kéo'],['phim','Phím'],['hoi','Hơi'],['go','Gõ'],['dantoc','Dân tộc']];
N.byId = id => N.PRODUCTS.find(p => p.id === id);
N.gon = n => n >= 1e9 ? (n/1e9).toLocaleString('de-DE')+' tỷ' : n >= 1e6 ? (n/1e6).toLocaleString('de-DE')+' tr' : n/1e3+'k'; // giá rút gọn
N.vnd = n => n.toLocaleString('de-DE') + '₫';

/* Sáu nhạc cụ chơi được. Toạ độ tính theo tỉ lệ ảnh (0..1).
   hero: chiều cao (hoặc rộng với ảnh ngang) so với màn hình, đỉnh, góc xoay. focus: tâm phóng to, r: bán kính theo chiều rộng ảnh. */
const lerp = (a,b,t) => a+(b-a)*t;
N.PLAY = {
 guitar:{label:'Guitar',hero:{h:1.24,top:.105},focus:[.503,.613],r:.136,
  strings:[0,1,2,3,4,5].map(i=>[[.463,.482,.501,.520,.538,.5565][i],.157,[.437,.467,.495,.522,.549,.578][i],.757]),
  hint:'Kéo ngang qua dây để rải. Phím 1 đến 6 đổi hợp âm, A đến H gảy từng dây.'},
 violin:{label:'Violin',hero:{h:1.13,top:.09},focus:[.512,.6],r:.1,
  strings:[0,1,2,3].map(i=>[[.477,.500,.527,.552][i],.147,[.436,.489,.542,.590][i],.650]),
  hint:'Giữ và kéo dọc cần đàn để đổi nốt, vĩ tự kéo theo. Hoặc giữ phím A đến K.'},
 sax:{label:'Saxophone',hero:{h:.93,top:.06,dx:.06},focus:[.80,.525],r:.13,
  hint:'Giữ và kéo dọc thân kèn: trên cao, dưới trầm. Hoặc giữ phím A đến K.'},
 piano:{label:'Piano',hero:{w:.41,bottom:.985,x:.69},focus:[.52,.43],r:.06,
  hint:'Bấm hoặc vuốt trên phím đàn. Bàn phím: A đến K là phím trắng, W E T Y U là phím đen.'},
 drums:{label:'Trống',hero:{w:.42,bottom:1.0,x:.685},focus:[.476,.68],r:.158,
  zones:{crash:[.19,.092,.132,.066],ride:[.765,.088,.14,.07],hat:[.91,.27,.088,.035],tom1:[.376,.292,.098,.13],tom2:[.578,.292,.09,.13],tom3:[.21,.555,.108,.175],snare:[.755,.475,.108,.085],kick:[.476,.68,.176,.275]},
  hint:'Chạm vào từng trống. Bàn phím: A kick, S snare, D hi-hat, F G H tom, J crash, K ride.'},
 dantranh:{label:'Đàn tranh',hero:{h:1.2,top:.105,rot:-90},focus:[.5,.5],r:.05,
  strings:[.09,.135,.175,.22,.27,.315,.36,.405,.45,.495,.545,.59,.635,.67,.71,.75,.79].map((by,i)=>[.13,lerp(.105,.89,i/16),.935,lerp(.22,.845,i/16),[.205,.245,.277,.315,.352,.387,.42,.451,.486,.521,.557,.591,.624,.654,.687,.72,.752][i],by]),
  hint:'Lướt ngang dây ở cả hai bên con nhạn. Giữ dây bên trái để nhấn tiếng. Phím A đến L gảy từng dây.'}
};
N.ORDER = ['guitar','violin','sax','piano','drums','dantranh'];
N.CHORDS = {Am:[45,52,57,60,64,69].slice(0,6),F:[41,48,53,57,60,65],C:[48,52,55,60,64,67],G:[43,47,50,55,59,67],Em:[40,47,52,55,59,64],Dm:[45,50,57,62,65,69]};
N.ZITHER = [50,52,55,57,59,62,64,67,69,71,74,76,79,81,83,86,88];

/* Bốn hạng đàn, từ Tập chơi đến Nghệ nhân. Hạng 3 (Cao cấp) là tiếng mẫu thu gốc, ba hạng kia chỉnh từ đó.
   N.HANG.ten: tên hạng. .go: chất liệu theo từng âm sắc. .nghe: tiếng nghe ra sao theo họ đàn. .sp: giá và thông số của từng sản phẩm. */
N.HANG = {
  ten:['Tập chơi','Phổ thông','Cao cấp','Nghệ nhân'],
  ho:{guitar:'gay',nylon:'gay',koto:'gay',nguyet:'gay',dulcimer:'gay',harp:'gay',musicbox:'gay',pizz:'gay',elec:'dien',drive:'dien',epiano:'dien',violin:'keo',cello:'keo',strings:'keo',sax:'hoi',trumpet:'hoi',flute:'hoi',clarinet:'hoi',organ:'hoi',piano:'phim',drums:'go',linn:'go',cr78:'go',bongos:'go'},
  go:{
    guitar:['Gỗ ép 3 lớp','Mặt thông ép','Mặt thông nguyên tấm','Nguyên tấm cả thân, mài tay'], nylon:['Gỗ ép','Mặt tuyết tùng ép','Mặt tuyết tùng đỏ','Tuyết tùng nguyên tấm, chẻ tay'],
    elec:['Pickup gốm, thân gỗ ép','Pickup gốm nhúng sáp','Hai humbucker, thân phong','Pickup quấn tay'], drive:['Amp tập 10 W','Amp bán dẫn 40 W','Amp đèn 20 W','Amp đèn hàn tay'],
    violin:['Vân sam ép','Vân sam, máy tiện','Vân sam phơi 8 năm','Vân sam phơi 25 năm, đục tay'], pizz:['Vân sam ép','Vân sam, máy tiện','Vân sam phơi 8 năm','Vân sam phơi 25 năm, đục tay'], cello:['Vân sam ép','Vân sam, máy tiện','Vân sam, lưng phong','Vân sam phơi 25 năm, đục tay'], strings:['Dàn dây trường học','Dàn dây phong trào','Dàn nhạc phòng thu','Dàn nhạc giao hưởng'],
    sax:['Đồng thau mỏng','Đồng thau, phủ lacquer','Đồng thau, loa khắc tay','Đồng đỏ gõ tay'], trumpet:['Đồng thau mỏng','Đồng thau, phủ lacquer','Đồng thau, van mạ bạc','Loa gõ tay từ một tấm'], clarinet:['Thân nhựa','Thân cao su cứng','Gỗ mun','Gỗ mun phơi lâu năm'], flute:['Mạ niken','Mạ bạc','Đầu ống bạc','Bạc nguyên khối'],
    piano:['Bảng cộng hưởng gỗ ép','Bảng vân sam ghép','Bảng vân sam nguyên tấm','Vân sam vùng cao, búa chỉnh tay'], epiano:['Loa trong 6 W','Loa rời cỡ nhỏ','Amp phòng thu','Thanh gõ cơ, amp đèn'], organ:['Đàn điện tử giả ống','Đàn nhà nguyện nhỏ','Đàn nhà thờ xứ','Đàn nhà thờ lớn'], musicbox:['Hộp nhựa 18 răng','Hộp gỗ ép 30 răng','Hộp gỗ 50 răng','Hộp gỗ 72 răng, chỉnh tay'],
    drums:['Gỗ dương ép, cymbal đồng thau','Bạch dương 6 lớp, cymbal B8','Phong 7 lớp, cymbal B20','Phong nguyên khối, cymbal gõ tay'], linn:['Qua loa máy tính','Qua loa kiểm âm nhỏ','Qua dàn phòng thu','Qua bàn trộn analog'], cr78:['Qua loa máy tính','Qua loa kiểm âm nhỏ','Qua dàn phòng thu','Qua bàn trộn analog'], bongos:['Thân nhựa, mặt nhựa','Gỗ ép, mặt nhựa','Gỗ sồi, mặt da','Gỗ nguyên khối, da căng tay'],
    koto:['Mặt gỗ tạp','Mặt gỗ thông','Mặt gỗ ngô đồng','Ngô đồng già, đục tay'], nguyet:['Mặt gỗ ép','Mặt gỗ thông','Mặt gỗ vông, cần trắc','Gỗ vông già, đục tay'], dulcimer:['Khung gỗ ép','Mặt gỗ thông','Mặt gỗ ngô đồng','Ngô đồng già, búa vót tay'], harp:['Đàn tập 15 dây','Đàn 22 dây','Đàn 36 dây','Đàn hòa nhạc 47 dây']
  },
  nghe:{
    gay:['Tiếng khô và hộp, chưa hết nhịp đã tắt.','Đủ ấm để đệm hát, trầm còn mỏng.','Rõ từng dây, ngân dài, bấm đâu đúng đó.','Trầm sâu, cao trong, buông tay rồi vẫn còn nghe.'],
    dien:['Loa rè, cụt cả trầm lẫn cao.','Rõ tiếng, nhưng phẳng.','Có lực, có trầm, nốt nào ra nốt đó.','Dày, ấm, nốt nào cũng có đuôi.'],
    keo:['Gắt ở nốt cao, nghe rõ tiếng vĩ cào.','Bớt gắt, nhưng còn mỏng và hơi mũi.','Dày và đều, cao thấp đều nghe rõ.','Ấm như giọng người, lên cao không chói.'],
    hoi:['Nghẹt, nhiều hơi, vài nốt lệch cao độ.','Ra tiếng dễ, nốt trầm còn mỏng.','Dày, sáng, các nốt đều nhau.','Đậm ở trầm, mượt ở cao, đầy cả phòng.'],
    phim:['Đục và hơi phô, nốt tắt sớm.','Sáng sủa, trầm chưa đủ sâu.','Trầm chắc, cao trong, ngân hết phách.','Trầm rung tới sàn, nốt cao tan rất chậm.'],
    go:['Bụp và ù, cymbal nghe như nắp vung.','Gọn hơn, cymbal còn chói.','Kick sâu, snare đanh, cymbal tơi.','Dày và nặng, cymbal xòe ra rồi tan chậm.']
  },
  /* gia: bốn mức giá (mức 3 lấy theo data.js). ts: thông số thay ở hạng 1, 2 và 4 */
  sp:{
    guitar:{gia:[2400000,4900000,0,32000000],ts:{'Mặt đàn':['Gỗ ép 3 lớp','Thông ép','Thông Sitka nguyên tấm, phơi 12 năm'],'Lưng và hông':['Gỗ ép','Gỗ gụ ép','Cẩm lai nguyên tấm']}},
    violin:{gia:[2900000,6200000,0,68000000],ts:{'Mặt đàn':['Vân sam ép','Vân sam, máy tiện','Vân sam phơi 25 năm, đục tay'],'Lưng':['Phong ép','Phong trơn','Phong vân sóng nguyên tấm']}},
    piano:{gia:[165000000,295000000,0,1280000000],ts:{'Bảng cộng hưởng':['Gỗ ép','Vân sam ghép','Vân sam vùng cao'],'Bàn phím':['88 phím, búa nỉ ép','88 phím, búa nỉ thường','88 phím, búa nỉ chỉnh tay'],'Vỏ':['Sơn đen','Sơn đen bóng','Óc chó vân xoáy']}},
    drums:{gia:[6900000,12500000,0,76000000],ts:{'Thân trống':['Gỗ dương ép','Bạch dương 6 lớp','Phong nguyên khối'],'Cymbal':['Đồng thau dập máy','Hợp kim B8','Hợp kim B20, gõ tay']}},
    sax:{gia:[8500000,17000000,0,118000000],ts:{'Thân':['Đồng thau mỏng','Đồng thau, phủ lacquer','Đồng đỏ gõ tay'],'Nút bấm':['Nhựa','Nhựa giả xà cừ','Xà cừ']}},
    cello:{gia:[7900000,14500000,0,135000000],ts:{'Mặt đàn':['Vân sam ép','Vân sam, máy tiện','Vân sam phơi 25 năm, đục tay'],'Lưng':['Phong ép','Phong trơn','Phong vân sóng nguyên tấm']}},
    classic:{gia:[1900000,3200000,0,24000000],ts:{'Mặt đàn':['Gỗ ép','Tuyết tùng ép','Tuyết tùng nguyên tấm, chẻ tay']}},
    electric:{gia:[4200000,8900000,0,62000000],ts:{'Thân':['Gỗ dương ép, bán rỗng','Gỗ dương, bán rỗng','Phong nguyên tấm, bán rỗng'],'Pickup':['Hai humbucker nam châm gốm','Hai humbucker gốm, nhúng sáp','Hai humbucker quấn tay']}},
    dantranh:{gia:[1900000,3600000,0,28000000],ts:{'Mặt đàn':['Gỗ tạp','Gỗ thông','Ngô đồng già, đục tay'],'Thành đàn':['Gỗ ép, sơn màu','Gỗ gụ','Cẩm lai khảm trai, làm tay']}},
    trumpet:{gia:[2900000,5600000,0,58000000],ts:{'Thân':['Đồng thau mỏng','Đồng thau, phủ lacquer','Đồng thau, loa gõ tay'],'Van':['Ba van mạ niken','Ba van mạ niken','Ba van mài tay']}},
    ukulele:{gia:[450000,890000,0,9800000],ts:{'Gỗ':['Gỗ ép','Gỗ gụ ép','Koa nguyên tấm']}},
    nguyet:{gia:[1100000,1900000,0,15000000],ts:{'Mặt đàn':['Gỗ ép','Gỗ thông','Gỗ vông già, đục tay'],'Cần đàn':['Gỗ tạp','Gỗ gụ','Gỗ trắc nguyên khối']}},
    upright:{gia:[38000000,62000000,0,245000000],ts:{'Bàn phím':['88 phím, búa nỉ ép','88 phím, búa nỉ thường','88 phím, búa nỉ chỉnh tay']}},
    cajon:{gia:[650000,1100000,0,7500000],ts:{'Mặt gõ':['Gỗ ép 4 mm','Bạch dương ép 3 mm','Bạch dương chọn vân, mài tay']}}
  },
  gia(id, g) { return this.sp[id].gia[g-1] || N.byId(id).price; },
  spec(id, g) { const p = N.byId(id), ts = this.sp[id].ts, i = [0,1,,2][g-1]; if (g === 3) return p.spec; const co = p.spec.map(([a,b]) => [a, ts[a] ? ts[a][i] : b]); for (const a in ts) if (!p.spec.some(x => x[0] === a)) co.unshift([a, ts[a][i]]); return co; }
};

N.maGio = (id, v, h) => h !== 3 ? `${id}|${N.MORE[id].opt[1][v][0]}|${h}` : v ? `${id}|${N.MORE[id].opt[1][v][0]}` : id; // mã trong giỏ

/* Tiếng của từng hạng. eq: [loại, tần số, dB, Q]. tat: giây để dây tắt, lech: lệch cao độ (cent), on: tạp âm, meo: rè, vang: cộng hưởng của thùng đàn, bu: bù độ to. */
N.HANG.am = {
  gay:{1:{eq:[['highpass',190,0,.8],['peaking',470,8,1.5],['peaking',1700,5,1.8],['lowpass',3200,0,.7]],tat:.3,lech:15,on:.12,meo:.2},2:{eq:[['highpass',120,0,.7],['peaking',420,4,1.2],['lowpass',6200,0,.6]],tat:1.15,lech:6,on:.06},4:{eq:[['lowshelf',190,4.5],['peaking',430,-2.5,1],['highshelf',4600,5]],nuoi:1.6,vang:0.15}},
  dien:{1:{eq:[['highpass',320,0,.9],['peaking',900,8,1.4],['lowpass',2600,0,.8]],tat:.6,lech:10,on:.04,meo:.7},2:{eq:[['highpass',150,0,.7],['peaking',1100,3,1],['lowpass',5200,0,.6]],tat:1.7,lech:4},4:{eq:[['lowshelf',170,4.5],['peaking',700,-2,1],['highshelf',3800,3.5]],nuoi:1.5,vang:0.125}},
  keo:{1:{eq:[['highpass',300,0,.8],['peaking',1250,8,1.4],['peaking',3100,8,1.6],['lowpass',6800,0,.6]],lech:14,on:.12,suot:.05,meo:.3},2:{eq:[['highpass',200,0,.7],['peaking',1150,4,1.2],['peaking',3000,2,1.2]],lech:6,on:.05,suot:.015},4:{eq:[['lowshelf',420,4.5],['peaking',2700,-4.5,1],['highshelf',8000,3]],vang:0.15}},
  hoi:{1:{eq:[['highpass',260,0,.8],['peaking',850,8,1.5],['lowpass',2700,0,.7]],lech:16,on:.12,suot:.085},2:{eq:[['highpass',190,0,.7],['peaking',1000,3.5,1.1],['lowpass',6000,0,.6]],lech:6,on:.05,suot:.025},4:{eq:[['lowshelf',330,5],['peaking',1900,-2.5,1],['highshelf',6500,4]],vang:0.2}},
  phim:{1:{eq:[['highpass',150,0,.8],['peaking',520,7,1.3],['lowpass',2500,0,.7]],tat:.6,lech:5,phach:17,on:.1},2:{eq:[['highpass',95,0,.7],['lowshelf',220,-4],['peaking',900,3,1],['lowpass',6500,0,.6]],tat:2,lech:2,phach:5},4:{eq:[['lowshelf',170,5],['peaking',480,-2,1],['highshelf',4200,4.5]],nuoi:1.5,vang:0.15}},
  go:{1:{eq:[['highpass',110,0,.8],['peaking',430,9,1.4],['peaking',2700,5,2],['lowpass',6500,0,.7]],tat:.12,cym:.3,cao:1.14,meo:.3},2:{eq:[['highpass',65,0,.7],['peaking',380,4,1.1],['peaking',5200,4,1]],tat:.32,cym:.8,cao:1.05},4:{eq:[['lowshelf',95,5],['peaking',380,-3.5,1],['highshelf',7500,4.5]],cao:.96,vang:0.15}}
};
N.HANG.tam = {cello:.5,strings:.9,flute:1.7,trumpet:1.15,clarinet:.85,organ:.7,musicbox:2.1,harp:1.1,koto:1.15,dulcimer:1.2,nguyet:1.1,pizz:1.3,bongos:1.4}; // tầm tần số của đàn so với đàn chính trong họ
N.HANG.bu = {"bongos":[0.6,0.8,1,1.26],"cello":[0.38,0.68,1,0.87],"clarinet":[0.61,0.75,1,1.27],"cr78":[0.78,0.81,1,1.17],"drive":[0.91,1.05,1,0.88],"drums":[0.58,0.81,1,1.15],"dulcimer":[0.6,0.93,1,1.06],"elec":[0.64,0.93,1,1.11],"epiano":[0.99,1.03,1,0.87],"flute":[0.47,0.73,1,1.0],"guitar":[0.66,0.85,1,0.97],"harp":[0.52,0.67,1,0.99],"koto":[0.6,0.94,1,1.11],"linn":[0.74,0.81,1,1.14],"musicbox":[0.48,0.81,1,1.38],"nguyet":[0.65,0.94,1,1.25],"nylon":[0.64,0.88,1,0.83],"organ":[0.56,0.75,1,1.18],"piano":[0.59,0.78,1,0.99],"pizz":[0.41,0.7,1,1.4],"sax":[0.51,0.73,1,0.93],"strings":[0.35,0.73,1,1.29],"trumpet":[0.43,0.69,1,1.25],"violin":[0.46,0.77,1,1.04]}; // đo bằng máy cho bốn hạng to gần bằng nhau

/* Bộ âm thanh: mẫu thu thật + tiếng vang mô phỏng theo từng căn phòng. */
N.Snd = (() => {
  const NN = {C:0,Cs:1,D:2,Ds:3,E:4,F:5,Fs:6,G:7,Gs:8,A:9,As:10,B:11};
  const midi = n => NN[n.slice(0,-1)] + 12*(+n.slice(-1)+1);
  const BANK = {
    guitar:'E2 A2 D3 G3 B3 E4 A4 D5', violin:'G3 C4 E4 A4 C5 E5 A5 C6', sax:'Cs3 E3 G3 As3 Cs4 E4 G4 As4 Cs5 E5 G5',
    piano:'C2 F2 As2 Ds3 Gs3 C4 F4 As4 Ds5 Gs5 C6', cello:'C2 F2 As2 D3 G3 C4 F4', koto:'D3 G3 C4 E4 A4 D5 G5',
    nylon:'E2 A2 D3 G3 B3 E4 A4 D5', elec:'E2 A2 D3 G3 B3 E4 A4 D5', drive:'E2 A2 D3 G3 B3 E4 A4 D5', pizz:'G3 C4 E4 A4 D5 G5 C6', strings:'G3 C4 E4 A4 D5 G5 C6', trumpet:'D3 G3 C4 E4 G4 C5 E5 G5', flute:'C4 E4 A4 D5 G5 C6', clarinet:'D3 G3 C4 E4 A4 D5 G5',
    epiano:'C2 F2 C3 F3 C4 F4 C5 F5 C6', organ:'C2 F2 C3 F3 C4 F4 C5 F5 C6', musicbox:'C4 F4 C5 F5 C6 F6', dulcimer:'D3 G3 C4 E4 A4 D5 G5', harp:'D3 G3 C4 E4 A4 D5 G5', nguyet:'D3 G3 C4 E4 A4 D5 G5',
    drums:'kick snare hat tom1 tom2 tom3 crash ride', linn:'kick snare hat tom1 tom2 tom3', cr78:'kick snare hat tom1 tom2 tom3', bongos:'kick snare hat tom1 tom2 tom3'
  };
  const VOL = {guitar:.85,violin:.5,sax:.5,piano:.8,cello:.6,koto:.75,nylon:.8,elec:.6,trumpet:.5,nguyet:.75,drums:.8,drive:.36,pizz:.9,strings:.5,flute:.55,clarinet:.5,epiano:.7,organ:.36,musicbox:.75,dulcimer:.75,harp:.8,linn:.7,cr78:.75,bongos:.85};
  const REL = {violin:.16,sax:.1,cello:.2,trumpet:.1,piano:.35,strings:.3,flute:.12,clarinet:.1,organ:.16,epiano:.25,musicbox:.6,harp:.5,dulcimer:.3};
  const KIT = new Set(['drums','linn','cr78','bongos']), HOLD = {violin:4.5,sax:3.6,cello:2.7,strings:2.8,trumpet:2.8,flute:2.8,clarinet:2.8,organ:2.8}; // giây một mẫu giữ được
  const ROOMS = {home:[.5,.16,.35],studio:[.22,.07,.2],hall:[2.4,.34,.5],church:[5.2,.55,.65]};
  let ctx, master, dry, wet, conv, ana, muted = false, room = 'home', energy = 0;
  const wave = new Float32Array(1024), bufs = {}, irs = {};
  const dec = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(1, 1, 44100);

  const load = b => bufs[b] || (bufs[b] = Promise.all(BANK[b].split(' ').map(async n => {
    const r = await fetch(`${N.BASE}snd/${b}/${n}.mp3`); if (!r.ok) throw new Error(n);
    return {m: KIT.has(b) ? n : midi(n), buf: await dec.decodeAudioData(await r.arrayBuffer())};
  })).then(a => (bufs[b].ready = a)).catch(() => { delete bufs[b]; return []; }));

  function ir(name) {
    if (irs[name]) return irs[name];
    const [len,,dark] = ROOMS[name], sr = ctx.sampleRate, n = Math.floor(sr*len), b = ctx.createBuffer(2, n, sr);
    for (let c = 0; c < 2; c++) {
      const d = b.getChannelData(c); let y = 0;
      for (let i = 0; i < n; i++) {
        const t = i/n, a = 1 - Math.min(.94, dark + t*.4);            // âm cao tắt trước âm trầm
        y += a*((Math.random()*2-1) - y); d[i] = y*Math.pow(1-t, 2.6)*Math.exp(-3*t);
      }
      for (const [ms,g] of [[7,.5],[13,.4],[21,.32],[34,.22]]) { const i = Math.floor(sr*ms*(1+c*.13)*(len>1?1.8:.7)/1000); if (i < n) d[i] += g; }
    }
    return irs[name] = b;
  }
  function setRoom(r) {
    room = r; if (!ctx) return;
    const t = ctx.currentTime; wet.gain.cancelScheduledValues(t); wet.gain.setTargetAtTime(0, t, .03);
    setTimeout(() => { conv.buffer = ir(r); wet.gain.setTargetAtTime(ROOMS[r][1]*2.2, ctx.currentTime, .06); dry.gain.setTargetAtTime(1 - ROOMS[r][1]*.55, ctx.currentTime, .06); }, 110);
  }
  function unlock() {
    if (ctx) { if (ctx.state !== 'running') ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    ctx = new AC({latencyHint:'interactive'});
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4; comp.release.value = .2;
    master = ctx.createGain(); master.gain.value = muted ? 0 : .9; dry = ctx.createGain(); wet = ctx.createGain(); conv = ctx.createConvolver(); ana = ctx.createAnalyser(); ana.fftSize = 1024;
    dry.connect(master); conv.connect(wet).connect(master); master.connect(comp).connect(ana).connect(ctx.destination);
    wet.gain.value = 0; setRoom(room); ctx.resume(); document.dispatchEvent(new Event('snd'));
  }
  /* Đường tiếng của từng hạng đàn: lọc, rè, cộng hưởng thùng đàn (số liệu ở js/hang.js). Hạng 3 đi thẳng. */
  const buses = {}, bodies = {}; let hiss;
  function body(ho) { // thùng đàn cộng hưởng: đàn dây và piano ngân theo dây buông, còn lại là tiếng gỗ, tiếng ống
    if (bodies[ho]) return bodies[ho]; const day = ho === 'gay' || ho === 'phim' || ho === 'keo' || ho === 'dien', sr = ctx.sampleRate, n = Math.floor(sr*(day ? 2.2 : .5)), b = ctx.createBuffer(2, n, sr);
    for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let y = 0; for (let i = 0; i < n; i++) { y += .35*((Math.random()*2-1)-y); d[i] = y*Math.exp(-i/sr*(day ? 16 : 9))*.8; }
      if (day) for (let m = 36; m < 101; m++) { const w = 2*Math.PI*440*Math.pow(2, (m-69+(Math.random()-.5)*.06)/12)/sr, r = Math.exp(-(1.2+(m-36)*.05)/sr), k = 2*r*Math.cos(w), r2 = r*r, p = Math.random()*6.28; let y1 = Math.sin(p-w)*.03, y2 = Math.sin(p-2*w)*.03; for (let i = 0; i < n; i++) { const y0 = k*y1-r2*y2; y2 = y1; y1 = y0; d[i] += y0; } } }
    return bodies[ho] = b;
  }
  function bus(bank, h) {
    const key = bank+h; if (buses[key]) return buses[key]; const H = N.HANG, ho = H.ho[bank], q = H.am[ho][h], k = H.tam[bank] || 1, a = ctx.createGain(), z = ctx.createGain(); let e = a;
    if (q.meo) { const s = ctx.createWaveShaper(), c = new Float32Array(1025), n = 1+q.meo*7, o = Math.tanh(q.meo*.25); for (let i = 0; i < 1025; i++) c[i] = (Math.tanh((i/512-1)*n+q.meo*.25)-o)/n*1.3; s.curve = c; e = e.connect(s); }
    for (const [type,f,db,Q] of q.eq) { const x = ctx.createBiquadFilter(); x.type = type; x.frequency.value = Math.min(16000, f*k); x.gain.value = db || 0; if (Q) x.Q.value = Q; e = e.connect(x); }
    e.connect(z); if (q.vang) { const c = ctx.createConvolver(), w = ctx.createGain(); c.buffer = body(ho); w.gain.value = q.vang; e.connect(c).connect(w).connect(z); }
    z.gain.value = (H.bu[bank] || [])[h-1] || 1; z.connect(dry); z.connect(conv); return buses[key] = {in:a, q, k};
  }
  const lechOf = n => ((n*37+11)%13-6)/6; // mỗi nốt lệch một chút, lần nào bấm cũng lệch y như vậy

  /* Một tiếng. hang: 1 đến 4, bỏ trống là tiếng gốc. Trả về {stop(t), bend(cent)}. */
  function play(bank, note, {v = .8, at = 0, dur, out, hang} = {}) {
    energy = Math.min(1, Math.max(energy, v)); const arr = bufs[bank] && bufs[bank].ready;
    if (!arr) { load(bank); return null; }
    if (!ctx || ctx.state !== 'running') return null;
    const kit = KIT.has(bank); let s = arr[0];
    if (kit) { s = arr.find(x => x.m === note); if (!s) return bank === 'drums' ? null : play('drums', note, {v, at, out, hang}); } else for (const x of arr) if (Math.abs(x.m-note) < Math.abs(s.m-note)) s = x;
    const src = ctx.createBufferSource(), g = ctx.createGain(), t = Math.max(ctx.currentTime, at || 0), rel = REL[bank] || .09;
    src.buffer = s.buf; if (!kit) src.playbackRate.value = Math.pow(2, (note-s.m)/12);
    const hold = bank in HOLD, B = hang && hang !== 3 ? bus(bank, hang) : null, q = B && B.q, off = q && !kit ? (q.lech || 0)*lechOf(note) : 0, more = []; let from = src;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(VOL[bank]*v, t + (hold ? .045 : .003));
    if (B) {
      if (off) src.detune && (src.detune.value = off); if (kit && q.cao) src.playbackRate.value = note === 'crash' || note === 'ride' || note === 'hat' ? 2-q.cao : q.cao;
      const tat = kit && (note === 'crash' || note === 'ride') ? q.cym : hold ? 0 : q.tat;
      if (tat || (q.nuoi && !hold)) { const k = ctx.createGain(); k.gain.setValueAtTime(1, t); tat ? k.gain.setTargetAtTime(0, t+.02, tat*(kit ? 1 : Math.pow(2, (60-note)/36))) : k.gain.setTargetAtTime(q.nuoi, t+.15, 1.4); src.connect(k); from = k; }
      if (q.phach) { const s2 = ctx.createBufferSource(), k = ctx.createGain(); s2.buffer = s.buf; s2.playbackRate.value = src.playbackRate.value*Math.pow(2, (off+q.phach)/1200); k.gain.value = .75; s2.connect(k).connect(from === src ? g : from); s2.start(t); more.push(s2); } // hai dây cùng nốt không còn khớp nhau
      if (q.on && !kit) { // tiếng móng, tiếng vĩ, tiếng hơi
        if (!hiss) { hiss = ctx.createBuffer(1, ctx.sampleRate*2, ctx.sampleRate); const d = hiss.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random()*2-1; }
        const s3 = ctx.createBufferSource(), f = ctx.createBiquadFilter(), k = ctx.createGain(); s3.buffer = hiss; s3.loop = true; f.type = 'bandpass'; f.frequency.value = (q.suot ? 2300 : 1500)*B.k; f.Q.value = .8; k.gain.setValueAtTime(0, t); k.gain.linearRampToValueAtTime(q.on, t+.004); k.gain.setTargetAtTime(hold ? q.suot || 0 : 0, t+.006, hold ? .07 : .014); s3.connect(f).connect(k).connect(g); s3.start(t, Math.random()*1.5); more.push(s3); if (!hold) s3.stop(t+.25);
      }
    }
    from.connect(g); if (out) g.connect(out); else if (B) g.connect(B.in); else { g.connect(dry); g.connect(conv); }
    src.start(t); src.onended = () => { for (const x of more) try { x.stop(); } catch {} };
    const o = {base:note, stop(at2) { const q = Math.max(ctx.currentTime, at2 || 0); g.gain.cancelAndHoldAtTime ? g.gain.cancelAndHoldAtTime(q) : g.gain.cancelScheduledValues(q); g.gain.setTargetAtTime(0, q, rel/3); src.stop(q + rel*2 + .1); },
      bend(c) { src.detune ? src.detune.setTargetAtTime(c+off, ctx.currentTime, .035) : 0; }};
    if (dur) { g.gain.setValueAtTime(VOL[bank]*v, t + Math.max(.05, dur)); g.gain.setTargetAtTime(0, t + Math.max(.05, dur), rel/2.5); src.stop(t + dur + rel*3 + .1); }
    return o;
  }
  function riff([bank, notes], bpm = 104, hang) {
    load(bank).then(() => { const b = 60/bpm; for (const [t,n,d] of notes) { play(bank, n, {v:.8, at: ctx ? ctx.currentTime + .04 + t*b : 0, dur: KIT.has(bank) ? 0 : d*b, hang}); } });
    return notes.reduce((m,[t,,d]) => Math.max(m, t+d), 0)*60/bpm;
  }
  function tick(dt) {
    energy *= Math.exp(-dt*1.9);
    if (ana && ctx.state === 'running' && !muted) ana.getFloatTimeDomainData(wave);
    let r = 0; for (let i = 0; i < 1024; i += 8) r += wave[i]*wave[i]; S.rms = Math.sqrt(r/128); S.level = Math.min(1, Math.max(energy*.8, S.rms*3.2));
    if (S.level < .003) S.level = 0;
  }
  const S = {
    load, unlock, play, holds: b => HOLD[b] || 0, isKit: b => KIT.has(b), riff, setRoom, tick, wave, level:0, rms:0,
    poke(v) { energy = Math.max(energy, v); },
    get live() { return !!ctx && ctx.state === 'running'; }, get now() { return ctx ? ctx.currentTime : 0; }, get ctx() { return ctx; }, get dry() { return dry; }, get conv() { return conv; },
    get muted() { return muted; }, set muted(m) { muted = m; if (ctx) master.gain.setTargetAtTime(m ? 0 : .9, ctx.currentTime, .03); if (m) wave.fill(0); document.dispatchEvent(new Event('snd')); }
  };
  for (const e of ['pointerdown','touchend','keydown']) addEventListener(e, unlock, {capture:true, passive:true});
  return S;
})();

/* Một nhạc cụ trên màn hình: ảnh đen trắng, lớp màu hiện ra khi có tiếng, dây rung, vùng chạm. */
N.reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const NOTE_VI = ['Đô','Đô','Rê','Rê','Mi','Fa','Fa','Sol','Sol','La','La','Si'], SHARP = [0,1,0,1,0,0,1,0,1,0,1,0];
N.noteName = m => typeof m === 'number' ? NOTE_VI[m%12] + (SHARP[m%12] ? ' thăng' : '') : ({kick:'Bùm',snare:'Chát',hat:'Xịt',tom1:'Tùng',tom2:'Tung',tom3:'Đùng',crash:'Xoảng',ride:'Keng'})[m];
const SCALE = [0,2,4,5,7,9,11,12];

N.Inst = class {
  constructor(id, onNote) {
    this.id = id; this.c = N.PLAY[id]; this.on = onNote || (() => {}); this.e = 0; this.sinceHit = 9; this.at = [.5,.5]; this.voices = {}; this.chord = 'Am'; this.shake = 0; this.held = null;
    const el = this.el = document.createElement('div'); el.className = 'inst inst-' + id;
    const a = N.anh('kho-'+id, id), v = id === 'violin' && N.anh('kho-bow', 'bow'), VUA = '" style="object-fit:contain', XAM = VUA+';filter:grayscale(1)'; // ảnh thay trong WiPix
    el.innerHTML = `<img class="g" src="${a ? a+XAM : `${N.BASE}img/${id}-g.webp`}" alt="${N.byId(id).kind}" draggable="false"><img class="c" src="${a ? a+VUA : `${N.BASE}img/${id}.webp`}" alt="" aria-hidden="true" draggable="false">`;
    this.col = el.lastChild;
    if (this.c.strings) { this.cv = document.createElement('canvas'); el.append(this.cv); this.amp = this.c.strings.map(() => 0); this.vel = this.c.strings.map(() => 0); }
    if (id === 'dantranh') { this.left = this.c.strings.map(() => false); this.rung = this.c.strings.map(() => 0); } /* dây nào vừa được chạm ở bên trái con nhạn, và còn rung bao lâu */
    if (id === 'violin') { this.bow = document.createElement('div'); this.bow.className = 'bow'; this.bow.innerHTML = `<img class="g" src="${v ? v+XAM : `${N.BASE}img/bow-g.webp`}" alt=""><img class="c" src="${v ? v+VUA : `${N.BASE}img/bow.webp`}" alt="">`; el.append(this.bow); this.bx = 0; this.bdir = 1; }
    if (this.c.zones) { this.z = {}; for (const [k,[x,y,rx,ry]] of Object.entries(this.c.zones)) { const i = document.createElement('img'); i.src = a || `${N.BASE}img/${id}.webp`; i.style.objectFit = "contain"; i.alt = ''; i.className = 'zone'; i.draggable = false; i.style.clipPath = `ellipse(${rx*100}% ${ry*100}% at ${x*100}% ${y*100}%)`; i.style.transformOrigin = `${x*100}% ${y*100}%`; el.append(i); this.z[k] = i; } }
    this.bank = id === 'dantranh' ? 'koto' : id; this.hang = 3;
  }
  /* cx, cy: tâm trên khung cha; L: chiều cao ảnh (px); rot: độ */
  place(cx, cy, L, rot = 0) {
    const [w,h] = N.SIZE[this.id], W = L*w/h; this.w = W; this.h = L; this.rot = rot*Math.PI/180; this.cx = cx; this.cy = cy;
    this.el.style.cssText += `;width:${W}px;height:${L}px;left:${cx-W/2}px;top:${cy-L/2}px`;
    this.base = rot ? `rotate(${rot}deg)` : ''; this.el.style.transform = this.base;
    if (this.cv) { const d = Math.min(1.5, devicePixelRatio || 1); this.cv.width = W*d; this.cv.height = L*d; this.d = d; }
  }
  local(x, y) { // toạ độ khung cha -> tỉ lệ ảnh
    const dx = x-this.cx, dy = y-this.cy, c = Math.cos(-this.rot), s = Math.sin(-this.rot);
    return [(dx*c-dy*s)/this.w+.5, (dx*s+dy*c)/this.h+.5];
  }
  inside([x,y], m = 0) { return x > -m && x < 1+m && y > -m && y < 1+m; }
  /* Phản hồi hình ảnh của một nốt */
  fx(k, v = .8, at) {
    if (this.e < .15) { this.sinceHit = 0; if (at) this.at = at; }
    this.e = Math.max(this.e, Math.min(1, v+.15)); this.shake = Math.max(this.shake, v);
    if (this.amp && typeof k === 'number' && k < this.amp.length) this.amp[k] = Math.max(this.amp[k], v);
    if (this.z && this.z[k] && !N.reduced) {
      const cym = k === 'crash' || k === 'ride' || k === 'hat', im = this.z[k];
      im.getAnimations().forEach(a => a.cancel());
      im.animate(cym ? [{opacity:1,transform:'rotate(0) scale(1.02)'},{opacity:1,transform:'rotate(5deg) scale(1.03)',offset:.08},{opacity:1,transform:'rotate(-4deg) scale(1.03)',offset:.2},{opacity:.9,transform:'rotate(2.5deg) scale(1.02)',offset:.38},{opacity:.6,transform:'rotate(-1.4deg) scale(1.01)',offset:.6},{opacity:0,transform:'none'}]
        : [{opacity:1,transform:'scale(1)'},{opacity:1,transform:'scale(1.055)',offset:.06},{opacity:1,transform:'scale(.99)',offset:.18},{opacity:.9,transform:'scale(1.012)',offset:.32},{opacity:0,transform:'none'}], {duration: cym ? 1500 : 800, easing:'ease-out'});
    }
  }
  /* Phát nốt theo "phím" k của nhạc cụ, kèm hình */
  hit(k, v = .8, at, rec = true) {
    let m = k; if (this.id === 'guitar') m = N.CHORDS[this.chord][k]; else if (this.id === 'dantranh') m = N.ZITHER[k];
    if (m == null) return;
    if (this.voices[k]) this.voices[k].stop();
    this.voices[k] = N.Snd.play(this.bank, m, {v, hang:this.hang}); if (this.id === 'drums' || this.id === 'piano') delete this.voices[k];
    if (this.left) { const L = this.left[k] = !!at && at[0] < this.c.strings[k][4]; this.rung[k] = L ? 1 : 0; }
    const n = performance.now(), ch = this.id === 'guitar' && n-(this.lh || 0) < 75 ? this.chord : null; this.lh = n;
    this.fx(k, v, at); if (rec) this.on({id:this.id, bank:this.bank, hang:this.hang, m, k, v, chord:ch}); return m;
  }
  strum(name, dir = 1) { if (name) this.chord = name; const n = 6; for (let i = 0; i < n; i++) setTimeout(() => this.hit(dir > 0 ? i : n-1-i, .62+Math.random()*.15, [.5,.62]), i*26); }
  /* Nốt giữ (violin, sax) */
  sustain(m, at, s = 1) {
    if (this.held && this.held.m === m) return;
    const old = this.held;
    if (old && old.v && N.Snd.holds(this.bank) && Math.abs(old.v.base-m) <= 2 && performance.now()-old.t < 1800 && this.id === 'violin') { old.v.bend((m-old.v.base)*100); this.logOff(); this.held = {...old, m, s, t0:N.Snd.now}; }
    else { if (old && old.v) old.v.stop(); this.logOff(); this.held = {m, s, v:N.Snd.play(this.bank, m, {v:.85, hang:this.hang}), t:performance.now(), t0:N.Snd.now}; }
    if (this.e < .15) { this.sinceHit = 0; if (at) this.at = at; }
    this.on({id:this.id, bank:this.bank, hang:this.hang, m, k:m, v:.85, hold:true});
  }
  /* Hình của một nốt do bài nhạc tự đàn: không phát tiếng */
  show(m, sec, v) {
    if (this.id === 'violin' || this.id === 'sax') { if (this.drag || (this.held && !this.held.ghost)) return; const h = this.held = {m, s: m > 75 ? 3 : m > 68 ? 2 : m > 61 ? 1 : 0, ghost:true, t:performance.now()}; if (this.e < .15) { this.sinceHit = 0; this.at = [.5,.45]; } setTimeout(() => { if (this.held === h) this.held = null; }, Math.max(60, sec*1000-25)); return; }
    let k = m; if (this.id === 'guitar') { k = 0; [40,45,50,55,59,64].forEach((o,i) => { if (o <= m) k = i; }); } else if (this.id === 'dantranh') { k = 0; N.ZITHER.forEach((z,i) => { if (Math.abs(z-m) < Math.abs(N.ZITHER[k]-m)) k = i; }); this.left[k] = false; }
    this.fx(k, v, [.5,.55]);
  }
  logOff() { if (this.held && !this.held.ghost) this.on({id:this.id, m:this.held.m, off:true, t0:this.held.t0}); }
  release() { if (!this.held) return; this.logOff(); if (this.held.v) this.held.v.stop(); this.held = null; }

  pitchAt([x,y]) {
    if (this.id === 'violin') {
      const S = this.c.strings, f = Math.max(0, Math.min(1, (y-.15)/.5)); let s = 0, b = 9;
      S.forEach(([x0,,x1],i) => { const d = Math.abs(x-(x0+(x1-x0)*f)); if (d < b) { b = d; s = i; } });
      const st = [0,2,4,5,7,9,11,12][Math.max(0, Math.min(7, Math.floor((y-.13)/.42*8)))]; let m = [55,62,69,76][s] + st;
      while (![2,4,6,7,9,11,1].includes(m%12)) m--; return [Math.min(88, m), s];
    }
    const i = Math.max(0, Math.min(14, Math.round((.93-y)/.8*14))); return [50 + SCALE[i%7] + 12*Math.floor(i/7), 0];
  }
  down(p) {
    this.last = p;
    if (this.id === 'violin' || this.id === 'sax') { if (this.inside(p, .1)) { const [m,s] = this.pitchAt(p); this.sustain(m, p, s); this.drag = true; return true; } return false; }
    if (this.z) { const k = this.zone(p); if (k) this.hit(k, .9, p); this.zk = k; return !!k; }
    if (this.id === 'piano') { if (this.inside(p)) { const m = 48 + [0,4,7,12,16,19,24][Math.floor(p[0]*6.99)]; this.hit(m, .8, p); return true; } return false; }
    if (this.c.strings && this.inside(p, .02)) { let b = 1, k = -1; this.c.strings.forEach((s,i) => { const d = this.dist(s, p); if (d < b) { b = d; k = i; } }); if (b < .03) { this.hit(k, .8, p); if (this.left && this.left[k]) this.press = {k, t:0}; } this.drag = true; return true; }
    return false;
  }
  move(p, pressed) {
    const l = this.last; this.last = p; if (!l) return;
    if (this.id === 'violin' || this.id === 'sax') { if (this.held && this.drag) { const [m,s] = this.pitchAt(p); this.sustain(m, p, s); } return; }
    if (this.z) { const k = this.zone(p); if (k && k !== this.zk) this.hit(k, pressed ? .85 : .5, p); this.zk = k; return; }
    if (this.c.strings) { const sp = Math.min(1, .45 + Math.hypot((p[0]-l[0])*this.w, (p[1]-l[1])*this.h)/90); const got = []; this.c.strings.forEach((s,i) => { const a = this.side(s, l), b = this.side(s, p); if (a != null && b != null && a*b < 0) got.push(i); }); if (this.side(this.c.strings[0], p) < this.side(this.c.strings[0], l)) got.reverse(); if (got.length) this.lift(); got.forEach((k,j) => j ? setTimeout(() => this.hit(k, sp, p), j*14) : this.hit(k, sp, p)); return got.length; }
  }
  lift() { if (this.press) { this.rung[this.press.k] = .5; this.press = null; } }
  up() { this.drag = false; this.lift(); if (this.held) this.release(); }
  leave() { this.lift(); this.last = null; this.zk = null; }
  horiz(s) { return Math.abs(s[2]-s[0]) > Math.abs(s[3]-s[1]); }
  lineAt(s, q) { // đàn tranh: dây gãy khúc qua con nhạn
    if (s.length > 4) return q < s[4] ? s[1]+(s[5]-s[1])*(q-s[0])/(s[4]-s[0]) : s[5]+(s[3]-s[5])*(q-s[4])/(s[2]-s[4]);
    return s[0]+(s[2]-s[0])*(q-s[1])/(s[3]-s[1]);
  }
  side(s, [x,y]) { if (this.horiz(s)) return x > s[0] && x < s[2] ? y-this.lineAt(s, x) : null; return y > s[1]-.02 && y < s[3]+.02 ? x-this.lineAt(s, y) : null; }
  dist(s, p) { const d = this.side(s, p); return d == null ? 9 : Math.abs(d); }
  zone([x,y]) { for (const [k,[cx,cy,rx,ry]] of Object.entries(this.c.zones)) if (((x-cx)/rx)**2 + ((y-cy)/ry)**2 < 1.15) return k; return null; }

  tick(dt, t) {
    this.sinceHit += dt; if (this.held) { this.e += (1-this.e)*Math.min(1, dt*8); const cap = N.Snd.holds(this.bank); if (!this.held.ghost && cap && performance.now()-this.held.t > cap*1000-250) { const h = this.held; const v = N.Snd.play(this.bank, h.m, {v:.85, hang:this.hang}); if (h.v) h.v.stop(); h.v = v; h.t = performance.now(); this.bdir *= -1; } }
    else this.e *= Math.exp(-dt*(this.id === 'piano' ? .9 : 1.15));
    if (this.e < .004) this.e = 0; this.shake *= Math.exp(-dt*7);
    const st = this.col.style;
    if (this.e !== this.pe) { st.opacity = this.z ? 0 : Math.min(1, this.e*1.5); const r = Math.min(1, this.sinceHit/.9); st.clipPath = r < 1 ? `circle(${(1-(1-r)**3)*170}% at ${this.at[0]*100}% ${this.at[1]*100}%)` : 'none'; this.pe = this.e; }
    if (!N.reduced && (this.shake > .01 || this.sh)) { const a = this.shake*1.6; this.el.style.transform = `translate(${Math.sin(t*91)*a}px,${Math.cos(t*77)*a}px) ${this.base}`; this.sh = this.shake > .01; }
    if (this.bow) {
      const h = this.held, S = h ? h.s : 1; if (h) { this.bx += this.bdir*dt*.62; if (Math.abs(this.bx) > .42) { this.bdir *= -1; this.bx = Math.sign(this.bx)*.42; } }
      this.bs = (this.bs ?? 0) + ((h ? 1 : 0)-(this.bs ?? 0))*Math.min(1, dt*9); this.ba = (this.ba ?? 0) + ((S-1.5)*7-(this.ba ?? 0))*Math.min(1, dt*8);
      this.bow.style.transform = `translate(${(this.bx*1.3+(this.bl || 0))*this.w}px,${(1-this.bs)*this.h*.035}px) rotate(${this.ba}deg)`; this.bow.lastChild.style.opacity = this.bs; if (h) this.amp[S] = .8;
    }
    /* bên trái con nhạn: giữ thì tiếng được nhấn lên một cung rồi ngân rung, lướt qua thì chỉ rung nhẹ */
    if (this.left) this.rung.forEach((q,k) => { const p = this.press && this.press.k === k ? this.press : null; if (!p && !q) return; const v = this.voices[k]; let c; if (p) { p.t += dt; const u = Math.min(1, Math.max(0, (p.t-.09)/.2)), e = u*u*(3-2*u); c = 200*e+(p.t > .45 ? 26*Math.sin((p.t-.45)*35) : 0); this.amp[k] = Math.max(this.amp[k], .3); p.e = e; } else { this.rung[k] = q < .03 ? 0 : q*Math.exp(-dt*1.6); c = this.rung[k]*34*Math.sin(t*35); } if (v) v.bend(c); });
    if (this.cv) this.draw(dt, t);
  }
  draw(dt, t) {
    const live = this.amp.some(a => a > .01); if (!live && !this.dirty) return; this.dirty = live;
    const g = this.cv.getContext('2d'), W = this.cv.width, H = this.cv.height, d = this.d; g.clearRect(0, 0, W, H); if (!live) return;
    this.c.strings.forEach((s,i) => {
      const a = this.amp[i]; if (a <= .01) return; this.amp[i] *= Math.exp(-dt*(this.id === 'dantranh' ? 2 : 1.7));
      const hz = this.horiz(s), n = this.c.strings.length, z = s.length > 4, A = a*(n > 10 ? 7 : 8)*d*Math.min(1.4, this.w/420), ph = Math.sin(t*(58+i*9));
      /* đàn tranh có hai đoạn dây hai bên con nhạn: đoạn được chạm rung mạnh hơn */
      for (const [x0,x1,k1] of z ? [[s[0],s[4],this.left[i] ? 1 : .5],[s[4],s[2],this.left[i] ? .6 : 1]] : [[0,0,1]]) {
        const dip = z && x0 === s[0] && this.press && this.press.k === i ? (this.press.e || 0)*7*d : 0;
        const P = (f, k) => { if (hz) { const x = x0+(x1-x0)*f; return [x*W, this.lineAt(s, x)*H + (k*A*k1+dip)*Math.sin(Math.PI*f)]; } const y = s[1]+(s[3]-s[1])*f; return [this.lineAt(s, y)*W + k*A*Math.sin(Math.PI*f), y*H]; };
        g.beginPath(); for (let j = 0; j <= 24; j++) g.lineTo(...P(j/24, 1)); for (let j = 24; j >= 0; j--) g.lineTo(...P(j/24, -1)); g.fillStyle = z ? `rgba(96,52,20,${.08+.2*a*k1})` : `rgba(255,250,236,${.13+.22*a})`; g.fill();
        g.beginPath(); for (let j = 0; j <= 24; j++) g.lineTo(...P(j/24, ph)); g.strokeStyle = z ? `rgba(74,36,12,${Math.min(.9, .2+a*k1)})` : `rgba(255,252,244,${Math.min(1, .35+a)})`; g.lineWidth = (n > 10 ? 1.4 : 2.2-i*.18)*d; g.stroke();
      }
    });
  }
};


/* Vòng lặp chung, cuộn mượt, neo, đầu trang, nút tiếng */
(() => {
  const root = document.documentElement, head = document.getElementById('HEADER'), foot = document.getElementById('FOOTER'), hero = N.at('hero'), loa = N.at('loa');
  let lenis = null; if (!N.reduced && window.Lenis) lenis = new Lenis({lerp:.105, wheelMultiplier:1, smoothWheel:true, prevent:e => !!e.closest('.songs,.wp-header-menu,[role=dialog],.modal,.wp-modal')}); N.lenis = lenis;
  N.scroll = (y, d = 1.4) => lenis ? lenis.scrollTo(y, {duration:d, easing:x => 1-Math.pow(1-x, 4), force:true}) : scrollTo(0, y);
  N.goRoom = () => N.Hero ? N.scroll(N.Hero.end, 2.2) : (location.href = N.HOME+'#thu-am');
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href*="#"]'); if (!a) return; const u = new URL(a.href, location.href); if (u.pathname !== location.pathname || u.origin !== location.origin) return; const id = decodeURIComponent(u.hash.slice(1));
    const m = a.closest('.wp-header-menu'); if (m && innerWidth < 1280) { const b = head.querySelector('.wp-header-button-collapse'); if (b) b.click(); }
    if (id === 'thu-am') { e.preventDefault(); e.stopPropagation(); return N.goRoom(); } if (!id) { e.preventDefault(); return N.scroll(0); } const el = document.getElementById(id); if (el) { e.preventDefault(); e.stopPropagation(); N.scroll(el.getBoundingClientRect().top+scrollY, 1.6); }
  }, true);
  document.querySelectorAll('#HEADER a[href],#FOOTER a[href]').forEach(a => { const u = new URL(a.href, location.href), t = a.textContent.trim(); if (u.hash || u.origin !== location.origin || ![N.HOME, N.HOME+'home-page.html'].includes(u.pathname)) return; a.setAttribute('href', N.HOME+(/^Thử âm/.test(t) ? '#thu-am' : /^Đặt lịch/.test(t) && N.ID.book ? '#'+N.ID.book : '')); }); // link Nội trang tới Trang chủ: về đúng địa chỉ gốc, và nhảy tới phòng thử hoặc form đặt lịch
  if (location.pathname.replace(N.HOME, '').includes('/')) document.querySelectorAll('a[href]').forEach(a => { const h = a.getAttribute('href'); if (h && !/^([a-z]+:|\/|#)/i.test(h)) a.setAttribute('href', N.HOME+h.replace(/^\.\//, '')); }); // trang có địa chỉ sâu hơn (nhãn bài viết)
  let loaV = 0;
  if (loa) {
    const sv = loa.querySelector('svg'), ps = sv.querySelectorAll('path'); ['than','song s1','song s2','gach'].forEach((c,i) => { ps[i].setAttribute('class', c); if (i) ps[i].setAttribute('pathLength', 1); }); loa.classList.add('ng-loa'); loa.setAttribute('role', 'button'); loa.tabIndex = 0;
    const ui = () => { const on = N.Snd.live && !N.Snd.muted; loa.title = on ? 'Tắt tiếng' : 'Bật tiếng'; loa.setAttribute('aria-label', loa.title); loa.setAttribute('aria-pressed', !!on); }; let was = false;
    const note = e => { if (!e.repeat) was = loa.getAttribute('aria-pressed') === 'true'; }, act = () => { N.Snd.unlock(); N.Snd.muted = was; ui(); }; loa.addEventListener('pointerdown', note); loa.addEventListener('click', act); loa.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); note(e); act(); } });
    document.addEventListener('snd', () => setTimeout(ui, 60)); ui();
  }
  const mk = N.at('mark'), M = mk ? [...mk.querySelectorAll('path')] : []; let logoOn = false;
  function logoRing(t) { const e = Math.min(1, N.Snd.level*1.5); if (M.length < 4 || N.reduced || (e < .02 && !logoOn)) return; logoOn = e >= .02; const a = logoOn ? e*3.2 : 0, l = Math.sin(t*41)*a, r = Math.sin(t*47+1)*a, c = Math.sin(t*58+2)*a*.8, [L,C,S,R] = M; L.setAttribute('transform', `translate(${l-a*.8} 0)`); C.setAttribute('transform', `translate(0 ${c})`); S.setAttribute('transform', `translate(0 ${-c})`); R.setAttribute('transform', `translate(${r+a*.8} 0)`); }
  const dark = [N.at('band'), foot, ...document.querySelectorAll('.ng-toi')].filter(Boolean); let last = performance.now(), tick = 0;
  function frame(now) {
    const dt = Math.min(.05, (now-last)/1000), t = now/1000; last = now; if (lenis) lenis.raf(now); N.Snd.tick(dt); logoRing(t); if (loa) { const v = N.reduced || N.Snd.muted ? 0 : Math.round(N.Snd.level*40)/40; if (v !== loaV) loa.style.setProperty('--v', loaV = v); }
    for (const f of N.tasks) f(dt, t);
    if (tick++%3 === 0) { const y = 72, hb = hero ? hero.getBoundingClientRect().bottom : 0, H = N.Hero; let d = false; if (H && hb > y) d = H.p > .78; else for (const s of dark) { const r = s.getBoundingClientRect(); if (r.top <= y && r.bottom > y) d = true; }
      head.classList.toggle('on-dark', d); head.classList.toggle('moved', !H || hb < innerHeight-2); head.classList.toggle('away', !!H && H.p > .16 && H.p < .9); }
    requestAnimationFrame(frame);
  }
  const go = () => Promise.race([document.fonts.load('400 100px "Abril Fatface"', 'NGÂ'), new Promise(r => setTimeout(r, 2500))]).then(() => { root.classList.add('ngan'); N.starts.forEach(f => f()); requestAnimationFrame(frame); const h = location.hash.slice(1); if (h === 'thu-am' && N.Hero) scrollTo(0, N.Hero.end); if (N.Hero) setTimeout(() => ['violin','sax','drums'].forEach(N.Snd.load), 4000); });
  let da = false; const mot = () => { if (!da) { da = true; go(); } }; if (document.readyState === 'complete') setTimeout(mot, 0); else { document.addEventListener('DOMContentLoaded', mot); addEventListener('load', mot); } // chờ mọi tệp defer phía sau nạp xong
})();
