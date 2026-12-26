var _i=class{addEventListener(){}removeEventListener(){}dispatchEvent(){return!0}},gi=class extends _i{},bi=class extends gi{constructor(){super(...arguments),this.role=null}},Pr=class{observe(){}unobserve(){}disconnect(){}},Eo={createElement:function(){return new Wt.HTMLElement},createElementNS:function(){return new Wt.HTMLElement},addEventListener(){},removeEventListener(){},dispatchEvent(t){return!1}},Wt={ResizeObserver:Pr,document:Eo,Node:gi,Element:bi,HTMLElement:class extends bi{constructor(){super(...arguments),this.innerHTML=""}get content(){return new Wt.DocumentFragment}},DocumentFragment:class extends _i{},customElements:{get:function(){},define:function(){},whenDefined:function(){}},localStorage:{getItem(t){return null},setItem(t,e){},removeItem(t){}},CustomEvent:function(){},getComputedStyle:function(){},navigator:{languages:[],get userAgent(){return""}},matchMedia(t){return{matches:!1,media:t}},DOMParser:class{parseFromString(e,i){return{body:{textContent:e}}}}},vo="global"in globalThis&&globalThis?.global===globalThis||typeof window>"u"||typeof window.customElements>"u",fo=Object.keys(Wt).every(t=>t in globalThis),l=vo&&!fo?Wt:globalThis,H=vo&&!fo?Eo:globalThis.document;var m={MEDIA_PLAY_REQUEST:"mediaplayrequest",MEDIA_PAUSE_REQUEST:"mediapauserequest",MEDIA_MUTE_REQUEST:"mediamuterequest",MEDIA_UNMUTE_REQUEST:"mediaunmuterequest",MEDIA_LOOP_REQUEST:"medialooprequest",MEDIA_VOLUME_REQUEST:"mediavolumerequest",MEDIA_SEEK_REQUEST:"mediaseekrequest",MEDIA_AIRPLAY_REQUEST:"mediaairplayrequest",MEDIA_ENTER_FULLSCREEN_REQUEST:"mediaenterfullscreenrequest",MEDIA_EXIT_FULLSCREEN_REQUEST:"mediaexitfullscreenrequest",MEDIA_PREVIEW_REQUEST:"mediapreviewrequest",MEDIA_ENTER_PIP_REQUEST:"mediaenterpiprequest",MEDIA_EXIT_PIP_REQUEST:"mediaexitpiprequest",MEDIA_ENTER_CAST_REQUEST:"mediaentercastrequest",MEDIA_EXIT_CAST_REQUEST:"mediaexitcastrequest",MEDIA_SHOW_TEXT_TRACKS_REQUEST:"mediashowtexttracksrequest",MEDIA_HIDE_TEXT_TRACKS_REQUEST:"mediahidetexttracksrequest",MEDIA_SHOW_SUBTITLES_REQUEST:"mediashowsubtitlesrequest",MEDIA_DISABLE_SUBTITLES_REQUEST:"mediadisablesubtitlesrequest",MEDIA_TOGGLE_SUBTITLES_REQUEST:"mediatogglesubtitlesrequest",MEDIA_PLAYBACK_RATE_REQUEST:"mediaplaybackraterequest",MEDIA_RENDITION_REQUEST:"mediarenditionrequest",MEDIA_AUDIO_TRACK_REQUEST:"mediaaudiotrackrequest",MEDIA_SEEK_TO_LIVE_REQUEST:"mediaseektoliverequest",REGISTER_MEDIA_STATE_RECEIVER:"registermediastatereceiver",UNREGISTER_MEDIA_STATE_RECEIVER:"unregistermediastatereceiver"},k={MEDIA_CHROME_ATTRIBUTES:"mediachromeattributes",MEDIA_CONTROLLER:"mediacontroller"},xr={MEDIA_AIRPLAY_UNAVAILABLE:"mediaAirplayUnavailable",MEDIA_AUDIO_TRACK_ENABLED:"mediaAudioTrackEnabled",MEDIA_AUDIO_TRACK_LIST:"mediaAudioTrackList",MEDIA_AUDIO_TRACK_UNAVAILABLE:"mediaAudioTrackUnavailable",MEDIA_BUFFERED:"mediaBuffered",MEDIA_CAST_UNAVAILABLE:"mediaCastUnavailable",MEDIA_CHAPTERS_CUES:"mediaChaptersCues",MEDIA_CURRENT_TIME:"mediaCurrentTime",MEDIA_DURATION:"mediaDuration",MEDIA_ENDED:"mediaEnded",MEDIA_ERROR:"mediaError",MEDIA_ERROR_CODE:"mediaErrorCode",MEDIA_ERROR_MESSAGE:"mediaErrorMessage",MEDIA_FULLSCREEN_UNAVAILABLE:"mediaFullscreenUnavailable",MEDIA_HAS_PLAYED:"mediaHasPlayed",MEDIA_HAS_SEEKED:"mediaHasSeeked",MEDIA_HEIGHT:"mediaHeight",MEDIA_IS_AIRPLAYING:"mediaIsAirplaying",MEDIA_IS_CASTING:"mediaIsCasting",MEDIA_IS_FULLSCREEN:"mediaIsFullscreen",MEDIA_IS_PIP:"mediaIsPip",MEDIA_LOADING:"mediaLoading",MEDIA_MUTED:"mediaMuted",MEDIA_LOOP:"mediaLoop",MEDIA_PAUSED:"mediaPaused",MEDIA_PIP_UNAVAILABLE:"mediaPipUnavailable",MEDIA_PLAYBACK_RATE:"mediaPlaybackRate",MEDIA_PREVIEW_CHAPTER:"mediaPreviewChapter",MEDIA_PREVIEW_COORDS:"mediaPreviewCoords",MEDIA_PREVIEW_IMAGE:"mediaPreviewImage",MEDIA_PREVIEW_TIME:"mediaPreviewTime",MEDIA_RENDITION_LIST:"mediaRenditionList",MEDIA_RENDITION_SELECTED:"mediaRenditionSelected",MEDIA_RENDITION_UNAVAILABLE:"mediaRenditionUnavailable",MEDIA_SEEKABLE:"mediaSeekable",MEDIA_STREAM_TYPE:"mediaStreamType",MEDIA_SUBTITLES_LIST:"mediaSubtitlesList",MEDIA_SUBTITLES_SHOWING:"mediaSubtitlesShowing",MEDIA_TARGET_LIVE_WINDOW:"mediaTargetLiveWindow",MEDIA_TIME_IS_LIVE:"mediaTimeIsLive",MEDIA_VOLUME:"mediaVolume",MEDIA_VOLUME_LEVEL:"mediaVolumeLevel",MEDIA_VOLUME_UNAVAILABLE:"mediaVolumeUnavailable",MEDIA_LANG:"mediaLang",MEDIA_WIDTH:"mediaWidth"},_o=Object.entries(xr),s=_o.reduce((t,[e,i])=>(t[e]=i.toLowerCase(),t),{}),tn={USER_INACTIVE_CHANGE:"userinactivechange",BREAKPOINTS_CHANGE:"breakpointchange",BREAKPOINTS_COMPUTED:"breakpointscomputed"},qe=_o.reduce((t,[e,i])=>(t[e]=i.toLowerCase(),t),{...tn}),Bl=Object.entries(qe).reduce((t,[e,i])=>{let r=s[e];return r&&(t[i]=r),t},{userinactivechange:"userinactive"}),go=Object.entries(s).reduce((t,[e,i])=>{let r=qe[e];return r&&(t[i]=r),t},{userinactive:"userinactivechange"}),X={SUBTITLES:"subtitles",CAPTIONS:"captions",DESCRIPTIONS:"descriptions",CHAPTERS:"chapters",METADATA:"metadata"},De={DISABLED:"disabled",HIDDEN:"hidden",SHOWING:"showing"};var Ai={MOUSE:"mouse",PEN:"pen",TOUCH:"touch"},Z={UNAVAILABLE:"unavailable",UNSUPPORTED:"unsupported"},te={LIVE:"live",ON_DEMAND:"on-demand",UNKNOWN:"unknown"};var bo={INLINE:"inline",FULLSCREEN:"fullscreen",PICTURE_IN_PICTURE:"picture-in-picture"};var Ao=new WeakMap,Nr=t=>{let e=Ao.get(t);return e||Ao.set(t,e=new Set),e},To=new l.ResizeObserver(t=>{for(let e of t)for(let i of Nr(e.target))i(e)});function Ti(t,e){Nr(t).add(e),To.observe(t)}function Si(t,e){let i=Nr(t);i.delete(e),i.size||To.unobserve(t)}function F(t){let e={};for(let i of t)e[i.name]=i.value;return e}function So(t){var e;return(e=rn(t))!=null?e:Ce(t,"media-controller")}function rn(t){var e;let{MEDIA_CONTROLLER:i}=k,r=t.getAttribute(i);if(r)return(e=an(t))==null?void 0:e.getElementById(r)}var ve=(t,e)=>!t||!e?!1:t?.contains(e)?!0:ve(t,e.getRootNode().host),Ce=(t,e)=>{if(!t)return null;let i=t.closest(e);return i||Ce(t.getRootNode().host,e)};function Hr(t=document){var e;let i=t?.activeElement;return i?(e=Hr(i.shadowRoot))!=null?e:i:null}function an(t){var e;let i=(e=t?.getRootNode)==null?void 0:e.call(t);return i instanceof ShadowRoot||i instanceof Document?i:null}function Ii(t,{depth:e=3,checkOpacity:i=!0,checkVisibilityCSS:r=!0}={}){if(t.checkVisibility)return t.checkVisibility({checkOpacity:i,checkVisibilityCSS:r});let a=t;for(;a&&e>0;){let o=getComputedStyle(a);if(i&&o.opacity==="0"||r&&o.visibility==="hidden"||o.display==="none")return!1;a=a.parentElement,e--}return!0}function Io(t,e,i,r){let a=r.x-i.x,o=r.y-i.y,n=a*a+o*o;if(n===0)return 0;let d=((t-i.x)*a+(e-i.y)*o)/n;return Math.max(0,Math.min(1,d))}function C(t,e){let i=on(t,r=>r===e);return i||Fr(t,e)}function on(t,e){var i,r;let a;for(a of(i=t.querySelectorAll("style:not([media])"))!=null?i:[]){let o;try{o=(r=a.sheet)==null?void 0:r.cssRules}catch{continue}for(let n of o??[])if(e(n.selectorText))return n}}function Fr(t,e){var i,r;let a=(i=t.querySelectorAll("style:not([media])"))!=null?i:[],o=a?.[a.length-1];if(!o?.sheet)return console.warn("Media Chrome: No style sheet found on style tag of",t),{style:{setProperty:()=>{},removeProperty:()=>"",getPropertyValue:()=>""}};let n=o?.sheet.insertRule(`${e}{}`,o.sheet.cssRules.length);return(r=o.sheet.cssRules)==null?void 0:r[n]}function J(t,e,i=Number.NaN){let r=t.getAttribute(e);return r!=null?+r:i}function j(t,e,i){let r=+i;if(i==null||Number.isNaN(r)){t.hasAttribute(e)&&t.removeAttribute(e);return}J(t,e,void 0)!==r&&t.setAttribute(e,`${r}`)}function T(t,e){return t.hasAttribute(e)}function S(t,e,i){if(i==null){t.hasAttribute(e)&&t.removeAttribute(e);return}T(t,e)!=i&&t.toggleAttribute(e,i)}function D(t,e,i=null){var r;return(r=t.getAttribute(e))!=null?r:i}function L(t,e,i){if(i==null){t.hasAttribute(e)&&t.removeAttribute(e);return}let r=`${i}`;D(t,e,void 0)!==r&&t.setAttribute(e,r)}var yo=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},de=(t,e,i)=>(yo(t,e,"read from private field"),i?i.call(t):e.get(t)),sn=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},yi=(t,e,i,r)=>(yo(t,e,"write to private field"),r?r.call(t,i):e.set(t,i),i),G;function nn(t){return`
    <style>
      :host {
        display: var(--media-control-display, var(--media-gesture-receiver-display, inline-block));
        box-sizing: border-box;
      }
    </style>
  `}var ct=class extends l.HTMLElement{constructor(){if(super(),sn(this,G,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=F(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[k.MEDIA_CONTROLLER,s.MEDIA_PAUSED]}attributeChangedCallback(e,i,r){var a,o,n,d,c;e===k.MEDIA_CONTROLLER&&(i&&((o=(a=de(this,G))==null?void 0:a.unassociateElement)==null||o.call(a,this),yi(this,G,null)),r&&this.isConnected&&(yi(this,G,(n=this.getRootNode())==null?void 0:n.getElementById(r)),(c=(d=de(this,G))==null?void 0:d.associateElement)==null||c.call(d,this)))}connectedCallback(){var e,i;this.tabIndex=-1,this.setAttribute("aria-hidden","true"),yi(this,G,ln(this)),this.getAttribute(k.MEDIA_CONTROLLER)&&((i=(e=de(this,G))==null?void 0:e.associateElement)==null||i.call(e,this)),de(this,G)&&(de(this,G).addEventListener("pointerdown",this),de(this,G).addEventListener("click",this),de(this,G).hasAttribute("tabindex")||(de(this,G).tabIndex=0))}disconnectedCallback(){var e,i,r,a;this.getAttribute(k.MEDIA_CONTROLLER)&&((i=(e=de(this,G))==null?void 0:e.unassociateElement)==null||i.call(e,this)),(r=de(this,G))==null||r.removeEventListener("pointerdown",this),(a=de(this,G))==null||a.removeEventListener("click",this),yi(this,G,null)}handleEvent(e){var i;let r=(i=e.composedPath())==null?void 0:i[0];if(["video","media-controller"].includes(r?.localName)){if(e.type==="pointerdown")this._pointerType=e.pointerType;else if(e.type==="click"){let{clientX:o,clientY:n}=e,{left:d,top:c,width:b,height:I}=this.getBoundingClientRect(),g=o-d,v=n-c;if(g<0||v<0||g>b||v>I||b===0&&I===0)return;let h=this._pointerType||"mouse";if(this._pointerType=void 0,h===Ai.TOUCH){this.handleTap(e);return}else if(h===Ai.MOUSE||h===Ai.PEN){this.handleMouseClick(e);return}}}}get mediaPaused(){return T(this,s.MEDIA_PAUSED)}set mediaPaused(e){S(this,s.MEDIA_PAUSED,e)}handleTap(e){}handleMouseClick(e){let i=this.mediaPaused?m.MEDIA_PLAY_REQUEST:m.MEDIA_PAUSE_REQUEST;this.dispatchEvent(new l.CustomEvent(i,{composed:!0,bubbles:!0}))}};G=new WeakMap;ct.shadowRootOptions={mode:"open"};ct.getTemplateHTML=nn;function ln(t){var e;let i=t.getAttribute(k.MEDIA_CONTROLLER);return i?(e=t.getRootNode())==null?void 0:e.getElementById(i):Ce(t,"media-controller")}l.customElements.get("media-gesture-receiver")||l.customElements.define("media-gesture-receiver",ct);var Wr=ct;var ko={"Start airplay":"Start airplay","Stop airplay":"Stop airplay",Audio:"Audio",Captions:"Captions","Enable captions":"Enable captions","Disable captions":"Disable captions","Start casting":"Start casting","Stop casting":"Stop casting","Enter fullscreen mode":"Enter fullscreen mode","Exit fullscreen mode":"Exit fullscreen mode",Mute:"Mute",Unmute:"Unmute",Loop:"Loop","Enter picture in picture mode":"Enter picture in picture mode","Exit picture in picture mode":"Exit picture in picture mode",Play:"Play",Pause:"Pause","Playback rate":"Playback rate","Playback rate {playbackRate}":"Playback rate {playbackRate}",Quality:"Quality","Seek backward":"Seek backward","Seek forward":"Seek forward",Settings:"Settings",Auto:"Auto","audio player":"audio player","video player":"video player",volume:"volume",seek:"seek","closed captions":"closed captions","current playback rate":"current playback rate","playback time":"playback time","media loading":"media loading",settings:"settings","audio tracks":"audio tracks",quality:"quality",play:"play",pause:"pause",mute:"mute",unmute:"unmute","chapter: {chapterName}":"chapter: {chapterName}",live:"live",Off:"Off","start airplay":"start airplay","stop airplay":"stop airplay","start casting":"start casting","stop casting":"stop casting","enter fullscreen mode":"enter fullscreen mode","exit fullscreen mode":"exit fullscreen mode","enter picture in picture mode":"enter picture in picture mode","exit picture in picture mode":"exit picture in picture mode","seek to live":"seek to live","playing live":"playing live","seek back {seekOffset} seconds":"seek back {seekOffset} seconds","seek forward {seekOffset} seconds":"seek forward {seekOffset} seconds","Network Error":"Network Error","Decode Error":"Decode Error","Source Not Supported":"Source Not Supported","Encryption Error":"Encryption Error","A network error caused the media download to fail.":"A network error caused the media download to fail.","A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format.":"A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format.","An unsupported error occurred. The server or network failed, or your browser does not support this format.":"An unsupported error occurred. The server or network failed, or your browser does not support this format.","The media is encrypted and there are no keys to decrypt it.":"The media is encrypted and there are no keys to decrypt it.",hour:"hour",hours:"hours",minute:"minute",minutes:"minutes",second:"second",seconds:"seconds","{time} remaining":"{time} remaining","{currentTime} of {totalTime}":"{currentTime} of {totalTime}","video not loaded, unknown time.":"video not loaded, unknown time."};var wo,Bt={en:ko},ut=((wo=globalThis.navigator)==null?void 0:wo.language)||"en",Mo=t=>{ut=t};var dn=t=>{var e,i,r;let[a]=ut.split("-");return((e=Bt[ut])==null?void 0:e[t])||((i=Bt[a])==null?void 0:i[t])||((r=Bt.en)==null?void 0:r[t])||t},Lo=()=>{let[t]=ut.split("-");return Bt[ut]?ut:Bt[t]?t:"en"},y=(t,e={})=>dn(t).replace(/\{(\w+)\}/g,(i,r)=>r in e?String(e[r]):`{${r}}`);var Kr=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},x=(t,e,i)=>(Kr(t,e,"read from private field"),i?i.call(t):e.get(t)),Q=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},ce=(t,e,i,r)=>(Kr(t,e,"write to private field"),r?r.call(t,i):e.set(t,i),i),ue=(t,e,i)=>(Kr(t,e,"access private method"),i),$t,Mi,ht,Et,pt,Br,mt,ki,$r,Ro,Vr,Do,Vt,Li,Ri,Gr,vt,Kt,Oe,wi,f={AUDIO:"audio",AUTOHIDE:"autohide",BREAKPOINTS:"breakpoints",GESTURES_DISABLED:"gesturesdisabled",KEYBOARD_CONTROL:"keyboardcontrol",NO_AUTOHIDE:"noautohide",USER_INACTIVE:"userinactive",AUTOHIDE_OVER_CONTROLS:"autohideovercontrols"};function cn(t){return`
    <style>
      
      :host([${s.MEDIA_IS_FULLSCREEN}]) ::slotted([slot=media]) {
        outline: none;
      }

      :host {
        box-sizing: border-box;
        position: relative;
        display: inline-block;
        line-height: 0;
        background-color: var(--media-background-color, #000);
        overflow: hidden;
      }

      :host(:not([${f.AUDIO}])) [part~=layer]:not([part~=media-layer]) {
        position: absolute;
        top: 0;
        left: 0;
        bottom: 0;
        right: 0;
        display: flex;
        flex-flow: column nowrap;
        align-items: start;
        pointer-events: none;
        background: none;
      }

      slot[name=media] {
        display: var(--media-slot-display, contents);
      }

      
      :host([${f.AUDIO}]) slot[name=media] {
        display: var(--media-slot-display, none);
      }

      
      :host([${f.AUDIO}]) [part~=layer][part~=gesture-layer] {
        height: 0;
        display: block;
      }

      
      :host(:not([${f.AUDIO}])[${f.GESTURES_DISABLED}]) ::slotted([slot=gestures-chrome]),
          :host(:not([${f.AUDIO}])[${f.GESTURES_DISABLED}]) media-gesture-receiver[slot=gestures-chrome] {
        display: none;
      }

      
      ::slotted(:not([slot=media]):not([slot=poster]):not(media-loading-indicator):not([role=dialog]):not([hidden])) {
        pointer-events: auto;
      }

      :host(:not([${f.AUDIO}])) *[part~=layer][part~=centered-layer] {
        align-items: center;
        justify-content: center;
      }

      :host(:not([${f.AUDIO}])) ::slotted(media-gesture-receiver[slot=gestures-chrome]),
      :host(:not([${f.AUDIO}])) media-gesture-receiver[slot=gestures-chrome] {
        align-self: stretch;
        flex-grow: 1;
      }

      slot[name=middle-chrome] {
        display: inline;
        flex-grow: 1;
        pointer-events: none;
        background: none;
      }

      
      ::slotted([slot=media]),
      ::slotted([slot=poster]) {
        width: 100%;
        height: 100%;
      }

      
      :host(:not([${f.AUDIO}])) .spacer {
        flex-grow: 1;
      }

      
      :host(:-webkit-full-screen) {
        
        width: 100% !important;
        height: 100% !important;
      }

      
      ::slotted(:not([slot=media]):not([slot=poster]):not([${f.NO_AUTOHIDE}]):not([hidden]):not([role=dialog])) {
        opacity: 1;
        transition: var(--media-control-transition-in, opacity 0.25s);
      }

      
      :host([${f.USER_INACTIVE}]:not([${s.MEDIA_PAUSED}]):not([${s.MEDIA_IS_AIRPLAYING}]):not([${s.MEDIA_IS_CASTING}]):not([${f.AUDIO}])) ::slotted(:not([slot=media]):not([slot=poster]):not([${f.NO_AUTOHIDE}]):not([role=dialog])) {
        opacity: 0;
        transition: var(--media-control-transition-out, opacity 1s);
      }

      :host([${f.USER_INACTIVE}]:not([${f.NO_AUTOHIDE}]):not([${s.MEDIA_PAUSED}]):not([${s.MEDIA_IS_CASTING}]):not([${f.AUDIO}])) ::slotted([slot=media]) {
        cursor: none;
      }

      :host([${f.USER_INACTIVE}][${f.AUTOHIDE_OVER_CONTROLS}]:not([${f.NO_AUTOHIDE}]):not([${s.MEDIA_PAUSED}]):not([${s.MEDIA_IS_CASTING}]):not([${f.AUDIO}])) * {
        --media-cursor: none;
        cursor: none;
      }


      ::slotted(media-control-bar)  {
        align-self: stretch;
      }

      
      
      :host(:not([${f.AUDIO}])[${s.MEDIA_HAS_PLAYED}]) slot[name=poster],
      :host(:not([${f.AUDIO}])[${s.MEDIA_STREAM_TYPE}="${te.ON_DEMAND}"][${s.MEDIA_HAS_SEEKED}]) slot[name=poster] {
        display: none;
      }

      ::slotted([role=dialog]) {
        width: 100%;
        height: 100%;
        align-self: center;
      }

      ::slotted([role=menu]) {
        align-self: end;
      }
    </style>

    <slot name="media" part="layer media-layer"></slot>
    <slot name="poster" part="layer poster-layer"></slot>
    <slot name="gestures-chrome" part="layer gesture-layer">
      <media-gesture-receiver slot="gestures-chrome">
        <template shadowrootmode="${Wr.shadowRootOptions.mode}">
          ${Wr.getTemplateHTML({})}
        </template>
      </media-gesture-receiver>
    </slot>
    <span part="layer vertical-layer">
      <slot name="top-chrome" part="top chrome"></slot>
      <slot name="middle-chrome" part="middle chrome"></slot>
      <slot name="centered-chrome" part="layer centered-layer center centered chrome"></slot>
      
      <slot part="bottom chrome"></slot>
    </span>
    <slot name="dialog" part="layer dialog-layer"></slot>
  `}var un=Object.values(s),hn="sm:384 md:576 lg:768 xl:960";function mn(t){Co(t.target,t.contentRect.width)}function Co(t,e){var i;if(!t.isConnected)return;let r=(i=t.getAttribute(f.BREAKPOINTS))!=null?i:hn,a=pn(r),o=En(a,e),n=!1;if(Object.keys(a).forEach(d=>{if(o.includes(d)){t.hasAttribute(`breakpoint${d}`)||(t.setAttribute(`breakpoint${d}`,""),n=!0);return}t.hasAttribute(`breakpoint${d}`)&&(t.removeAttribute(`breakpoint${d}`),n=!0)}),n){let d=new CustomEvent(qe.BREAKPOINTS_CHANGE,{detail:o});t.dispatchEvent(d)}t.breakpointsComputed||(t.breakpointsComputed=!0,t.dispatchEvent(new CustomEvent(qe.BREAKPOINTS_COMPUTED,{bubbles:!0,composed:!0})))}function pn(t){let e=t.split(/\s+/);return Object.fromEntries(e.map(i=>i.split(":")))}function En(t,e){return Object.keys(t).filter(i=>e>=parseInt(t[i]))}var Ye=class extends l.HTMLElement{constructor(){if(super(),Q(this,$r),Q(this,Vr),Q(this,Vt),Q(this,Ri),Q(this,vt),Q(this,$t,void 0),Q(this,Mi,0),Q(this,ht,null),Q(this,Et,null),Q(this,pt,void 0),this.breakpointsComputed=!1,Q(this,Br,e=>{let i=this.media;for(let r of e){if(r.type!=="childList")continue;let a=r.removedNodes;for(let o of a){if(o.slot!="media"||r.target!=this)continue;let n=r.previousSibling&&r.previousSibling.previousElementSibling;if(!n||!i)this.mediaUnsetCallback(o);else{let d=n.slot!=="media";for(;(n=n.previousSibling)!==null;)n.slot=="media"&&(d=!1);d&&this.mediaUnsetCallback(o)}}if(i)for(let o of r.addedNodes)o===i&&this.handleMediaUpdated(i)}}),Q(this,mt,!1),Q(this,ki,e=>{x(this,mt)||(setTimeout(()=>{mn(e),ce(this,mt,!1)},0),ce(this,mt,!0))}),Q(this,Oe,void 0),Q(this,wi,()=>{if(!x(this,Oe).assignedElements({flatten:!0}).length){x(this,ht)&&this.mediaUnsetCallback(x(this,ht));return}this.handleMediaUpdated(this.media)}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=F(this.attributes),i=this.constructor.getTemplateHTML(e);this.shadowRoot.setHTMLUnsafe?this.shadowRoot.setHTMLUnsafe(i):this.shadowRoot.innerHTML=i}ce(this,$t,new MutationObserver(x(this,Br)))}static get observedAttributes(){return[f.AUTOHIDE,f.GESTURES_DISABLED].concat(un).filter(e=>![s.MEDIA_RENDITION_LIST,s.MEDIA_AUDIO_TRACK_LIST,s.MEDIA_CHAPTERS_CUES,s.MEDIA_WIDTH,s.MEDIA_HEIGHT,s.MEDIA_ERROR,s.MEDIA_ERROR_MESSAGE].includes(e))}attributeChangedCallback(e,i,r){e.toLowerCase()==f.AUTOHIDE&&(this.autohide=r)}get media(){let e=this.querySelector(":scope > [slot=media]");return e?.nodeName=="SLOT"&&(e=e.assignedElements({flatten:!0})[0]),e}async handleMediaUpdated(e){e&&(ce(this,ht,e),e.localName.includes("-")&&await l.customElements.whenDefined(e.localName),this.mediaSetCallback(e))}connectedCallback(){var e;x(this,$t).observe(this,{childList:!0,subtree:!0}),Ti(this,x(this,ki));let r=this.getAttribute(f.AUDIO)!=null?y("audio player"):y("video player");this.setAttribute("role","region"),this.setAttribute("aria-label",r),this.handleMediaUpdated(this.media),this.setAttribute(f.USER_INACTIVE,""),Co(this,this.getBoundingClientRect().width);let a=this.querySelector(":scope > slot[slot=media]");a&&(ce(this,Oe,a),x(this,Oe).addEventListener("slotchange",x(this,wi))),this.addEventListener("pointerdown",this),this.addEventListener("pointermove",this),this.addEventListener("pointerup",this),this.addEventListener("mouseleave",this),this.addEventListener("keyup",this),(e=l.window)==null||e.addEventListener("mouseup",this)}disconnectedCallback(){var e;Si(this,x(this,ki)),clearTimeout(x(this,Et)),x(this,$t).disconnect(),this.media&&this.mediaUnsetCallback(this.media),(e=l.window)==null||e.removeEventListener("mouseup",this),this.removeEventListener("pointerdown",this),this.removeEventListener("pointermove",this),this.removeEventListener("pointerup",this),this.removeEventListener("mouseleave",this),this.removeEventListener("keyup",this),x(this,Oe)&&(x(this,Oe).removeEventListener("slotchange",x(this,wi)),ce(this,Oe,null)),ce(this,mt,!1)}mediaSetCallback(e){}mediaUnsetCallback(e){ce(this,ht,null)}handleEvent(e){switch(e.type){case"pointerdown":ce(this,Mi,e.timeStamp);break;case"pointermove":ue(this,$r,Ro).call(this,e);break;case"pointerup":ue(this,Vr,Do).call(this,e);break;case"mouseleave":ue(this,Vt,Li).call(this);break;case"mouseup":this.removeAttribute(f.KEYBOARD_CONTROL);break;case"keyup":ue(this,vt,Kt).call(this),this.setAttribute(f.KEYBOARD_CONTROL,"");break}}set autohide(e){let i=Number(e);ce(this,pt,isNaN(i)?0:i)}get autohide(){return(x(this,pt)===void 0?2:x(this,pt)).toString()}get breakpoints(){return D(this,f.BREAKPOINTS)}set breakpoints(e){L(this,f.BREAKPOINTS,e)}get audio(){return T(this,f.AUDIO)}set audio(e){S(this,f.AUDIO,e)}get gesturesDisabled(){return T(this,f.GESTURES_DISABLED)}set gesturesDisabled(e){S(this,f.GESTURES_DISABLED,e)}get keyboardControl(){return T(this,f.KEYBOARD_CONTROL)}set keyboardControl(e){S(this,f.KEYBOARD_CONTROL,e)}get noAutohide(){return T(this,f.NO_AUTOHIDE)}set noAutohide(e){S(this,f.NO_AUTOHIDE,e)}get autohideOverControls(){return T(this,f.AUTOHIDE_OVER_CONTROLS)}set autohideOverControls(e){S(this,f.AUTOHIDE_OVER_CONTROLS,e)}get userInteractive(){return T(this,f.USER_INACTIVE)}set userInteractive(e){S(this,f.USER_INACTIVE,e)}};$t=new WeakMap;Mi=new WeakMap;ht=new WeakMap;Et=new WeakMap;pt=new WeakMap;Br=new WeakMap;mt=new WeakMap;ki=new WeakMap;$r=new WeakSet;Ro=function(t){if(t.pointerType!=="mouse"&&t.timeStamp-x(this,Mi)<250)return;ue(this,Ri,Gr).call(this),clearTimeout(x(this,Et));let e=this.hasAttribute(f.AUTOHIDE_OVER_CONTROLS);([this,this.media].includes(t.target)||e)&&ue(this,vt,Kt).call(this)};Vr=new WeakSet;Do=function(t){if(t.pointerType==="touch"){let e=!this.hasAttribute(f.USER_INACTIVE);[this,this.media].includes(t.target)&&e?ue(this,Vt,Li).call(this):ue(this,vt,Kt).call(this)}else t.composedPath().some(e=>["media-play-button","media-fullscreen-button"].includes(e?.localName))&&ue(this,vt,Kt).call(this)};Vt=new WeakSet;Li=function(){if(x(this,pt)<0||this.hasAttribute(f.USER_INACTIVE))return;this.setAttribute(f.USER_INACTIVE,"");let t=new l.CustomEvent(qe.USER_INACTIVE_CHANGE,{composed:!0,bubbles:!0,detail:!0});this.dispatchEvent(t)};Ri=new WeakSet;Gr=function(){if(!this.hasAttribute(f.USER_INACTIVE))return;this.removeAttribute(f.USER_INACTIVE);let t=new l.CustomEvent(qe.USER_INACTIVE_CHANGE,{composed:!0,bubbles:!0,detail:!1});this.dispatchEvent(t)};vt=new WeakSet;Kt=function(){ue(this,Ri,Gr).call(this),clearTimeout(x(this,Et));let t=parseInt(this.autohide);t<0||ce(this,Et,setTimeout(()=>{ue(this,Vt,Li).call(this)},t*1e3))};Oe=new WeakMap;wi=new WeakMap;Ye.shadowRootOptions={mode:"open"};Ye.getTemplateHTML=cn;l.customElements.get("media-container")||l.customElements.define("media-container",Ye);var Jr=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},ze=(t,e,i)=>(Jr(t,e,"read from private field"),i?i.call(t):e.get(t)),Me=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},jr=(t,e,i,r)=>(Jr(t,e,"write to private field"),r?r.call(t,i):e.set(t,i),i),Qe=(t,e,i)=>(Jr(t,e,"access private method"),i),Ci,qt,Xe,Di,qr,Yr,Oo,Qr,Uo,zr,Po,Xr,xo,Zr,No;function vn(t){return`
    <style>
      :host {
        font: var(--media-font,
          var(--media-font-weight, normal)
          var(--media-font-size, 14px) /
          var(--media-text-content-height, var(--media-control-height, 24px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        display: var(--media-dialog-display, inline-flex);
        justify-content: center;
        align-items: center;
        
        transition-behavior: allow-discrete;
        visibility: hidden;
        opacity: 0;
        transform: translateY(2px) scale(.99);
        pointer-events: none;
      }

      :host([open]) {
        transition: display .2s, visibility 0s, opacity .2s ease-out, transform .15s ease-out;
        visibility: visible;
        opacity: 1;
        transform: translateY(0) scale(1);
        pointer-events: auto;
      }

      #content {
        display: flex;
        position: relative;
        box-sizing: border-box;
        width: min(320px, 100%);
        word-wrap: break-word;
        max-height: 100%;
        overflow: auto;
        text-align: center;
        line-height: 1.4;
      }
    </style>
    ${this.getSlotTemplateHTML(t)}
  `}function fn(t){return`
    <slot id="content"></slot>
  `}var Gt={OPEN:"open",ANCHOR:"anchor"},Ue=class extends l.HTMLElement{constructor(){super(),Me(this,Di),Me(this,Yr),Me(this,Qr),Me(this,zr),Me(this,Xr),Me(this,Zr),Me(this,Ci,!1),Me(this,qt,null),Me(this,Xe,null)}static get observedAttributes(){return[Gt.OPEN,Gt.ANCHOR]}get open(){return T(this,Gt.OPEN)}set open(e){S(this,Gt.OPEN,e)}handleEvent(e){switch(e.type){case"invoke":Qe(this,zr,Po).call(this,e);break;case"focusout":Qe(this,Xr,xo).call(this,e);break;case"keydown":Qe(this,Zr,No).call(this,e);break}}connectedCallback(){Qe(this,Di,qr).call(this),this.role||(this.role="dialog"),this.addEventListener("invoke",this),this.addEventListener("focusout",this),this.addEventListener("keydown",this)}disconnectedCallback(){this.removeEventListener("invoke",this),this.removeEventListener("focusout",this),this.removeEventListener("keydown",this)}attributeChangedCallback(e,i,r){Qe(this,Di,qr).call(this),e===Gt.OPEN&&r!==i&&(this.open?Qe(this,Yr,Oo).call(this):Qe(this,Qr,Uo).call(this))}focus(){jr(this,qt,Hr());let e=!this.dispatchEvent(new Event("focus",{composed:!0,cancelable:!0})),i=!this.dispatchEvent(new Event("focusin",{composed:!0,bubbles:!0,cancelable:!0}));if(e||i)return;let r=this.querySelector('[autofocus], [tabindex]:not([tabindex="-1"]), [role="menu"]');r?.focus()}get keysUsed(){return["Escape","Tab"]}};Ci=new WeakMap;qt=new WeakMap;Xe=new WeakMap;Di=new WeakSet;qr=function(){if(!ze(this,Ci)&&(jr(this,Ci,!0),!this.shadowRoot)){this.attachShadow(this.constructor.shadowRootOptions);let t=F(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(t),queueMicrotask(()=>{let{style:e}=C(this.shadowRoot,":host");e.setProperty("transition","display .15s, visibility .15s, opacity .15s ease-in, transform .15s ease-in")})}};Yr=new WeakSet;Oo=function(){var t;(t=ze(this,Xe))==null||t.setAttribute("aria-expanded","true"),this.dispatchEvent(new Event("open",{composed:!0,bubbles:!0})),this.addEventListener("transitionend",()=>this.focus(),{once:!0})};Qr=new WeakSet;Uo=function(){var t;(t=ze(this,Xe))==null||t.setAttribute("aria-expanded","false"),this.dispatchEvent(new Event("close",{composed:!0,bubbles:!0}))};zr=new WeakSet;Po=function(t){jr(this,Xe,t.relatedTarget),ve(this,t.relatedTarget)||(this.open=!this.open)};Xr=new WeakSet;xo=function(t){var e;ve(this,t.relatedTarget)||((e=ze(this,qt))==null||e.focus(),ze(this,Xe)&&ze(this,Xe)!==t.relatedTarget&&this.open&&(this.open=!1))};Zr=new WeakSet;No=function(t){var e,i,r,a,o;let{key:n,ctrlKey:d,altKey:c,metaKey:b}=t;d||c||b||this.keysUsed.includes(n)&&(t.preventDefault(),t.stopPropagation(),n==="Tab"?(t.shiftKey?(i=(e=this.previousElementSibling)==null?void 0:e.focus)==null||i.call(e):(a=(r=this.nextElementSibling)==null?void 0:r.focus)==null||a.call(r),this.blur()):n==="Escape"&&((o=ze(this,qt))==null||o.focus(),this.open=!1))};Ue.shadowRootOptions={mode:"open"};Ue.getTemplateHTML=vn;Ue.getSlotTemplateHTML=fn;l.customElements.get("media-chrome-dialog")||l.customElements.define("media-chrome-dialog",Ue);var _n=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},Pe=(t,e,i)=>(_n(t,e,"read from private field"),i?i.call(t):e.get(t)),Ho=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},ft,_t,Yt={HOTKEYS:"hotkeys"},gn=[{keys:[{key:" ",label:"Space"},{key:"k"}],description:"Toggle Playback"},{keys:[{key:"m"}],description:"Toggle mute"},{keys:[{key:"f"}],description:"Toggle fullscreen"},{keys:[{key:"c"}],description:"Toggle captions or subtitles, if available"},{keys:[{key:"p"}],description:"Toggle Picture in Picture"},{keys:[{key:"ArrowLeft",label:"\u2190"},{key:"j"}],description:"Seek back 10s"},{keys:[{key:"ArrowRight",label:"\u2192"},{key:"l"}],description:"Seek forward 10s"},{keys:[{key:"ArrowUp",label:"\u2191"}],description:"Turn volume up"},{keys:[{key:"ArrowDown",label:"\u2193"}],description:"Turn volume down"},{keys:[{key:"<",label:"< (SHIFT+,)"}],description:"Decrease playback rate"},{keys:[{key:">",label:"> (SHIFT+.)"}],description:"Increase playback rate"},{keys:[{key:"shift+/",label:"SHIFT+/"}],description:"Show keyboard shortcuts"}];function Ui(t){return t===" "?"nospace":`no${t.toLowerCase()}`}function bn(t){let e=new Set(t?.split(/\s+/));return gn.map(({keys:i,description:r})=>({keys:i.filter(({key:a})=>!e.has(Ui(a))),description:r})).filter(({keys:i})=>i.length)}function An(t){return`
    <style>
      :host {
        position: fixed;
        top: 0;
        left: 0;
        z-index: 9999;
        background: rgb(20 20 30 / .8);
        backdrop-filter: blur(10px);
      }

      #content {
        display: block;
        width: clamp(400px, 40vw, 700px);
        max-width: 90vw;
        text-align: left;
      }

      h2 {
        margin: 0 0 1.5rem 0;
        font-size: 1.5rem;
        font-weight: 500;
        text-align: center;
      }

      .shortcuts-table {
        width: 100%;
        border-collapse: collapse;
      }

      .shortcuts-table tr {
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      }

      .shortcuts-table tr:last-child {
        border-bottom: none;
      }

      .shortcuts-table td {
        padding: 0.75rem 0.5rem;
      }

      .shortcuts-table td:first-child {
        text-align: right;
        padding-right: 1rem;
        width: 40%;
        min-width: 120px;
      }

      .shortcuts-table td:last-child {
        padding-left: 1rem;
      }

      .key {
        display: inline-block;
        background: rgba(255, 255, 255, 0.15);
        border: 1px solid rgba(255, 255, 255, 0.2);
        border-radius: 4px;
        padding: 0.25rem 0.5rem;
        font-family: 'Courier New', monospace;
        font-size: 0.9rem;
        font-weight: 500;
        min-width: 1.5rem;
        text-align: center;
        margin: 0 0.2rem;
      }

      .description {
        color: rgba(255, 255, 255, 0.9);
        font-size: 0.95rem;
      }

      .key-combo {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 0.3rem;
      }

      .key-separator {
        color: rgba(255, 255, 255, 0.5);
        font-size: 0.9rem;
      }
    </style>
    <slot id="content">
      ${Fo(t[Yt.HOTKEYS])}
    </slot>
  `}function Fo(t){return`
    <h2>Keyboard Shortcuts</h2>
    <table class="shortcuts-table">${bn(t).map(({keys:i,description:r})=>`
        <tr>
          <td>
            <div class="key-combo">${i.map(({key:o,label:n=o},d)=>d>0?`<span class="key-separator">or</span><span class="key">${n}</span>`:`<span class="key">${n}</span>`).join("")}</div>
          </td>
          <td class="description">${r}</td>
        </tr>
      `).join("")}</table>
  `}var Oi=class extends Ue{constructor(){super(...arguments),Ho(this,ft,e=>{var i;if(!this.open)return;let r=(i=this.shadowRoot)==null?void 0:i.querySelector("#content");if(!r)return;let a=e.composedPath(),o=a[0]===this||a.includes(this),n=a.includes(r);o&&!n&&(this.open=!1)}),Ho(this,_t,e=>{if(!this.open)return;let i=e.shiftKey&&(e.key==="/"||e.key==="?");(e.key==="Escape"||i)&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&(this.open=!1,e.preventDefault(),e.stopPropagation())})}static get observedAttributes(){return[...super.observedAttributes,Yt.HOTKEYS]}get hotkeys(){var e;return(e=D(this,Yt.HOTKEYS))!=null?e:void 0}set hotkeys(e){L(this,Yt.HOTKEYS,e)}connectedCallback(){super.connectedCallback(),this.open&&(this.addEventListener("click",Pe(this,ft)),document.addEventListener("keydown",Pe(this,_t)))}disconnectedCallback(){this.removeEventListener("click",Pe(this,ft)),document.removeEventListener("keydown",Pe(this,_t))}attributeChangedCallback(e,i,r){var a;if(super.attributeChangedCallback(e,i,r),e==="open")this.open?(this.addEventListener("click",Pe(this,ft)),document.addEventListener("keydown",Pe(this,_t))):(this.removeEventListener("click",Pe(this,ft)),document.removeEventListener("keydown",Pe(this,_t)));else if(e===Yt.HOTKEYS&&r!==i){let o=(a=this.shadowRoot)==null?void 0:a.querySelector("#content");o&&(o.innerHTML=Fo(r))}}};ft=new WeakMap;_t=new WeakMap;Oi.getSlotTemplateHTML=An;l.customElements.get("media-keyboard-shortcuts-dialog")||l.customElements.define("media-keyboard-shortcuts-dialog",Oi);var Wo=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},V=(t,e,i)=>(Wo(t,e,"read from private field"),i?i.call(t):e.get(t)),Qt=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Pi=(t,e,i,r)=>(Wo(t,e,"write to private field"),r?r.call(t,i):e.set(t,i),i),gt,bt,xi,Ze,Le,xe,Ni=class{constructor(e,i,{defaultValue:r}={defaultValue:void 0}){Qt(this,Le),Qt(this,gt,void 0),Qt(this,bt,void 0),Qt(this,xi,void 0),Qt(this,Ze,new Set),Pi(this,gt,e),Pi(this,bt,i),Pi(this,xi,new Set(r))}[Symbol.iterator](){return V(this,Le,xe).values()}get length(){return V(this,Le,xe).size}get value(){var e;return(e=[...V(this,Le,xe)].join(" "))!=null?e:""}set value(e){var i;e!==this.value&&(Pi(this,Ze,new Set),this.add(...(i=e?.split(" "))!=null?i:[]))}toString(){return this.value}item(e){return[...V(this,Le,xe)][e]}values(){return V(this,Le,xe).values()}forEach(e,i){V(this,Le,xe).forEach(e,i)}add(...e){var i,r;e.forEach(a=>V(this,Ze).add(a)),!(this.value===""&&!((i=V(this,gt))!=null&&i.hasAttribute(`${V(this,bt)}`)))&&((r=V(this,gt))==null||r.setAttribute(`${V(this,bt)}`,`${this.value}`))}remove(...e){var i;e.forEach(r=>V(this,Ze).delete(r)),(i=V(this,gt))==null||i.setAttribute(`${V(this,bt)}`,`${this.value}`)}contains(e){return V(this,Le,xe).has(e)}toggle(e,i){return typeof i<"u"?i?(this.add(e),!0):(this.remove(e),!1):this.contains(e)?(this.remove(e),!1):(this.add(e),!0)}replace(e,i){return this.remove(e),this.add(i),e===i}};gt=new WeakMap;bt=new WeakMap;xi=new WeakMap;Ze=new WeakMap;Le=new WeakSet;xe=function(){return V(this,Ze).size?V(this,Ze):V(this,xi)};function Bo(t){return t?.map(Tn).join(" ")}function Tn(t){if(t){let{id:e,width:i,height:r}=t;return[e,i,r].filter(a=>a!=null).join(":")}}function $o(t){return t?.map(Sn).join(" ")}function Sn(t){if(t){let{id:e,kind:i,language:r,label:a}=t;return[e,i,r,a].filter(o=>o!=null).join(":")}}function At(t){return typeof t=="number"&&!Number.isNaN(t)&&Number.isFinite(t)}var Hi=t=>new Promise(e=>setTimeout(e,t));var In=(t="")=>t.split(/\s+/),Vo=(t="")=>{let[e,i,r]=t.split(":"),a=r!==void 0?decodeURIComponent(r):void 0;return{kind:e==="cc"?X.CAPTIONS:X.SUBTITLES,language:i,label:a}},yn=(t="",e={})=>In(t).map(i=>{let r=Vo(i);return{...e,...r}}),ea=t=>t?Array.isArray(t)?t.map(e=>typeof e=="string"?Vo(e):e):typeof t=="string"?yn(t):[t]:[],kn=({kind:t,label:e,language:i}={kind:"subtitles"})=>`${t==="captions"?"cc":"sb"}:${i}:${encodeURIComponent(e??"")}`,ta=(t=[])=>Array.prototype.map.call(t,kn).join(" "),wn=(t,e)=>i=>i[t]===e,Ko=t=>{let e=Object.entries(t).map(([i,r])=>wn(i,r));return i=>e.every(r=>r(i))},Je=(t,e=[],i=[])=>{let r=ea(i).map(Ko),a=o=>r.some(n=>n(o));Array.from(e).filter(a).forEach(o=>{o.mode=t})},je=(t,e=()=>!0)=>{if(!t?.textTracks)return[];let i=typeof e=="function"?e:Ko(e);return Array.from(t.textTracks).filter(i)};var qo=t=>{var e;let{media:i,fullscreenElement:r}=t;try{let a=r&&"requestFullscreen"in r?"requestFullscreen":r&&"webkitRequestFullScreen"in r?"webkitRequestFullScreen":void 0;if(a){let o=(e=r[a])==null?void 0:e.call(r);if(o instanceof Promise)return o.catch(()=>{})}else i?.webkitEnterFullscreen?i.webkitEnterFullscreen():i?.requestFullscreen&&i.requestFullscreen()}catch(a){console.error(a)}},Go="exitFullscreen"in H?"exitFullscreen":"webkitExitFullscreen"in H?"webkitExitFullscreen":"webkitCancelFullScreen"in H?"webkitCancelFullScreen":void 0,Yo=t=>{var e;let{documentElement:i}=t;if(Go){let r=(e=i?.[Go])==null?void 0:e.call(i);if(r instanceof Promise)return r.catch(()=>{})}},zt="fullscreenElement"in H?"fullscreenElement":"webkitFullscreenElement"in H?"webkitFullscreenElement":void 0,Mn=t=>{let{documentElement:e,media:i}=t,r=e?.[zt];return!r&&"webkitDisplayingFullscreen"in i&&"webkitPresentationMode"in i&&i.webkitDisplayingFullscreen&&i.webkitPresentationMode===bo.FULLSCREEN?i:r},Qo=t=>{var e;let{media:i,documentElement:r,fullscreenElement:a=i}=t;if(!i||!r)return!1;let o=Mn(t);if(!o)return!1;if(o===a||o===i)return!0;if(o.localName.includes("-")){let n=o.shadowRoot;if(!(zt in n))return ve(o,a);for(;n?.[zt];){if(n[zt]===a)return!0;n=(e=n[zt])==null?void 0:e.shadowRoot}}return!1},Ln="fullscreenEnabled"in H?"fullscreenEnabled":"webkitFullscreenEnabled"in H?"webkitFullscreenEnabled":void 0,zo=t=>{let{documentElement:e,media:i}=t;return!!e?.[Ln]||i&&"webkitSupportsFullscreen"in i};var Fi,ia=()=>{var t,e;return Fi||(Fi=(e=(t=H)==null?void 0:t.createElement)==null?void 0:e.call(t,"video"),Fi)},Xo=async(t=ia())=>{if(!t)return!1;let e=t.volume;t.volume=e/2+.1;let i=new AbortController,r=await Promise.race([Rn(t,i.signal),Dn(t,e)]);return i.abort(),r},Rn=(t,e)=>new Promise(i=>{t.addEventListener("volumechange",()=>i(!0),{signal:e})}),Dn=async(t,e)=>{for(let i=0;i<10;i++){if(t.volume===e)return!1;await Hi(10)}return t.volume!==e},Cn=/.*Version\/.*Safari\/.*/.test(l.navigator.userAgent),ra=(t=ia())=>l.matchMedia("(display-mode: standalone)").matches&&Cn?!1:typeof t?.requestPictureInPicture=="function",aa=(t=ia())=>zo({documentElement:H,media:t}),Zo=aa(),Jo=ra(),jo=!!l.WebKitPlaybackTargetAvailabilityEvent,es=!!l.chrome;var Tt=t=>je(t.media,e=>[X.SUBTITLES,X.CAPTIONS].includes(e.kind)).sort((e,i)=>e.kind>=i.kind?1:-1),oa=t=>je(t.media,e=>e.mode===De.SHOWING&&[X.SUBTITLES,X.CAPTIONS].includes(e.kind)),Wi=(t,e)=>{let i=Tt(t),r=oa(t),a=!!r.length;if(i.length){if(e===!1||a&&e!==!0)Je(De.DISABLED,i,r);else if(e===!0||!a&&e!==!1){let o=i[0],{options:n}=t;if(!n?.noSubtitlesLangPref){let I=l.localStorage.getItem("media-chrome-pref-subtitles-lang"),g=I?[I,...l.navigator.languages]:l.navigator.languages,v=i.filter(h=>g.some(_=>h.language.toLowerCase().startsWith(_.split("-")[0]))).sort((h,_)=>{let E=g.findIndex(A=>h.language.toLowerCase().startsWith(A.split("-")[0])),w=g.findIndex(A=>_.language.toLowerCase().startsWith(A.split("-")[0]));return E-w});v[0]&&(o=v[0])}let{language:d,label:c,kind:b}=o;Je(De.DISABLED,i,r),Je(De.SHOWING,i,[{language:d,label:c,kind:b}])}}},Bi=(t,e)=>t===e?!0:t==null||e==null||typeof t!=typeof e?!1:typeof t=="number"&&Number.isNaN(t)&&Number.isNaN(e)?!0:typeof t!="object"?!1:Array.isArray(t)?On(t,e):Object.entries(t).every(([i,r])=>i in e&&Bi(r,e[i])),On=(t,e)=>{let i=Array.isArray(t),r=Array.isArray(e);return i!==r?!1:i||r?t.length!==e.length?!1:t.every((a,o)=>Bi(a,e[o])):!0};var Un=Object.values(te),$i,Pn=Xo().then(t=>($i=t,$i)),ts=async(...t)=>{await Promise.all(t.filter(e=>e).map(async e=>{if(!("localName"in e&&e instanceof l.HTMLElement))return;let i=e.localName;if(!i.includes("-"))return;let r=l.customElements.get(i);r&&e instanceof r||(await l.customElements.whenDefined(i),l.customElements.upgrade(e))}))},xn=new l.DOMParser,Nn=t=>t&&(xn.parseFromString(t,"text/html").body.textContent||t),St={mediaError:{get(t,e){let{media:i}=t;if(e?.type!=="playing")return i?.error},mediaEvents:["emptied","error","playing"]},mediaErrorCode:{get(t,e){var i;let{media:r}=t;if(e?.type!=="playing")return(i=r?.error)==null?void 0:i.code},mediaEvents:["emptied","error","playing"]},mediaErrorMessage:{get(t,e){var i,r;let{media:a}=t;if(e?.type!=="playing")return(r=(i=a?.error)==null?void 0:i.message)!=null?r:""},mediaEvents:["emptied","error","playing"]},mediaWidth:{get(t){var e;let{media:i}=t;return(e=i?.videoWidth)!=null?e:0},mediaEvents:["resize"]},mediaHeight:{get(t){var e;let{media:i}=t;return(e=i?.videoHeight)!=null?e:0},mediaEvents:["resize"]},mediaPaused:{get(t){var e;let{media:i}=t;return(e=i?.paused)!=null?e:!0},set(t,e){var i;let{media:r}=e;r&&(t?r.pause():(i=r.play())==null||i.catch(()=>{}))},mediaEvents:["play","playing","pause","emptied"]},mediaHasPlayed:{get(t,e){let{media:i}=t;return i?e?e.type==="playing":!i.paused:!1},mediaEvents:["playing","emptied"]},mediaHasSeeked:{get(t,e){let{media:i}=t;return i?e?e.type==="seeking":!!i.seeking:!1},mediaEvents:["seeking","emptied"]},mediaEnded:{get(t){var e;let{media:i}=t;return(e=i?.ended)!=null?e:!1},mediaEvents:["seeked","ended","emptied"]},mediaPlaybackRate:{get(t){var e;let{media:i}=t;return(e=i?.playbackRate)!=null?e:1},set(t,e){let{media:i}=e;i&&Number.isFinite(+t)&&(i.playbackRate=+t)},mediaEvents:["ratechange","loadstart"]},mediaMuted:{get(t){var e;let{media:i}=t;return(e=i?.muted)!=null?e:!1},set(t,e){let{media:i,options:{noMutedPref:r}={}}=e;if(i){i.muted=t;try{let a=l.localStorage.getItem("media-chrome-pref-muted")!==null,o=i.hasAttribute("muted");if(r){a&&l.localStorage.removeItem("media-chrome-pref-muted");return}if(o&&!a)return;l.localStorage.setItem("media-chrome-pref-muted",t?"true":"false")}catch(a){console.debug("Error setting muted pref",a)}}},mediaEvents:["volumechange"],stateOwnersUpdateHandlers:[(t,e)=>{let{options:{noMutedPref:i}}=e,{media:r}=e;if(!(!r||r.muted||i))try{let a=l.localStorage.getItem("media-chrome-pref-muted")==="true";St.mediaMuted.set(a,e),t(a)}catch(a){console.debug("Error getting muted pref",a)}}]},mediaLoop:{get(t){let{media:e}=t;return e?.loop},set(t,e){let{media:i}=e;i&&(i.loop=t)},mediaEvents:["medialooprequest"]},mediaVolume:{get(t){var e;let{media:i}=t;return(e=i?.volume)!=null?e:1},set(t,e){let{media:i,options:{noVolumePref:r}={}}=e;if(i){try{t==null?l.localStorage.removeItem("media-chrome-pref-volume"):!i.hasAttribute("muted")&&!r&&l.localStorage.setItem("media-chrome-pref-volume",t.toString())}catch(a){console.debug("Error setting volume pref",a)}Number.isFinite(+t)&&(i.volume=+t)}},mediaEvents:["volumechange"],stateOwnersUpdateHandlers:[(t,e)=>{let{options:{noVolumePref:i}}=e;if(!i)try{let{media:r}=e;if(!r)return;let a=l.localStorage.getItem("media-chrome-pref-volume");if(a==null)return;St.mediaVolume.set(+a,e),t(+a)}catch(r){console.debug("Error getting volume pref",r)}}]},mediaVolumeLevel:{get(t){let{media:e}=t;return typeof e?.volume>"u"?"high":e.muted||e.volume===0?"off":e.volume<.5?"low":e.volume<.75?"medium":"high"},mediaEvents:["volumechange"]},mediaCurrentTime:{get(t){var e;let{media:i}=t;return(e=i?.currentTime)!=null?e:0},set(t,e){let{media:i}=e;!i||!At(t)||(i.currentTime=t)},mediaEvents:["timeupdate","loadedmetadata","seeking"]},mediaDuration:{get(t){let{media:e,options:{defaultDuration:i}={}}=t;return i&&(!e||!e.duration||Number.isNaN(e.duration)||!Number.isFinite(e.duration))?i:Number.isFinite(e?.duration)?e.duration:Number.NaN},mediaEvents:["durationchange","loadedmetadata","emptied"]},mediaLoading:{get(t){let{media:e}=t;return e?.readyState<3},mediaEvents:["waiting","playing","emptied"]},mediaSeekable:{get(t){var e;let{media:i}=t;if(!((e=i?.seekable)!=null&&e.length))return;let r=i.seekable.start(0),a=i.seekable.end(i.seekable.length-1);if(!(!r&&!a))return[Number(r.toFixed(3)),Number(a.toFixed(3))]},mediaEvents:["loadedmetadata","emptied","progress","seekablechange"]},mediaBuffered:{get(t){var e;let{media:i}=t,r=(e=i?.buffered)!=null?e:[];return Array.from(r).map((a,o)=>[Number(r.start(o).toFixed(3)),Number(r.end(o).toFixed(3))])},mediaEvents:["progress","emptied"]},mediaStreamType:{get(t){let{media:e,options:{defaultStreamType:i}={}}=t,r=[te.LIVE,te.ON_DEMAND].includes(i)?i:void 0;if(!e)return r;let{streamType:a}=e;if(Un.includes(a))return a===te.UNKNOWN?r:a;let o=e.duration;return o===1/0?te.LIVE:Number.isFinite(o)?te.ON_DEMAND:r},mediaEvents:["emptied","durationchange","loadedmetadata","streamtypechange"]},mediaTargetLiveWindow:{get(t){let{media:e}=t;if(!e)return Number.NaN;let{targetLiveWindow:i}=e,r=St.mediaStreamType.get(t);return(i==null||Number.isNaN(i))&&r===te.LIVE?0:i},mediaEvents:["emptied","durationchange","loadedmetadata","streamtypechange","targetlivewindowchange"]},mediaTimeIsLive:{get(t){let{media:e,options:{liveEdgeOffset:i=10}={}}=t;if(!e)return!1;if(typeof e.liveEdgeStart=="number")return Number.isNaN(e.liveEdgeStart)?!1:e.currentTime>=e.liveEdgeStart;if(!(St.mediaStreamType.get(t)===te.LIVE))return!1;let a=e.seekable;if(!a)return!0;if(!a.length)return!1;let o=a.end(a.length-1)-i;return e.currentTime>=o},mediaEvents:["playing","timeupdate","progress","waiting","emptied"]},mediaSubtitlesList:{get(t){return Tt(t).map(({kind:e,label:i,language:r})=>({kind:e,label:i,language:r}))},mediaEvents:["loadstart"],textTracksEvents:["addtrack","removetrack"]},mediaSubtitlesShowing:{get(t){return oa(t).map(({kind:e,label:i,language:r})=>({kind:e,label:i,language:r}))},mediaEvents:["loadstart"],textTracksEvents:["addtrack","removetrack","change"],stateOwnersUpdateHandlers:[(t,e)=>{var i,r;let{media:a,options:o}=e;if(!a)return;let n=d=>{var c;!o.defaultSubtitles||d&&![X.CAPTIONS,X.SUBTITLES].includes((c=d?.track)==null?void 0:c.kind)||Wi(e,!0)};return a.addEventListener("loadstart",n),(i=a.textTracks)==null||i.addEventListener("addtrack",n),(r=a.textTracks)==null||r.addEventListener("removetrack",n),()=>{var d,c;a.removeEventListener("loadstart",n),(d=a.textTracks)==null||d.removeEventListener("addtrack",n),(c=a.textTracks)==null||c.removeEventListener("removetrack",n)}}]},mediaChaptersCues:{get(t){var e;let{media:i}=t;if(!i)return[];let[r]=je(i,{kind:X.CHAPTERS});return Array.from((e=r?.cues)!=null?e:[]).map(({text:a,startTime:o,endTime:n})=>({text:Nn(a),startTime:o,endTime:n}))},mediaEvents:["loadstart","loadedmetadata"],textTracksEvents:["addtrack","removetrack","change"],stateOwnersUpdateHandlers:[(t,e)=>{var i;let{media:r}=e;if(!r)return;let a=r.querySelector('track[kind="chapters"][default][src]'),o=(i=r.shadowRoot)==null?void 0:i.querySelector(':is(video,audio) > track[kind="chapters"][default][src]');return a?.addEventListener("load",t),o?.addEventListener("load",t),()=>{a?.removeEventListener("load",t),o?.removeEventListener("load",t)}}]},mediaIsPip:{get(t){var e,i;let{media:r,documentElement:a}=t;if(!r||!a||!a.pictureInPictureElement)return!1;if(a.pictureInPictureElement===r)return!0;if(a.pictureInPictureElement instanceof HTMLMediaElement)return(e=r.localName)!=null&&e.includes("-")?ve(r,a.pictureInPictureElement):!1;if(a.pictureInPictureElement.localName.includes("-")){let o=a.pictureInPictureElement.shadowRoot;for(;o?.pictureInPictureElement;){if(o.pictureInPictureElement===r)return!0;o=(i=o.pictureInPictureElement)==null?void 0:i.shadowRoot}}return!1},set(t,e){let{media:i}=e;if(i)if(t){if(!H.pictureInPictureEnabled){console.warn("MediaChrome: Picture-in-picture is not enabled");return}if(!i.requestPictureInPicture){console.warn("MediaChrome: The current media does not support picture-in-picture");return}let r=()=>{console.warn("MediaChrome: The media is not ready for picture-in-picture. It must have a readyState > 0.")};i.requestPictureInPicture().catch(a=>{if(a.code===11){if(!i.src){console.warn("MediaChrome: The media is not ready for picture-in-picture. It must have a src set.");return}if(i.readyState===0&&i.preload==="none"){let o=()=>{i.removeEventListener("loadedmetadata",n),i.preload="none"},n=()=>{i.requestPictureInPicture().catch(r),o()};i.addEventListener("loadedmetadata",n),i.preload="metadata",setTimeout(()=>{i.readyState===0&&r(),o()},1e3)}else throw a}else throw a})}else H.pictureInPictureElement&&H.exitPictureInPicture()},mediaEvents:["enterpictureinpicture","leavepictureinpicture"]},mediaRenditionList:{get(t){var e;let{media:i}=t;return[...(e=i?.videoRenditions)!=null?e:[]].map(r=>({...r}))},mediaEvents:["emptied","loadstart"],videoRenditionsEvents:["addrendition","removerendition"]},mediaRenditionSelected:{get(t){var e,i,r;let{media:a}=t;return(r=(i=a?.videoRenditions)==null?void 0:i[(e=a.videoRenditions)==null?void 0:e.selectedIndex])==null?void 0:r.id},set(t,e){let{media:i}=e;if(!i?.videoRenditions){console.warn("MediaController: Rendition selection not supported by this media.");return}let r=t,a=Array.prototype.findIndex.call(i.videoRenditions,o=>o.id==r);i.videoRenditions.selectedIndex!=a&&(i.videoRenditions.selectedIndex=a)},mediaEvents:["emptied"],videoRenditionsEvents:["addrendition","removerendition","change"]},mediaAudioTrackList:{get(t){var e;let{media:i}=t;return[...(e=i?.audioTracks)!=null?e:[]]},mediaEvents:["emptied","loadstart"],audioTracksEvents:["addtrack","removetrack"]},mediaAudioTrackEnabled:{get(t){var e,i;let{media:r}=t;return(i=[...(e=r?.audioTracks)!=null?e:[]].find(a=>a.enabled))==null?void 0:i.id},set(t,e){let{media:i}=e;if(!i?.audioTracks){console.warn("MediaChrome: Audio track selection not supported by this media.");return}let r=t;for(let a of i.audioTracks)a.enabled=r==a.id},mediaEvents:["emptied"],audioTracksEvents:["addtrack","removetrack","change"]},mediaIsFullscreen:{get(t){return Qo(t)},set(t,e,i){var r,a;t?(qo(e),i.detail&&!((r=e.media)!=null&&r.inert)&&((a=e.media)==null||a.focus())):Yo(e)},rootEvents:["fullscreenchange","webkitfullscreenchange"],mediaEvents:["webkitbeginfullscreen","webkitendfullscreen","webkitpresentationmodechanged"]},mediaIsCasting:{get(t){var e;let{media:i}=t;return!i?.remote||((e=i.remote)==null?void 0:e.state)==="disconnected"?!1:i.remote.state==="connected"},set(t,e){var i,r;let{media:a}=e;if(a&&!(t&&((i=a.remote)==null?void 0:i.state)!=="disconnected")&&!(!t&&((r=a.remote)==null?void 0:r.state)!=="connected")){if(typeof a.remote.prompt!="function"){console.warn("MediaChrome: Casting is not supported in this environment");return}a.remote.prompt().catch(()=>{})}},remoteEvents:["connect","connecting","disconnect"]},mediaIsAirplaying:{get(){return!1},set(t,e){let{media:i}=e;if(i){if(!(i.webkitShowPlaybackTargetPicker&&l.WebKitPlaybackTargetAvailabilityEvent)){console.error("MediaChrome: received a request to select AirPlay but AirPlay is not supported in this environment");return}i.webkitShowPlaybackTargetPicker()}},mediaEvents:["webkitcurrentplaybacktargetiswirelesschanged"]},mediaFullscreenUnavailable:{get(t){let{media:e}=t;if(!Zo||!aa(e))return Z.UNSUPPORTED}},mediaPipUnavailable:{get(t){let{media:e}=t;if(!Jo||!ra(e))return Z.UNSUPPORTED;if(e?.disablePictureInPicture)return Z.UNAVAILABLE}},mediaVolumeUnavailable:{get(t){let{media:e}=t;if($i===!1||e?.volume==null)return Z.UNSUPPORTED},stateOwnersUpdateHandlers:[t=>{$i==null&&Pn.then(e=>t(e?void 0:Z.UNSUPPORTED))}]},mediaCastUnavailable:{get(t,{availability:e="not-available"}={}){var i;let{media:r}=t;if(!es||!((i=r?.remote)!=null&&i.state))return Z.UNSUPPORTED;if(!(e==null||e==="available"))return Z.UNAVAILABLE},stateOwnersUpdateHandlers:[(t,e)=>{var i;let{media:r}=e;return r?(r.disableRemotePlayback||r.hasAttribute("disableremoteplayback")||(i=r?.remote)==null||i.watchAvailability(o=>{t({availability:o?"available":"not-available"})}).catch(o=>{o.name==="NotSupportedError"?t({availability:null}):t({availability:"not-available"})}),()=>{var o;(o=r?.remote)==null||o.cancelWatchAvailability().catch(()=>{})}):void 0}]},mediaAirplayUnavailable:{get(t,e){if(!jo)return Z.UNSUPPORTED;if(e?.availability==="not-available")return Z.UNAVAILABLE},mediaEvents:["webkitplaybacktargetavailabilitychanged"],stateOwnersUpdateHandlers:[(t,e)=>{var i;let{media:r}=e;return r?(r.disableRemotePlayback||r.hasAttribute("disableremoteplayback")||(i=r?.remote)==null||i.watchAvailability(o=>{t({availability:o?"available":"not-available"})}).catch(o=>{o.name==="NotSupportedError"?t({availability:null}):t({availability:"not-available"})}),()=>{var o;(o=r?.remote)==null||o.cancelWatchAvailability().catch(()=>{})}):void 0}]},mediaRenditionUnavailable:{get(t){var e;let{media:i}=t;if(!i?.videoRenditions)return Z.UNSUPPORTED;if(!((e=i.videoRenditions)!=null&&e.length))return Z.UNAVAILABLE},mediaEvents:["emptied","loadstart"],videoRenditionsEvents:["addrendition","removerendition"]},mediaAudioTrackUnavailable:{get(t){var e,i;let{media:r}=t;if(!r?.audioTracks)return Z.UNSUPPORTED;if(((i=(e=r.audioTracks)==null?void 0:e.length)!=null?i:0)<=1)return Z.UNAVAILABLE},mediaEvents:["emptied","loadstart"],audioTracksEvents:["addtrack","removetrack"]},mediaLang:{get(t){let{options:{mediaLang:e}={}}=t;return e??"en"}}};var is={[m.MEDIA_PREVIEW_REQUEST](t,e,{detail:i}){var r,a,o;let{media:n}=e,d=i??void 0,c,b;if(n&&d!=null){let[h]=je(n,{kind:X.METADATA,label:"thumbnails"}),_=Array.prototype.find.call((r=h?.cues)!=null?r:[],(E,w,A)=>w===0?E.endTime>d:w===A.length-1?E.startTime<=d:E.startTime<=d&&E.endTime>d);if(_){let E=/'^(?:[a-z]+:)?\/\//i.test(_.text)||(a=n?.querySelector('track[label="thumbnails"]'))==null?void 0:a.src,w=new URL(_.text,E);b=new URLSearchParams(w.hash).get("#xywh").split(",").map(Y=>+Y),c=w.href}}let I=t.mediaDuration.get(e),v=(o=t.mediaChaptersCues.get(e).find((h,_,E)=>_===E.length-1&&I===h.endTime?h.startTime<=d&&h.endTime>=d:h.startTime<=d&&h.endTime>d))==null?void 0:o.text;return i!=null&&v==null&&(v=""),{mediaPreviewTime:d,mediaPreviewImage:c,mediaPreviewCoords:b,mediaPreviewChapter:v}},[m.MEDIA_PAUSE_REQUEST](t,e){t["mediaPaused"].set(!0,e)},[m.MEDIA_PLAY_REQUEST](t,e){var i,r,a,o;let n="mediaPaused",c=t.mediaStreamType.get(e)===te.LIVE,b=!((i=e.options)!=null&&i.noAutoSeekToLive),I=t.mediaTargetLiveWindow.get(e)>0;if(c&&b&&!I){let g=(r=t.mediaSeekable.get(e))==null?void 0:r[1];if(g){let v=(o=(a=e.options)==null?void 0:a.seekToLiveOffset)!=null?o:0,h=g-v;t.mediaCurrentTime.set(h,e)}}t[n].set(!1,e)},[m.MEDIA_PLAYBACK_RATE_REQUEST](t,e,{detail:i}){let r="mediaPlaybackRate",a=i;t[r].set(a,e)},[m.MEDIA_MUTE_REQUEST](t,e){t["mediaMuted"].set(!0,e)},[m.MEDIA_UNMUTE_REQUEST](t,e){let i="mediaMuted";t.mediaVolume.get(e)||t.mediaVolume.set(.25,e),t[i].set(!1,e)},[m.MEDIA_LOOP_REQUEST](t,e,{detail:i}){let r="mediaLoop",a=!!i;return t[r].set(a,e),{mediaLoop:a}},[m.MEDIA_VOLUME_REQUEST](t,e,{detail:i}){let r="mediaVolume",a=i;a&&t.mediaMuted.get(e)&&t.mediaMuted.set(!1,e),t[r].set(a,e)},[m.MEDIA_SEEK_REQUEST](t,e,{detail:i}){let r="mediaCurrentTime",a=i;t[r].set(a,e)},[m.MEDIA_SEEK_TO_LIVE_REQUEST](t,e){var i,r,a;let o="mediaCurrentTime",n=(i=t.mediaSeekable.get(e))==null?void 0:i[1];if(Number.isNaN(Number(n)))return;let d=(a=(r=e.options)==null?void 0:r.seekToLiveOffset)!=null?a:0,c=n-d;t[o].set(c,e)},[m.MEDIA_SHOW_SUBTITLES_REQUEST](t,e,{detail:i}){var r;let{options:a}=e,o=Tt(e),n=ea(i),d=(r=n[0])==null?void 0:r.language;d&&!a.noSubtitlesLangPref&&l.localStorage.setItem("media-chrome-pref-subtitles-lang",d),Je(De.SHOWING,o,n)},[m.MEDIA_DISABLE_SUBTITLES_REQUEST](t,e,{detail:i}){let r=Tt(e),a=i??[];Je(De.DISABLED,r,a)},[m.MEDIA_TOGGLE_SUBTITLES_REQUEST](t,e,{detail:i}){Wi(e,i)},[m.MEDIA_RENDITION_REQUEST](t,e,{detail:i}){let r="mediaRenditionSelected",a=i;t[r].set(a,e)},[m.MEDIA_AUDIO_TRACK_REQUEST](t,e,{detail:i}){let r="mediaAudioTrackEnabled",a=i;t[r].set(a,e)},[m.MEDIA_ENTER_PIP_REQUEST](t,e){let i="mediaIsPip";t.mediaIsFullscreen.get(e)&&t.mediaIsFullscreen.set(!1,e),t[i].set(!0,e)},[m.MEDIA_EXIT_PIP_REQUEST](t,e){t["mediaIsPip"].set(!1,e)},[m.MEDIA_ENTER_FULLSCREEN_REQUEST](t,e,i){let r="mediaIsFullscreen";t.mediaIsPip.get(e)&&t.mediaIsPip.set(!1,e),t[r].set(!0,e,i)},[m.MEDIA_EXIT_FULLSCREEN_REQUEST](t,e){t["mediaIsFullscreen"].set(!1,e)},[m.MEDIA_ENTER_CAST_REQUEST](t,e){let i="mediaIsCasting";t.mediaIsFullscreen.get(e)&&t.mediaIsFullscreen.set(!1,e),t[i].set(!0,e)},[m.MEDIA_EXIT_CAST_REQUEST](t,e){t["mediaIsCasting"].set(!1,e)},[m.MEDIA_AIRPLAY_REQUEST](t,e){t["mediaIsAirplaying"].set(!0,e)}};var rs=({media:t,fullscreenElement:e,documentElement:i,stateMediator:r=St,requestMap:a=is,options:o={},monitorStateOwnersOnlyWithSubscriptions:n=!0})=>{let d=[],c={options:{...o}},b=Object.freeze({mediaPreviewTime:void 0,mediaPreviewImage:void 0,mediaPreviewCoords:void 0,mediaPreviewChapter:void 0}),I=E=>{E!=null&&(Bi(E,b)||(b=Object.freeze({...b,...E}),d.forEach(w=>w(b))))},g=()=>{let E=Object.entries(r).reduce((w,[A,{get:Y}])=>(w[A]=Y(c),w),{});I(E)},v={},h,_=async(E,w)=>{var A,Y,xt,Nt,nt,ke,we,Ht,Ge,$a,Va,Ka,Ga,qa,Ya,Qa;let Ys=!!h;if(h={...c,...h??{},...E},Ys)return;await ts(...Object.values(E));let lt=d.length>0&&w===0&&n,za=c.media!==h.media,Xa=((A=c.media)==null?void 0:A.textTracks)!==((Y=h.media)==null?void 0:Y.textTracks),Za=((xt=c.media)==null?void 0:xt.videoRenditions)!==((Nt=h.media)==null?void 0:Nt.videoRenditions),Ja=((nt=c.media)==null?void 0:nt.audioTracks)!==((ke=h.media)==null?void 0:ke.audioTracks),ja=((we=c.media)==null?void 0:we.remote)!==((Ht=h.media)==null?void 0:Ht.remote),eo=c.documentElement!==h.documentElement,to=!!c.media&&(za||lt),io=!!((Ge=c.media)!=null&&Ge.textTracks)&&(Xa||lt),ro=!!(($a=c.media)!=null&&$a.videoRenditions)&&(Za||lt),ao=!!((Va=c.media)!=null&&Va.audioTracks)&&(Ja||lt),oo=!!((Ka=c.media)!=null&&Ka.remote)&&(ja||lt),so=!!c.documentElement&&(eo||lt),Ur=to||io||ro||ao||oo||so,dt=d.length===0&&w===1&&n,no=!!h.media&&(za||dt),lo=!!((Ga=h.media)!=null&&Ga.textTracks)&&(Xa||dt),co=!!((qa=h.media)!=null&&qa.videoRenditions)&&(Za||dt),uo=!!((Ya=h.media)!=null&&Ya.audioTracks)&&(Ja||dt),ho=!!((Qa=h.media)!=null&&Qa.remote)&&(ja||dt),mo=!!h.documentElement&&(eo||dt),po=no||lo||co||uo||ho||mo;if(!(Ur||po)){Object.entries(h).forEach(([R,Ft])=>{c[R]=Ft}),g(),h=void 0;return}Object.entries(r).forEach(([R,{get:Ft,mediaEvents:Qs=[],textTracksEvents:zs=[],videoRenditionsEvents:Xs=[],audioTracksEvents:Zs=[],remoteEvents:Js=[],rootEvents:js=[],stateOwnersUpdateHandlers:en=[]}])=>{v[R]||(v[R]={});let ee=U=>{let N=Ft(c,U);I({[R]:N})},$;$=v[R].mediaEvents,Qs.forEach(U=>{$&&to&&(c.media.removeEventListener(U,$),v[R].mediaEvents=void 0),no&&(h.media.addEventListener(U,ee),v[R].mediaEvents=ee)}),$=v[R].textTracksEvents,zs.forEach(U=>{var N,le;$&&io&&((N=c.media.textTracks)==null||N.removeEventListener(U,$),v[R].textTracksEvents=void 0),lo&&((le=h.media.textTracks)==null||le.addEventListener(U,ee),v[R].textTracksEvents=ee)}),$=v[R].videoRenditionsEvents,Xs.forEach(U=>{var N,le;$&&ro&&((N=c.media.videoRenditions)==null||N.removeEventListener(U,$),v[R].videoRenditionsEvents=void 0),co&&((le=h.media.videoRenditions)==null||le.addEventListener(U,ee),v[R].videoRenditionsEvents=ee)}),$=v[R].audioTracksEvents,Zs.forEach(U=>{var N,le;$&&ao&&((N=c.media.audioTracks)==null||N.removeEventListener(U,$),v[R].audioTracksEvents=void 0),uo&&((le=h.media.audioTracks)==null||le.addEventListener(U,ee),v[R].audioTracksEvents=ee)}),$=v[R].remoteEvents,Js.forEach(U=>{var N,le;$&&oo&&((N=c.media.remote)==null||N.removeEventListener(U,$),v[R].remoteEvents=void 0),ho&&((le=h.media.remote)==null||le.addEventListener(U,ee),v[R].remoteEvents=ee)}),$=v[R].rootEvents,js.forEach(U=>{$&&so&&(c.documentElement.removeEventListener(U,$),v[R].rootEvents=void 0),mo&&(h.documentElement.addEventListener(U,ee),v[R].rootEvents=ee)});let fi=v[R].stateOwnersUpdateHandlers;if(fi&&Ur&&(Array.isArray(fi)?fi:[fi]).forEach(N=>{typeof N=="function"&&N()}),po){let U=en.map(N=>N(ee,h)).filter(N=>typeof N=="function");v[R].stateOwnersUpdateHandlers=U.length===1?U[0]:U}else Ur&&(v[R].stateOwnersUpdateHandlers=void 0)}),Object.entries(h).forEach(([R,Ft])=>{c[R]=Ft}),g(),h=void 0};return _({media:t,fullscreenElement:e,documentElement:i,options:o}),{dispatch(E){let{type:w,detail:A}=E;if(a[w]&&b.mediaErrorCode==null){I(a[w](r,c,E));return}w==="mediaelementchangerequest"?_({media:A}):w==="fullscreenelementchangerequest"?_({fullscreenElement:A}):w==="documentelementchangerequest"?_({documentElement:A}):w==="optionschangerequest"&&(Object.entries(A??{}).forEach(([Y,xt])=>{c.options[Y]=xt}),g())},getState(){return b},subscribe(E){return _({},d.length+1),d.push(E),E(b),()=>{let w=d.indexOf(E);w>=0&&(_({},d.length-1),d.splice(w,1))}}}};var ua=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},p=(t,e,i)=>(ua(t,e,"read from private field"),i?i.call(t):e.get(t)),ie=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},he=(t,e,i,r)=>(ua(t,e,"write to private field"),r?r.call(t,i):e.set(t,i),i),Ne=(t,e,i)=>(ua(t,e,"access private method"),i),Re,Xt,M,re,Zt,fe,Vi,Jt,Ki,sa,tt,Gi,na,jt,qi,la,cs,us=["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Enter"," ","f","m","k","c","l","j",">","<","p"],as=10,os=.025,ss=.25,Hn=.25,Fn=2,u={DEFAULT_SUBTITLES:"defaultsubtitles",DEFAULT_STREAM_TYPE:"defaultstreamtype",DEFAULT_DURATION:"defaultduration",FULLSCREEN_ELEMENT:"fullscreenelement",HOTKEYS:"hotkeys",KEYBOARD_BACKWARD_SEEK_OFFSET:"keyboardbackwardseekoffset",KEYBOARD_FORWARD_SEEK_OFFSET:"keyboardforwardseekoffset",KEYBOARD_DOWN_VOLUME_STEP:"keyboarddownvolumestep",KEYBOARD_UP_VOLUME_STEP:"keyboardupvolumestep",KEYS_USED:"keysused",LANG:"lang",LOOP:"loop",LIVE_EDGE_OFFSET:"liveedgeoffset",NO_AUTO_SEEK_TO_LIVE:"noautoseektolive",NO_DEFAULT_STORE:"nodefaultstore",NO_HOTKEYS:"nohotkeys",NO_MUTED_PREF:"nomutedpref",NO_SUBTITLES_LANG_PREF:"nosubtitleslangpref",NO_VOLUME_PREF:"novolumepref",SEEK_TO_LIVE_OFFSET:"seektoliveoffset"},da=class extends Ye{constructor(){super(),ie(this,Ki),ie(this,Gi),ie(this,jt),ie(this,la),this.mediaStateReceivers=[],this.associatedElementSubscriptions=new Map,ie(this,Re,new Ni(this,u.HOTKEYS)),ie(this,Xt,void 0),ie(this,M,void 0),ie(this,re,null),ie(this,Zt,void 0),ie(this,fe,void 0),ie(this,Vi,i=>{var r;(r=p(this,M))==null||r.dispatch(i)}),ie(this,Jt,void 0),ie(this,tt,i=>{let{key:r,shiftKey:a}=i;if(!(a&&(r==="/"||r==="?")||us.includes(r))){this.removeEventListener("keyup",p(this,tt));return}this.keyboardShortcutHandler(i)}),this.associateElement(this);let e={};he(this,Zt,i=>{Object.entries(i).forEach(([r,a])=>{if(r in e&&e[r]===a)return;this.propagateMediaState(r,a);let o=r.toLowerCase(),n=new l.CustomEvent(go[o],{composed:!0,detail:a});this.dispatchEvent(n)}),e=i})}static get observedAttributes(){return super.observedAttributes.concat(u.NO_HOTKEYS,u.HOTKEYS,u.DEFAULT_STREAM_TYPE,u.DEFAULT_SUBTITLES,u.DEFAULT_DURATION,u.NO_MUTED_PREF,u.NO_VOLUME_PREF,u.LANG,u.LOOP,u.LIVE_EDGE_OFFSET,u.SEEK_TO_LIVE_OFFSET,u.NO_AUTO_SEEK_TO_LIVE)}get mediaStore(){return p(this,M)}set mediaStore(e){var i,r;if(p(this,M)&&((i=p(this,fe))==null||i.call(this),he(this,fe,void 0)),he(this,M,e),!p(this,M)&&!this.hasAttribute(u.NO_DEFAULT_STORE)){Ne(this,Ki,sa).call(this);return}he(this,fe,(r=p(this,M))==null?void 0:r.subscribe(p(this,Zt)))}get fullscreenElement(){var e;return(e=p(this,Xt))!=null?e:this}set fullscreenElement(e){var i;this.hasAttribute(u.FULLSCREEN_ELEMENT)&&this.removeAttribute(u.FULLSCREEN_ELEMENT),he(this,Xt,e),(i=p(this,M))==null||i.dispatch({type:"fullscreenelementchangerequest",detail:this.fullscreenElement})}get defaultSubtitles(){return T(this,u.DEFAULT_SUBTITLES)}set defaultSubtitles(e){S(this,u.DEFAULT_SUBTITLES,e)}get defaultStreamType(){return D(this,u.DEFAULT_STREAM_TYPE)}set defaultStreamType(e){L(this,u.DEFAULT_STREAM_TYPE,e)}get defaultDuration(){return J(this,u.DEFAULT_DURATION)}set defaultDuration(e){j(this,u.DEFAULT_DURATION,e)}get noHotkeys(){return T(this,u.NO_HOTKEYS)}set noHotkeys(e){S(this,u.NO_HOTKEYS,e)}get keysUsed(){return D(this,u.KEYS_USED)}set keysUsed(e){L(this,u.KEYS_USED,e)}get liveEdgeOffset(){return J(this,u.LIVE_EDGE_OFFSET)}set liveEdgeOffset(e){j(this,u.LIVE_EDGE_OFFSET,e)}get noAutoSeekToLive(){return T(this,u.NO_AUTO_SEEK_TO_LIVE)}set noAutoSeekToLive(e){S(this,u.NO_AUTO_SEEK_TO_LIVE,e)}get noVolumePref(){return T(this,u.NO_VOLUME_PREF)}set noVolumePref(e){S(this,u.NO_VOLUME_PREF,e)}get noMutedPref(){return T(this,u.NO_MUTED_PREF)}set noMutedPref(e){S(this,u.NO_MUTED_PREF,e)}get noSubtitlesLangPref(){return T(this,u.NO_SUBTITLES_LANG_PREF)}set noSubtitlesLangPref(e){S(this,u.NO_SUBTITLES_LANG_PREF,e)}get noDefaultStore(){return T(this,u.NO_DEFAULT_STORE)}set noDefaultStore(e){S(this,u.NO_DEFAULT_STORE,e)}get resolvedLang(){return Lo()}attributeChangedCallback(e,i,r){var a,o,n,d,c,b,I,g,v,h,_,E;if(super.attributeChangedCallback(e,i,r),e===u.NO_HOTKEYS)r!==i&&r===""?(this.hasAttribute(u.HOTKEYS)&&console.warn("Media Chrome: Both `hotkeys` and `nohotkeys` have been set. All hotkeys will be disabled."),this.disableHotkeys()):r!==i&&r===null&&this.enableHotkeys(),Ne(this,jt,qi).call(this);else if(e===u.HOTKEYS)p(this,Re).value=r,Ne(this,jt,qi).call(this);else if(e===u.DEFAULT_SUBTITLES&&r!==i)(a=p(this,M))==null||a.dispatch({type:"optionschangerequest",detail:{defaultSubtitles:this.hasAttribute(u.DEFAULT_SUBTITLES)}});else if(e===u.DEFAULT_STREAM_TYPE)(n=p(this,M))==null||n.dispatch({type:"optionschangerequest",detail:{defaultStreamType:(o=this.getAttribute(u.DEFAULT_STREAM_TYPE))!=null?o:void 0}});else if(e===u.LIVE_EDGE_OFFSET&&r!==i)(d=p(this,M))==null||d.dispatch({type:"optionschangerequest",detail:{liveEdgeOffset:this.hasAttribute(u.LIVE_EDGE_OFFSET)?+this.getAttribute(u.LIVE_EDGE_OFFSET):void 0,seekToLiveOffset:this.hasAttribute(u.SEEK_TO_LIVE_OFFSET)?+this.getAttribute(u.SEEK_TO_LIVE_OFFSET):this.hasAttribute(u.LIVE_EDGE_OFFSET)?+this.getAttribute(u.LIVE_EDGE_OFFSET):void 0}});else if(e===u.SEEK_TO_LIVE_OFFSET&&r!==i)(c=p(this,M))==null||c.dispatch({type:"optionschangerequest",detail:{seekToLiveOffset:this.hasAttribute(u.SEEK_TO_LIVE_OFFSET)?+this.getAttribute(u.SEEK_TO_LIVE_OFFSET):this.hasAttribute(u.LIVE_EDGE_OFFSET)?+this.getAttribute(u.LIVE_EDGE_OFFSET):void 0}});else if(e===u.NO_AUTO_SEEK_TO_LIVE)(b=p(this,M))==null||b.dispatch({type:"optionschangerequest",detail:{noAutoSeekToLive:this.hasAttribute(u.NO_AUTO_SEEK_TO_LIVE)}});else if(e===u.FULLSCREEN_ELEMENT){let w=r?(I=this.getRootNode())==null?void 0:I.getElementById(r):void 0;he(this,Xt,w),(g=p(this,M))==null||g.dispatch({type:"fullscreenelementchangerequest",detail:this.fullscreenElement})}else e===u.LANG&&r!==i?(Mo(r),(v=p(this,M))==null||v.dispatch({type:"optionschangerequest",detail:{mediaLang:r}})):e===u.LOOP&&r!==i?(h=p(this,M))==null||h.dispatch({type:m.MEDIA_LOOP_REQUEST,detail:r!=null}):e===u.NO_VOLUME_PREF&&r!==i?(_=p(this,M))==null||_.dispatch({type:"optionschangerequest",detail:{noVolumePref:this.hasAttribute(u.NO_VOLUME_PREF)}}):e===u.NO_MUTED_PREF&&r!==i&&((E=p(this,M))==null||E.dispatch({type:"optionschangerequest",detail:{noMutedPref:this.hasAttribute(u.NO_MUTED_PREF)}}))}connectedCallback(){var e,i,r;this.associateElement(this),!p(this,M)&&!this.hasAttribute(u.NO_DEFAULT_STORE)&&Ne(this,Ki,sa).call(this),(e=p(this,M))==null||e.dispatch({type:"documentelementchangerequest",detail:H}),(i=p(this,M))==null||i.dispatch({type:"fullscreenelementchangerequest",detail:this.fullscreenElement}),super.connectedCallback(),p(this,M)&&!p(this,fe)&&he(this,fe,(r=p(this,M))==null?void 0:r.subscribe(p(this,Zt))),p(this,Jt)!==void 0&&p(this,M)&&this.media&&setTimeout(()=>{var a,o,n;(o=(a=this.media)==null?void 0:a.textTracks)!=null&&o.length&&((n=p(this,M))==null||n.dispatch({type:m.MEDIA_TOGGLE_SUBTITLES_REQUEST,detail:p(this,Jt)}))},0),this.hasAttribute(u.NO_HOTKEYS)?this.disableHotkeys():this.enableHotkeys()}disconnectedCallback(){var e,i,r,a,o,n;if((e=super.disconnectedCallback)==null||e.call(this),this.disableHotkeys(),p(this,M)){let d=p(this,M).getState();he(this,Jt,!!((i=d.mediaSubtitlesShowing)!=null&&i.length)),(r=p(this,M))==null||r.dispatch({type:"fullscreenelementchangerequest",detail:void 0}),(a=p(this,M))==null||a.dispatch({type:"documentelementchangerequest",detail:void 0}),(o=p(this,M))==null||o.dispatch({type:m.MEDIA_TOGGLE_SUBTITLES_REQUEST,detail:!1})}p(this,fe)&&((n=p(this,fe))==null||n.call(this),he(this,fe,void 0)),this.unassociateElement(this),p(this,re)&&(p(this,re).remove(),he(this,re,null))}mediaSetCallback(e){var i;super.mediaSetCallback(e),(i=p(this,M))==null||i.dispatch({type:"mediaelementchangerequest",detail:e}),e.hasAttribute("tabindex")||(e.tabIndex=-1)}mediaUnsetCallback(e){var i;super.mediaUnsetCallback(e),(i=p(this,M))==null||i.dispatch({type:"mediaelementchangerequest",detail:void 0})}propagateMediaState(e,i){ds(this.mediaStateReceivers,e,i)}associateElement(e){if(!e)return;let{associatedElementSubscriptions:i}=this;if(i.has(e))return;let r=this.registerMediaStateReceiver.bind(this),a=this.unregisterMediaStateReceiver.bind(this),o=Gn(e,r,a);Object.values(m).forEach(n=>{e.addEventListener(n,p(this,Vi))}),i.set(e,o)}unassociateElement(e){if(!e)return;let{associatedElementSubscriptions:i}=this;if(!i.has(e))return;i.get(e)(),i.delete(e),Object.values(m).forEach(a=>{e.removeEventListener(a,p(this,Vi))})}registerMediaStateReceiver(e){if(!e)return;let i=this.mediaStateReceivers;i.indexOf(e)>-1||(i.push(e),p(this,M)&&Object.entries(p(this,M).getState()).forEach(([a,o])=>{ds([e],a,o)}))}unregisterMediaStateReceiver(e){let i=this.mediaStateReceivers,r=i.indexOf(e);r<0||i.splice(r,1)}enableHotkeys(){this.addEventListener("keydown",Ne(this,Gi,na))}disableHotkeys(){this.removeEventListener("keydown",Ne(this,Gi,na)),this.removeEventListener("keyup",p(this,tt))}get hotkeys(){return p(this,Re)}set hotkeys(e){L(this,u.HOTKEYS,e)}keyboardShortcutHandler(e){var i,r,a,o,n,d,c,b,I;let g=e.target;if(((a=(r=(i=g.getAttribute(u.KEYS_USED))==null?void 0:i.split(" "))!=null?r:g?.keysUsed)!=null?a:[]).map(A=>A==="Space"?" ":A).filter(Boolean).includes(e.key))return;let h,_,E;if(!(p(this,Re).contains(Ui(e.key))||e.shiftKey&&(e.key==="/"||e.key==="?")&&p(this,Re).contains("noshift+/")))switch(e.key){case" ":case"k":h=p(this,M).getState().mediaPaused?m.MEDIA_PLAY_REQUEST:m.MEDIA_PAUSE_REQUEST,this.dispatchEvent(new l.CustomEvent(h,{composed:!0,bubbles:!0}));break;case"m":h=this.mediaStore.getState().mediaVolumeLevel==="off"?m.MEDIA_UNMUTE_REQUEST:m.MEDIA_MUTE_REQUEST,this.dispatchEvent(new l.CustomEvent(h,{composed:!0,bubbles:!0}));break;case"f":h=this.mediaStore.getState().mediaIsFullscreen?m.MEDIA_EXIT_FULLSCREEN_REQUEST:m.MEDIA_ENTER_FULLSCREEN_REQUEST,this.dispatchEvent(new l.CustomEvent(h,{composed:!0,bubbles:!0}));break;case"c":this.dispatchEvent(new l.CustomEvent(m.MEDIA_TOGGLE_SUBTITLES_REQUEST,{composed:!0,bubbles:!0}));break;case"ArrowLeft":case"j":{let A=this.hasAttribute(u.KEYBOARD_BACKWARD_SEEK_OFFSET)?+this.getAttribute(u.KEYBOARD_BACKWARD_SEEK_OFFSET):as;_=Math.max(((o=this.mediaStore.getState().mediaCurrentTime)!=null?o:0)-A,0),E=new l.CustomEvent(m.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:_}),this.dispatchEvent(E);break}case"ArrowRight":case"l":{let A=this.hasAttribute(u.KEYBOARD_FORWARD_SEEK_OFFSET)?+this.getAttribute(u.KEYBOARD_FORWARD_SEEK_OFFSET):as;_=Math.max(((n=this.mediaStore.getState().mediaCurrentTime)!=null?n:0)+A,0),E=new l.CustomEvent(m.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:_}),this.dispatchEvent(E);break}case"ArrowUp":{let A=this.hasAttribute(u.KEYBOARD_UP_VOLUME_STEP)?+this.getAttribute(u.KEYBOARD_UP_VOLUME_STEP):os;_=Math.min(((d=this.mediaStore.getState().mediaVolume)!=null?d:1)+A,1),E=new l.CustomEvent(m.MEDIA_VOLUME_REQUEST,{composed:!0,bubbles:!0,detail:_}),this.dispatchEvent(E);break}case"ArrowDown":{let A=this.hasAttribute(u.KEYBOARD_DOWN_VOLUME_STEP)?+this.getAttribute(u.KEYBOARD_DOWN_VOLUME_STEP):os;_=Math.max(((c=this.mediaStore.getState().mediaVolume)!=null?c:1)-A,0),E=new l.CustomEvent(m.MEDIA_VOLUME_REQUEST,{composed:!0,bubbles:!0,detail:_}),this.dispatchEvent(E);break}case"<":{let A=(b=this.mediaStore.getState().mediaPlaybackRate)!=null?b:1;_=Math.max(A-ss,Hn).toFixed(2),E=new l.CustomEvent(m.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:_}),this.dispatchEvent(E);break}case">":{let A=(I=this.mediaStore.getState().mediaPlaybackRate)!=null?I:1;_=Math.min(A+ss,Fn).toFixed(2),E=new l.CustomEvent(m.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:_}),this.dispatchEvent(E);break}case"/":case"?":{e.shiftKey&&Ne(this,la,cs).call(this);break}case"p":{h=this.mediaStore.getState().mediaIsPip?m.MEDIA_EXIT_PIP_REQUEST:m.MEDIA_ENTER_PIP_REQUEST,E=new l.CustomEvent(h,{composed:!0,bubbles:!0}),this.dispatchEvent(E);break}default:break}}};Re=new WeakMap;Xt=new WeakMap;M=new WeakMap;re=new WeakMap;Zt=new WeakMap;fe=new WeakMap;Vi=new WeakMap;Jt=new WeakMap;Ki=new WeakSet;sa=function(){var t;this.mediaStore=rs({media:this.media,fullscreenElement:this.fullscreenElement,options:{defaultSubtitles:this.hasAttribute(u.DEFAULT_SUBTITLES),defaultDuration:this.hasAttribute(u.DEFAULT_DURATION)?+this.getAttribute(u.DEFAULT_DURATION):void 0,defaultStreamType:(t=this.getAttribute(u.DEFAULT_STREAM_TYPE))!=null?t:void 0,liveEdgeOffset:this.hasAttribute(u.LIVE_EDGE_OFFSET)?+this.getAttribute(u.LIVE_EDGE_OFFSET):void 0,seekToLiveOffset:this.hasAttribute(u.SEEK_TO_LIVE_OFFSET)?+this.getAttribute(u.SEEK_TO_LIVE_OFFSET):this.hasAttribute(u.LIVE_EDGE_OFFSET)?+this.getAttribute(u.LIVE_EDGE_OFFSET):void 0,noAutoSeekToLive:this.hasAttribute(u.NO_AUTO_SEEK_TO_LIVE),noVolumePref:this.hasAttribute(u.NO_VOLUME_PREF),noMutedPref:this.hasAttribute(u.NO_MUTED_PREF),noSubtitlesLangPref:this.hasAttribute(u.NO_SUBTITLES_LANG_PREF)}})};tt=new WeakMap;Gi=new WeakSet;na=function(t){var e;let{metaKey:i,altKey:r,ctrlKey:a,key:o,shiftKey:n}=t,d=n&&(o==="/"||o==="?");if(d&&((e=p(this,re))!=null&&e.open)){this.removeEventListener("keyup",p(this,tt));return}if(i||r||a||!d&&!us.includes(o)){this.removeEventListener("keyup",p(this,tt));return}let c=t.target,b=c instanceof HTMLElement&&(c.tagName.toLowerCase()==="media-volume-range"||c.tagName.toLowerCase()==="media-time-range");[" ","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(o)&&!p(this,Re).contains(Ui(o))&&!b&&t.preventDefault(),this.addEventListener("keyup",p(this,tt),{once:!0})};jt=new WeakSet;qi=function(){p(this,re)&&(p(this,re).hotkeys=p(this,Re).value||void 0,(this.noHotkeys||p(this,Re).contains("noshift+/"))&&(p(this,re).open=!1))};la=new WeakSet;cs=function(){p(this,re)||(he(this,re,H.createElement("media-keyboard-shortcuts-dialog")),Ne(this,jt,qi).call(this),this.appendChild(p(this,re))),p(this,re).open=!0};var Wn=Object.values(s),Bn=Object.values(xr),hs=t=>{var e,i,r,a;let{observedAttributes:o}=t.constructor;!o&&((e=t.nodeName)!=null&&e.includes("-"))&&(l.customElements.upgrade(t),{observedAttributes:o}=t.constructor);let n=(a=(r=(i=t?.getAttribute)==null?void 0:i.call(t,k.MEDIA_CHROME_ATTRIBUTES))==null?void 0:r.split)==null?void 0:a.call(r,/\s+/);return Array.isArray(o||n)?(o||n).filter(d=>Wn.includes(d)):[]},$n=t=>{var e,i;return(e=t.nodeName)!=null&&e.includes("-")&&l.customElements.get((i=t.nodeName)==null?void 0:i.toLowerCase())&&!(t instanceof l.customElements.get(t.nodeName.toLowerCase()))&&l.customElements.upgrade(t),Bn.some(r=>r in t)},ca=t=>$n(t)||!!hs(t).length,ns=t=>{var e;return(e=t?.join)==null?void 0:e.call(t,":")},ls={[s.MEDIA_SUBTITLES_LIST]:ta,[s.MEDIA_SUBTITLES_SHOWING]:ta,[s.MEDIA_SEEKABLE]:ns,[s.MEDIA_BUFFERED]:t=>t?.map(ns).join(" "),[s.MEDIA_PREVIEW_COORDS]:t=>t?.join(" "),[s.MEDIA_RENDITION_LIST]:Bo,[s.MEDIA_AUDIO_TRACK_LIST]:$o},Vn=async(t,e,i)=>{var r,a;if(t.isConnected||await Hi(0),typeof i=="boolean"||i==null)return S(t,e,i);if(typeof i=="number")return j(t,e,i);if(typeof i=="string")return L(t,e,i);if(Array.isArray(i)&&!i.length)return t.removeAttribute(e);let o=(a=(r=ls[e])==null?void 0:r.call(ls,i))!=null?a:i;return t.setAttribute(e,o)},Kn=t=>{var e;return!!((e=t.closest)!=null&&e.call(t,'*[slot="media"]'))},et=(t,e)=>{if(Kn(t))return;let i=(a,o)=>{var n,d;ca(a)&&o(a);let{children:c=[]}=a??{},b=(d=(n=a?.shadowRoot)==null?void 0:n.children)!=null?d:[];[...c,...b].forEach(g=>et(g,o))},r=t?.nodeName.toLowerCase();if(r.includes("-")&&!ca(t)){l.customElements.whenDefined(r).then(()=>{i(t,e)});return}i(t,e)},ds=(t,e,i)=>{t.forEach(r=>{if(e in r){r[e]=i;return}let a=hs(r),o=e.toLowerCase();a.includes(o)&&Vn(r,o,i)})},Gn=(t,e,i)=>{et(t,e);let r=I=>{var g;let v=(g=I?.composedPath()[0])!=null?g:I.target;e(v)},a=I=>{var g;let v=(g=I?.composedPath()[0])!=null?g:I.target;i(v)};t.addEventListener(m.REGISTER_MEDIA_STATE_RECEIVER,r),t.addEventListener(m.UNREGISTER_MEDIA_STATE_RECEIVER,a);let o=I=>{I.forEach(g=>{let{addedNodes:v=[],removedNodes:h=[],type:_,target:E,attributeName:w}=g;_==="childList"?(Array.prototype.forEach.call(v,A=>et(A,e)),Array.prototype.forEach.call(h,A=>et(A,i))):_==="attributes"&&w===k.MEDIA_CHROME_ATTRIBUTES&&(ca(E)?e(E):i(E))})},n=[],d=I=>{let g=I.target;g.name!=="media"&&(n.forEach(v=>et(v,i)),n=[...g.assignedElements({flatten:!0})],n.forEach(v=>et(v,e)))};t.addEventListener("slotchange",d);let c=new MutationObserver(o);return c.observe(t,{childList:!0,attributes:!0,subtree:!0}),()=>{et(t,i),t.removeEventListener("slotchange",d),c.disconnect(),t.removeEventListener(m.REGISTER_MEDIA_STATE_RECEIVER,r),t.removeEventListener(m.UNREGISTER_MEDIA_STATE_RECEIVER,a)}};l.customElements.get("media-controller")||l.customElements.define("media-controller",da);var ms=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},Yi=(t,e,i)=>(ms(t,e,"read from private field"),i?i.call(t):e.get(t)),qn=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Qi=(t,e,i,r)=>(ms(t,e,"write to private field"),r?r.call(t,i):e.set(t,i),i),_e;function Yn(t){return`
    <style>
      :host {
        
        box-sizing: border-box;
        display: var(--media-control-display, var(--media-control-bar-display, inline-flex));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        --media-loading-indicator-icon-height: 44px;
      }

      ::slotted(media-time-range),
      ::slotted(media-volume-range) {
        min-height: 100%;
      }

      ::slotted(media-time-range),
      ::slotted(media-clip-selector) {
        flex-grow: 1;
      }

      ::slotted([role="menu"]) {
        position: absolute;
      }
    </style>

    <slot></slot>
  `}var ei=class extends l.HTMLElement{constructor(){if(super(),qn(this,_e,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=F(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[k.MEDIA_CONTROLLER]}attributeChangedCallback(e,i,r){var a,o,n,d,c;e===k.MEDIA_CONTROLLER&&(i&&((o=(a=Yi(this,_e))==null?void 0:a.unassociateElement)==null||o.call(a,this),Qi(this,_e,null)),r&&this.isConnected&&(Qi(this,_e,(n=this.getRootNode())==null?void 0:n.getElementById(r)),(c=(d=Yi(this,_e))==null?void 0:d.associateElement)==null||c.call(d,this)))}connectedCallback(){var e,i,r;let a=this.getAttribute(k.MEDIA_CONTROLLER);a&&(Qi(this,_e,(e=this.getRootNode())==null?void 0:e.getElementById(a)),(r=(i=Yi(this,_e))==null?void 0:i.associateElement)==null||r.call(i,this))}disconnectedCallback(){var e,i;(i=(e=Yi(this,_e))==null?void 0:e.unassociateElement)==null||i.call(e,this),Qi(this,_e,null)}};_e=new WeakMap;ei.shadowRootOptions={mode:"open"};ei.getTemplateHTML=Yn;l.customElements.get("media-control-bar")||l.customElements.define("media-control-bar",ei);var It={PLACEMENT:"placement",BOUNDS:"bounds"};function Qn(t){return`
    <style>
      :host {
        --_tooltip-background-color: var(--media-tooltip-background-color, var(--media-secondary-color, rgba(20, 20, 30, .7)));
        --_tooltip-background: var(--media-tooltip-background, var(--_tooltip-background-color));
        --_tooltip-arrow-half-width: calc(var(--media-tooltip-arrow-width, 12px) / 2);
        --_tooltip-arrow-height: var(--media-tooltip-arrow-height, 5px);
        --_tooltip-arrow-background: var(--media-tooltip-arrow-color, var(--_tooltip-background-color));
        position: relative;
        pointer-events: none;
        display: var(--media-tooltip-display, inline-flex);
        justify-content: center;
        align-items: center;
        box-sizing: border-box;
        z-index: var(--media-tooltip-z-index, 1);
        background: var(--_tooltip-background);
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        font: var(--media-font,
          var(--media-font-weight, 400)
          var(--media-font-size, 13px) /
          var(--media-text-content-height, var(--media-control-height, 18px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        padding: var(--media-tooltip-padding, .35em .7em);
        border: var(--media-tooltip-border, none);
        border-radius: var(--media-tooltip-border-radius, 5px);
        filter: var(--media-tooltip-filter, drop-shadow(0 0 4px rgba(0, 0, 0, .2)));
        white-space: var(--media-tooltip-white-space, nowrap);
      }

      :host([hidden]) {
        display: none;
      }

      img, svg {
        display: inline-block;
      }

      #arrow {
        position: absolute;
        width: 0px;
        height: 0px;
        border-style: solid;
        display: var(--media-tooltip-arrow-display, block);
      }

      :host(:not([placement])),
      :host([placement="top"]) {
        position: absolute;
        bottom: calc(100% + var(--media-tooltip-distance, 12px));
        left: 50%;
        transform: translate(calc(-50% - var(--media-tooltip-offset-x, 0px)), 0);
      }
      :host(:not([placement])) #arrow,
      :host([placement="top"]) #arrow {
        top: 100%;
        left: 50%;
        border-width: var(--_tooltip-arrow-height) var(--_tooltip-arrow-half-width) 0 var(--_tooltip-arrow-half-width);
        border-color: var(--_tooltip-arrow-background) transparent transparent transparent;
        transform: translate(calc(-50% + var(--media-tooltip-offset-x, 0px)), 0);
      }

      :host([placement="right"]) {
        position: absolute;
        left: calc(100% + var(--media-tooltip-distance, 12px));
        top: 50%;
        transform: translate(0, -50%);
      }
      :host([placement="right"]) #arrow {
        top: 50%;
        right: 100%;
        border-width: var(--_tooltip-arrow-half-width) var(--_tooltip-arrow-height) var(--_tooltip-arrow-half-width) 0;
        border-color: transparent var(--_tooltip-arrow-background) transparent transparent;
        transform: translate(0, -50%);
      }

      :host([placement="bottom"]) {
        position: absolute;
        top: calc(100% + var(--media-tooltip-distance, 12px));
        left: 50%;
        transform: translate(calc(-50% - var(--media-tooltip-offset-x, 0px)), 0);
      }
      :host([placement="bottom"]) #arrow {
        bottom: 100%;
        left: 50%;
        border-width: 0 var(--_tooltip-arrow-half-width) var(--_tooltip-arrow-height) var(--_tooltip-arrow-half-width);
        border-color: transparent transparent var(--_tooltip-arrow-background) transparent;
        transform: translate(calc(-50% + var(--media-tooltip-offset-x, 0px)), 0);
      }

      :host([placement="left"]) {
        position: absolute;
        right: calc(100% + var(--media-tooltip-distance, 12px));
        top: 50%;
        transform: translate(0, -50%);
      }
      :host([placement="left"]) #arrow {
        top: 50%;
        left: 100%;
        border-width: var(--_tooltip-arrow-half-width) 0 var(--_tooltip-arrow-half-width) var(--_tooltip-arrow-height);
        border-color: transparent transparent transparent var(--_tooltip-arrow-background);
        transform: translate(0, -50%);
      }
      
      :host([placement="none"]) #arrow {
        display: none;
      }
    </style>
    <slot></slot>
    <div id="arrow"></div>
  `}var yt=class extends l.HTMLElement{constructor(){if(super(),this.updateXOffset=()=>{var e;if(!Ii(this,{checkOpacity:!1,checkVisibilityCSS:!1}))return;let i=this.placement;if(i==="left"||i==="right"){this.style.removeProperty("--media-tooltip-offset-x");return}let r=getComputedStyle(this),a=(e=Ce(this,"#"+this.bounds))!=null?e:So(this);if(!a)return;let{x:o,width:n}=a.getBoundingClientRect(),{x:d,width:c}=this.getBoundingClientRect(),b=d+c,I=o+n,g=r.getPropertyValue("--media-tooltip-offset-x"),v=g?parseFloat(g.replace("px","")):0,h=r.getPropertyValue("--media-tooltip-container-margin"),_=h?parseFloat(h.replace("px","")):0,E=d-o+v-_,w=b-I+v+_;if(E<0){this.style.setProperty("--media-tooltip-offset-x",`${E}px`);return}if(w>0){this.style.setProperty("--media-tooltip-offset-x",`${w}px`);return}this.style.removeProperty("--media-tooltip-offset-x")},!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=F(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}if(this.arrowEl=this.shadowRoot.querySelector("#arrow"),Object.prototype.hasOwnProperty.call(this,"placement")){let e=this.placement;delete this.placement,this.placement=e}}static get observedAttributes(){return[It.PLACEMENT,It.BOUNDS]}get placement(){return D(this,It.PLACEMENT)}set placement(e){L(this,It.PLACEMENT,e)}get bounds(){return D(this,It.BOUNDS)}set bounds(e){L(this,It.BOUNDS,e)}};yt.shadowRootOptions={mode:"open"};yt.getTemplateHTML=Qn;l.customElements.get("media-tooltip")||l.customElements.define("media-tooltip",yt);var ha=yt;var Ea=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},W=(t,e,i)=>(Ea(t,e,"read from private field"),i?i.call(t):e.get(t)),it=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},zi=(t,e,i,r)=>(Ea(t,e,"write to private field"),r?r.call(t,i):e.set(t,i),i),ps=(t,e,i)=>(Ea(t,e,"access private method"),i),ge,wt,ma,Es,Fe,kt,Xi,pa,vs,He={TOOLTIP_PLACEMENT:"tooltipplacement",DISABLED:"disabled",NO_TOOLTIP:"notooltip"};function zn(t,e={}){return`
    <style>
      :host {
        position: relative;
        font: var(--media-font,
          var(--media-font-weight, bold)
          var(--media-font-size, 14px) /
          var(--media-text-content-height, var(--media-control-height, 24px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        padding: var(--media-button-padding, var(--media-control-padding, 10px));
        justify-content: var(--media-button-justify-content, center);
        display: inline-flex;
        align-items: center;
        vertical-align: middle;
        box-sizing: border-box;
        transition: background .15s linear;
        pointer-events: auto;
        cursor: var(--media-cursor, pointer);
        -webkit-tap-highlight-color: transparent;
      }

      
      :host(:focus-visible) {
        box-shadow: var(--media-focus-box-shadow, inset 0 0 0 2px rgb(27 127 204 / .9));
        outline: 0;
      }
      
      :host(:where(:focus)) {
        box-shadow: none;
        outline: 0;
      }

      :host(:hover) {
        background: var(--media-control-hover-background, rgba(50 50 70 / .7));
      }

      slot[name="icon"] {
        display: inline-flex;
        align-items: center;
      }

      svg, img, ::slotted(svg), ::slotted(img) {
        width: var(--media-button-icon-width);
        height: var(--media-button-icon-height, var(--media-control-height, 24px));
        transform: var(--media-button-icon-transform);
        transition: var(--media-button-icon-transition);
        fill: var(--media-icon-color, var(--media-primary-color, rgb(238 238 238)));
        vertical-align: middle;
        max-width: 100%;
        max-height: 100%;
        min-width: 100%;
      }

      media-tooltip {
        
        max-width: 0;
        overflow-x: clip;
        opacity: 0;
        transition: opacity .3s, max-width 0s 9s;
      }

      :host(:hover) media-tooltip,
      :host(:focus-visible) media-tooltip {
        max-width: 100vw;
        opacity: 1;
        transition: opacity .3s;
      }

      :host([notooltip]) slot[name="tooltip"] {
        display: none;
      }
    </style>

    ${this.getSlotTemplateHTML(t,e)}

    <slot name="tooltip">
      <media-tooltip part="tooltip" aria-hidden="true">
        <template shadowrootmode="${ha.shadowRootOptions.mode}">
          ${ha.getTemplateHTML({})}
        </template>
        <slot name="tooltip-content">
          ${this.getTooltipContentHTML(t)}
        </slot>
      </media-tooltip>
    </slot>
  `}function Xn(t,e){return`
    <slot></slot>
  `}function Zn(){return""}var z=class extends l.HTMLElement{constructor(){if(super(),it(this,ma),it(this,pa),it(this,ge,void 0),this.preventClick=!1,this.tooltipEl=null,it(this,wt,e=>{this.preventClick||this.handleClick(e),setTimeout(W(this,Fe),0)}),it(this,Fe,()=>{var e,i;(i=(e=this.tooltipEl)==null?void 0:e.updateXOffset)==null||i.call(e)}),it(this,kt,e=>{let{key:i}=e;if(!this.keysUsed.includes(i)){this.removeEventListener("keyup",W(this,kt));return}this.preventClick||this.handleClick(e)}),it(this,Xi,e=>{let{metaKey:i,altKey:r,key:a}=e;if(i||r||!this.keysUsed.includes(a)){this.removeEventListener("keyup",W(this,kt));return}this.addEventListener("keyup",W(this,kt),{once:!0})}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=F(this.attributes),i=this.constructor.getTemplateHTML(e);this.shadowRoot.setHTMLUnsafe?this.shadowRoot.setHTMLUnsafe(i):this.shadowRoot.innerHTML=i}this.tooltipEl=this.shadowRoot.querySelector("media-tooltip")}static get observedAttributes(){return["disabled",He.TOOLTIP_PLACEMENT,k.MEDIA_CONTROLLER,s.MEDIA_LANG]}enable(){this.addEventListener("click",W(this,wt)),this.addEventListener("keydown",W(this,Xi)),this.tabIndex=0}disable(){this.removeEventListener("click",W(this,wt)),this.removeEventListener("keydown",W(this,Xi)),this.removeEventListener("keyup",W(this,kt)),this.tabIndex=-1}attributeChangedCallback(e,i,r){var a,o,n,d,c;e===k.MEDIA_CONTROLLER?(i&&((o=(a=W(this,ge))==null?void 0:a.unassociateElement)==null||o.call(a,this),zi(this,ge,null)),r&&this.isConnected&&(zi(this,ge,(n=this.getRootNode())==null?void 0:n.getElementById(r)),(c=(d=W(this,ge))==null?void 0:d.associateElement)==null||c.call(d,this))):e==="disabled"&&r!==i?r==null?this.enable():this.disable():e===He.TOOLTIP_PLACEMENT&&this.tooltipEl&&r!==i?this.tooltipEl.placement=r:e===s.MEDIA_LANG&&(this.shadowRoot.querySelector('slot[name="tooltip-content"]').innerHTML=this.constructor.getTooltipContentHTML()),ps(this,ma,Es).call(this)&&W(this,Fe).call(this)}connectedCallback(){var e,i,r;let{style:a}=C(this.shadowRoot,":host");a.setProperty("display",`var(--media-control-display, var(--${this.localName}-display, inline-flex))`),this.hasAttribute("disabled")?this.disable():this.enable(),this.setAttribute("role","button");let o=this.getAttribute(k.MEDIA_CONTROLLER);o&&(zi(this,ge,(e=this.getRootNode())==null?void 0:e.getElementById(o)),(r=(i=W(this,ge))==null?void 0:i.associateElement)==null||r.call(i,this)),l.customElements.whenDefined("media-tooltip").then(()=>ps(this,pa,vs).call(this))}disconnectedCallback(){var e,i;this.disable(),(i=(e=W(this,ge))==null?void 0:e.unassociateElement)==null||i.call(e,this),zi(this,ge,null),this.removeEventListener("mouseenter",W(this,Fe)),this.removeEventListener("focus",W(this,Fe)),this.removeEventListener("click",W(this,wt))}get keysUsed(){return["Enter"," "]}get tooltipPlacement(){return D(this,He.TOOLTIP_PLACEMENT)}set tooltipPlacement(e){L(this,He.TOOLTIP_PLACEMENT,e)}get mediaController(){return D(this,k.MEDIA_CONTROLLER)}set mediaController(e){L(this,k.MEDIA_CONTROLLER,e)}get disabled(){return T(this,He.DISABLED)}set disabled(e){S(this,He.DISABLED,e)}get noTooltip(){return T(this,He.NO_TOOLTIP)}set noTooltip(e){S(this,He.NO_TOOLTIP,e)}handleClick(e){}};ge=new WeakMap;wt=new WeakMap;ma=new WeakSet;Es=function(){try{return this.matches(":hover, :focus-visible")}catch{return this.matches(":hover, :focus")}};Fe=new WeakMap;kt=new WeakMap;Xi=new WeakMap;pa=new WeakSet;vs=function(){this.addEventListener("mouseenter",W(this,Fe)),this.addEventListener("focus",W(this,Fe)),this.addEventListener("click",W(this,wt));let t=this.tooltipPlacement;t&&this.tooltipEl&&(this.tooltipEl.placement=t)};z.shadowRootOptions={mode:"open"};z.getTemplateHTML=zn;z.getSlotTemplateHTML=Xn;z.getTooltipContentHTML=Zn;l.customElements.get("media-chrome-button")||l.customElements.define("media-chrome-button",z);var Jn=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="m6 21 15-9L6 3v18Z"/>
</svg>`,jn=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M6 20h4V4H6v16Zm8-16v16h4V4h-4Z"/>
</svg>`;function el(t){return`
    <style>
      :host([${s.MEDIA_PAUSED}]) slot[name=pause],
      :host(:not([${s.MEDIA_PAUSED}])) slot[name=play] {
        display: none !important;
      }

      :host([${s.MEDIA_PAUSED}]) slot[name=tooltip-pause],
      :host(:not([${s.MEDIA_PAUSED}])) slot[name=tooltip-play] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="play">${Jn}</slot>
      <slot name="pause">${jn}</slot>
    </slot>
  `}function tl(){return`
    <slot name="tooltip-play">${y("Play")}</slot>
    <slot name="tooltip-pause">${y("Pause")}</slot>
  `}var fs=t=>{let e=t.mediaPaused?y("play"):y("pause");t.setAttribute("aria-label",e)},ti=class extends z{static get observedAttributes(){return[...super.observedAttributes,s.MEDIA_PAUSED,s.MEDIA_ENDED]}connectedCallback(){super.connectedCallback(),fs(this)}attributeChangedCallback(e,i,r){super.attributeChangedCallback(e,i,r),(e===s.MEDIA_PAUSED||e===s.MEDIA_LANG)&&fs(this)}get mediaPaused(){return T(this,s.MEDIA_PAUSED)}set mediaPaused(e){S(this,s.MEDIA_PAUSED,e)}handleClick(){let e=this.mediaPaused?m.MEDIA_PLAY_REQUEST:m.MEDIA_PAUSE_REQUEST;this.dispatchEvent(new l.CustomEvent(e,{composed:!0,bubbles:!0}))}};ti.getSlotTemplateHTML=el;ti.getTooltipContentHTML=tl;l.customElements.get("media-play-button")||l.customElements.define("media-play-button",ti);var il=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M16.5 12A4.5 4.5 0 0 0 14 8v2.18l2.45 2.45a4.22 4.22 0 0 0 .05-.63Zm2.5 0a6.84 6.84 0 0 1-.54 2.64L20 16.15A8.8 8.8 0 0 0 21 12a9 9 0 0 0-7-8.77v2.06A7 7 0 0 1 19 12ZM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25A6.92 6.92 0 0 1 14 18.7v2.06A9 9 0 0 0 17.69 19l2 2.05L21 19.73l-9-9L4.27 3ZM12 4 9.91 6.09 12 8.18V4Z"/>
</svg>`,_s=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M3 9v6h4l5 5V4L7 9H3Zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.47 4.47 0 0 0 2.5-4Z"/>
</svg>`,rl=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M3 9v6h4l5 5V4L7 9H3Zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.47 4.47 0 0 0 2.5-4ZM14 3.23v2.06a7 7 0 0 1 0 13.42v2.06a9 9 0 0 0 0-17.54Z"/>
</svg>`;function al(t){return`
    <style>
      :host(:not([${s.MEDIA_VOLUME_LEVEL}])) slot[name=icon] slot:not([name=high]),
      :host([${s.MEDIA_VOLUME_LEVEL}=high]) slot[name=icon] slot:not([name=high]) {
        display: none !important;
      }

      :host([${s.MEDIA_VOLUME_LEVEL}=off]) slot[name=icon] slot:not([name=off]) {
        display: none !important;
      }

      :host([${s.MEDIA_VOLUME_LEVEL}=low]) slot[name=icon] slot:not([name=low]) {
        display: none !important;
      }

      :host([${s.MEDIA_VOLUME_LEVEL}=medium]) slot[name=icon] slot:not([name=medium]) {
        display: none !important;
      }

      :host(:not([${s.MEDIA_VOLUME_LEVEL}=off])) slot[name=tooltip-unmute],
      :host([${s.MEDIA_VOLUME_LEVEL}=off]) slot[name=tooltip-mute] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="off">${il}</slot>
      <slot name="low">${_s}</slot>
      <slot name="medium">${_s}</slot>
      <slot name="high">${rl}</slot>
    </slot>
  `}function ol(){return`
    <slot name="tooltip-mute">${y("Mute")}</slot>
    <slot name="tooltip-unmute">${y("Unmute")}</slot>
  `}var gs=t=>{let i=t.mediaVolumeLevel==="off"?y("unmute"):y("mute");t.setAttribute("aria-label",i)},ii=class extends z{static get observedAttributes(){return[...super.observedAttributes,s.MEDIA_VOLUME_LEVEL]}connectedCallback(){super.connectedCallback(),gs(this)}attributeChangedCallback(e,i,r){super.attributeChangedCallback(e,i,r),e===s.MEDIA_VOLUME_LEVEL&&gs(this)}get mediaVolumeLevel(){return D(this,s.MEDIA_VOLUME_LEVEL)}set mediaVolumeLevel(e){L(this,s.MEDIA_VOLUME_LEVEL,e)}handleClick(){let e=this.mediaVolumeLevel==="off"?m.MEDIA_UNMUTE_REQUEST:m.MEDIA_MUTE_REQUEST;this.dispatchEvent(new l.CustomEvent(e,{composed:!0,bubbles:!0}))}};ii.getSlotTemplateHTML=al;ii.getTooltipContentHTML=ol;l.customElements.get("media-mute-button")||l.customElements.define("media-mute-button",ii);var Ta=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},P=(t,e,i)=>(Ta(t,e,"read from private field"),i?i.call(t):e.get(t)),q=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},We=(t,e,i,r)=>(Ta(t,e,"write to private field"),r?r.call(t,i):e.set(t,i),i),me=(t,e,i)=>(Ta(t,e,"access private method"),i),be,sr,Zi,Ji,pe,ar,ji,er,tr,Sa,bs,ir,va,rr,fa,or,Ia,_a,As,ga,Ts,ba,Ss,Aa,Is;function sl(t){return`
    <style>
      :host {
        --_focus-box-shadow: var(--media-focus-box-shadow, inset 0 0 0 2px rgb(27 127 204 / .9));
        --_media-range-padding: var(--media-range-padding, var(--media-control-padding, 10px));

        box-shadow: var(--_focus-visible-box-shadow, none);
        background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        height: calc(var(--media-control-height, 24px) + 2 * var(--_media-range-padding));
        display: inline-flex;
        align-items: center;
        
        vertical-align: middle;
        box-sizing: border-box;
        position: relative;
        width: 100px;
        transition: background .15s linear;
        cursor: var(--media-cursor, pointer);
        pointer-events: auto;
        touch-action: none; 
      }

      
      input[type=range]:focus {
        outline: 0;
      }
      input[type=range]:focus::-webkit-slider-runnable-track {
        outline: 0;
      }

      :host(:hover) {
        background: var(--media-control-hover-background, rgb(50 50 70 / .7));
      }

      #leftgap {
        padding-left: var(--media-range-padding-left, var(--_media-range-padding));
      }

      #rightgap {
        padding-right: var(--media-range-padding-right, var(--_media-range-padding));
      }

      #startpoint,
      #endpoint {
        position: absolute;
      }

      #endpoint {
        right: 0;
      }

      #container {
        
        width: var(--media-range-track-width, 100%);
        transform: translate(var(--media-range-track-translate-x, 0px), var(--media-range-track-translate-y, 0px));
        position: relative;
        height: 100%;
        display: flex;
        align-items: center;
        min-width: 40px;
      }

      #range {
        
        display: var(--media-time-range-hover-display, block);
        bottom: var(--media-time-range-hover-bottom, 0);
        height: var(--media-time-range-hover-height, max(100% , 25px));
        width: 100%;
        position: absolute;
        cursor: var(--media-cursor, pointer);

        -webkit-appearance: none; 
        -webkit-tap-highlight-color: transparent;
        background: transparent; 
        margin: 0;
        z-index: 1;
      }

      @media (hover: hover) {
        #range {
          bottom: var(--media-time-range-hover-bottom, 0);
          height: var(--media-time-range-hover-height, max(100%, 20px));
        }
      }

      
      
      #range::-webkit-slider-thumb {
        -webkit-appearance: none;
        background: transparent;
        width: .1px;
        height: .1px;
      }

      
      #range::-moz-range-thumb {
        background: transparent;
        border: transparent;
        width: .1px;
        height: .1px;
      }

      #appearance {
        height: var(--media-range-track-height, 4px);
        display: flex;
        flex-direction: column;
        justify-content: center;
        width: 100%;
        position: absolute;
        
        will-change: transform;
      }

      #track {
        background: var(--media-range-track-background, rgb(255 255 255 / .2));
        border-radius: var(--media-range-track-border-radius, 1px);
        border: var(--media-range-track-border, none);
        outline: var(--media-range-track-outline);
        outline-offset: var(--media-range-track-outline-offset);
        backdrop-filter: var(--media-range-track-backdrop-filter);
        -webkit-backdrop-filter: var(--media-range-track-backdrop-filter);
        box-shadow: var(--media-range-track-box-shadow, none);
        position: absolute;
        width: 100%;
        height: 100%;
        overflow: hidden;
      }

      #progress,
      #pointer {
        position: absolute;
        height: 100%;
        will-change: width;
      }

      #progress {
        background: var(--media-range-bar-color, var(--media-primary-color, rgb(238 238 238)));
        transition: var(--media-range-track-transition);
      }

      #pointer {
        background: var(--media-range-track-pointer-background);
        border-right: var(--media-range-track-pointer-border-right);
        transition: visibility .25s, opacity .25s;
        visibility: hidden;
        opacity: 0;
      }

      @media (hover: hover) {
        :host(:hover) #pointer {
          transition: visibility .5s, opacity .5s;
          visibility: visible;
          opacity: 1;
        }
      }

      #thumb,
      ::slotted([slot=thumb]) {
        width: var(--media-range-thumb-width, 10px);
        height: var(--media-range-thumb-height, 10px);
        transition: var(--media-range-thumb-transition);
        transform: var(--media-range-thumb-transform, none);
        opacity: var(--media-range-thumb-opacity, 1);
        translate: -50%;
        position: absolute;
        left: 0;
        cursor: var(--media-cursor, pointer);
      }

      #thumb {
        border-radius: var(--media-range-thumb-border-radius, 10px);
        background: var(--media-range-thumb-background, var(--media-primary-color, rgb(238 238 238)));
        box-shadow: var(--media-range-thumb-box-shadow, 1px 1px 1px transparent);
        border: var(--media-range-thumb-border, none);
      }

      :host([disabled]) #thumb {
        background-color: #777;
      }

      .segments #appearance {
        height: var(--media-range-segment-hover-height, 7px);
      }

      #track {
        clip-path: url(#segments-clipping);
      }

      #segments {
        --segments-gap: var(--media-range-segments-gap, 2px);
        position: absolute;
        width: 100%;
        height: 100%;
      }

      #segments-clipping {
        transform: translateX(calc(var(--segments-gap) / 2));
      }

      #segments-clipping:empty {
        display: none;
      }

      #segments-clipping rect {
        height: var(--media-range-track-height, 4px);
        y: calc((var(--media-range-segment-hover-height, 7px) - var(--media-range-track-height, 4px)) / 2);
        transition: var(--media-range-segment-transition, transform .1s ease-in-out);
        transform: var(--media-range-segment-transform, scaleY(1));
        transform-origin: center;
      }

      /* Visible label for accessibility - positioned off-screen but technically visible (Firefox requires visible labels) */
      #range-label {
        position: absolute;
        left: -10000px;
        background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        pointer-events: none;
      }
    </style>
    <div id="leftgap"></div>
    <div id="container">
      <div id="startpoint"></div>
      <div id="endpoint"></div>
      <div id="appearance">
        <div id="track" part="track">
          <div id="pointer"></div>
          <div id="progress" part="progress"></div>
        </div>
        <slot name="thumb">
          <div id="thumb" part="thumb"></div>
        </slot>
        <svg id="segments" aria-hidden="true"><clipPath id="segments-clipping"></clipPath></svg>
      </div>
        <input id="range" type="range" min="0" max="1" step="any" value="0">
        <label for="range" id="range-label"></label>

      ${this.getContainerTemplateHTML(t)}
    </div>
    <div id="rightgap"></div>
  `}function nl(t){return""}var Be=class extends l.HTMLElement{constructor(){if(super(),q(this,Sa),q(this,ir),q(this,rr),q(this,or),q(this,_a),q(this,ga),q(this,ba),q(this,Aa),q(this,be,void 0),q(this,sr,void 0),q(this,Zi,void 0),q(this,Ji,void 0),q(this,pe,{}),q(this,ar,[]),q(this,ji,()=>{if(this.range.matches(":focus-visible")){let{style:e}=C(this.shadowRoot,":host");e.setProperty("--_focus-visible-box-shadow","var(--_focus-box-shadow)")}}),q(this,er,()=>{let{style:e}=C(this.shadowRoot,":host");e.removeProperty("--_focus-visible-box-shadow")}),q(this,tr,()=>{let e=this.shadowRoot.querySelector("#segments-clipping");e&&e.parentNode.append(e)}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=F(this.attributes),i=this.constructor.getTemplateHTML(e);this.shadowRoot.setHTMLUnsafe?this.shadowRoot.setHTMLUnsafe(i):this.shadowRoot.innerHTML=i}this.container=this.shadowRoot.querySelector("#container"),We(this,Zi,this.shadowRoot.querySelector("#startpoint")),We(this,Ji,this.shadowRoot.querySelector("#endpoint")),this.range=this.shadowRoot.querySelector("#range"),this.appearance=this.shadowRoot.querySelector("#appearance")}static get observedAttributes(){return["disabled","aria-disabled",k.MEDIA_CONTROLLER]}attributeChangedCallback(e,i,r){var a,o,n,d,c;e===k.MEDIA_CONTROLLER?(i&&((o=(a=P(this,be))==null?void 0:a.unassociateElement)==null||o.call(a,this),We(this,be,null)),r&&this.isConnected&&(We(this,be,(n=this.getRootNode())==null?void 0:n.getElementById(r)),(c=(d=P(this,be))==null?void 0:d.associateElement)==null||c.call(d,this))):(e==="disabled"||e==="aria-disabled"&&i!==r)&&(r==null?(this.range.removeAttribute(e),me(this,ir,va).call(this)):(this.range.setAttribute(e,r),me(this,rr,fa).call(this)))}connectedCallback(){var e,i,r;let{style:a}=C(this.shadowRoot,":host");a.setProperty("display",`var(--media-control-display, var(--${this.localName}-display, inline-flex))`),P(this,pe).pointer=C(this.shadowRoot,"#pointer"),P(this,pe).progress=C(this.shadowRoot,"#progress"),P(this,pe).thumb=C(this.shadowRoot,'#thumb, ::slotted([slot="thumb"])'),P(this,pe).activeSegment=C(this.shadowRoot,"#segments-clipping rect:nth-child(0)");let o=this.getAttribute(k.MEDIA_CONTROLLER);o&&(We(this,be,(e=this.getRootNode())==null?void 0:e.getElementById(o)),(r=(i=P(this,be))==null?void 0:i.associateElement)==null||r.call(i,this)),this.updateBar(),this.shadowRoot.addEventListener("focusin",P(this,ji)),this.shadowRoot.addEventListener("focusout",P(this,er)),me(this,ir,va).call(this),Ti(this.container,P(this,tr))}disconnectedCallback(){var e,i;me(this,rr,fa).call(this),(i=(e=P(this,be))==null?void 0:e.unassociateElement)==null||i.call(e,this),We(this,be,null),this.shadowRoot.removeEventListener("focusin",P(this,ji)),this.shadowRoot.removeEventListener("focusout",P(this,er)),Si(this.container,P(this,tr))}updatePointerBar(e){var i;(i=P(this,pe).pointer)==null||i.style.setProperty("width",`${this.getPointerRatio(e)*100}%`)}updateBar(){var e,i;let r=this.range.valueAsNumber*100;(e=P(this,pe).progress)==null||e.style.setProperty("width",`${r}%`),(i=P(this,pe).thumb)==null||i.style.setProperty("left",`${r}%`)}updateSegments(e){let i=this.shadowRoot.querySelector("#segments-clipping");if(i.textContent="",this.container.classList.toggle("segments",!!e?.length),!e?.length)return;let r=[...new Set([+this.range.min,...e.flatMap(o=>[o.start,o.end]),+this.range.max])];We(this,ar,[...r]);let a=r.pop();for(let[o,n]of r.entries()){let[d,c]=[o===0,o===r.length-1],b=d?"calc(var(--segments-gap) / -1)":`${n*100}%`,g=`calc(${((c?a:r[o+1])-n)*100}%${d||c?"":" - var(--segments-gap)"})`,v=H.createElementNS("http://www.w3.org/2000/svg","rect"),h=Fr(this.shadowRoot,`#segments-clipping rect:nth-child(${o+1})`);h.style.setProperty("x",b),h.style.setProperty("width",g),i.append(v)}}getPointerRatio(e){return Io(e.clientX,e.clientY,P(this,Zi).getBoundingClientRect(),P(this,Ji).getBoundingClientRect())}get dragging(){return this.hasAttribute("dragging")}handleEvent(e){switch(e.type){case"pointermove":me(this,Aa,Is).call(this,e);break;case"input":this.updateBar();break;case"pointerenter":me(this,_a,As).call(this,e);break;case"pointerdown":me(this,or,Ia).call(this,e);break;case"pointerup":me(this,ga,Ts).call(this);break;case"pointerleave":me(this,ba,Ss).call(this);break}}get keysUsed(){return["ArrowUp","ArrowRight","ArrowDown","ArrowLeft"]}};be=new WeakMap;sr=new WeakMap;Zi=new WeakMap;Ji=new WeakMap;pe=new WeakMap;ar=new WeakMap;ji=new WeakMap;er=new WeakMap;tr=new WeakMap;Sa=new WeakSet;bs=function(t){let e=P(this,pe).activeSegment;if(!e)return;let i=this.getPointerRatio(t),a=`#segments-clipping rect:nth-child(${P(this,ar).findIndex((o,n,d)=>{let c=d[n+1];return c!=null&&i>=o&&i<=c})+1})`;(e.selectorText!=a||!e.style.transform)&&(e.selectorText=a,e.style.setProperty("transform","var(--media-range-segment-hover-transform, scaleY(2))"))};ir=new WeakSet;va=function(){this.hasAttribute("disabled")||!this.isConnected||(this.addEventListener("input",this),this.addEventListener("pointerdown",this),this.addEventListener("pointerenter",this))};rr=new WeakSet;fa=function(){var t,e;this.removeEventListener("input",this),this.removeEventListener("pointerdown",this),this.removeEventListener("pointerenter",this),this.removeEventListener("pointerleave",this),(t=l.window)==null||t.removeEventListener("pointerup",this),(e=l.window)==null||e.removeEventListener("pointermove",this)};or=new WeakSet;Ia=function(t){var e;We(this,sr,t.composedPath().includes(this.range)),(e=l.window)==null||e.addEventListener("pointerup",this,{once:!0})};_a=new WeakSet;As=function(t){var e;t.pointerType!=="mouse"&&me(this,or,Ia).call(this,t),this.addEventListener("pointerleave",this,{once:!0}),(e=l.window)==null||e.addEventListener("pointermove",this)};ga=new WeakSet;Ts=function(){var t;(t=l.window)==null||t.removeEventListener("pointerup",this),this.toggleAttribute("dragging",!1),this.range.disabled=this.hasAttribute("disabled")};ba=new WeakSet;Ss=function(){var t,e;this.removeEventListener("pointerleave",this),(t=l.window)==null||t.removeEventListener("pointermove",this),this.toggleAttribute("dragging",!1),this.range.disabled=this.hasAttribute("disabled"),(e=P(this,pe).activeSegment)==null||e.style.removeProperty("transform")};Aa=new WeakSet;Is=function(t){t.pointerType==="pen"&&t.buttons===0||(this.toggleAttribute("dragging",t.buttons===1||t.pointerType!=="mouse"),this.updatePointerBar(t),me(this,Sa,bs).call(this,t),this.dragging&&(t.pointerType!=="mouse"||!P(this,sr))&&(this.range.disabled=!0,this.range.valueAsNumber=this.getPointerRatio(t),this.range.dispatchEvent(new Event("input",{bubbles:!0,composed:!0}))))};Be.shadowRootOptions={mode:"open"};Be.getTemplateHTML=sl;Be.getContainerTemplateHTML=nl;l.customElements.get("media-chrome-range")||l.customElements.define("media-chrome-range",Be);var ys=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},nr=(t,e,i)=>(ys(t,e,"read from private field"),i?i.call(t):e.get(t)),ll=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},lr=(t,e,i,r)=>(ys(t,e,"write to private field"),r?r.call(t,i):e.set(t,i),i),Ae;function dl(t){return`
    <style>
      :host {
        box-sizing: border-box;
        display: var(--media-control-display, var(--media-preview-thumbnail-display, inline-block));
        overflow: hidden;
      }

      img {
        display: none;
        position: relative;
      }
    </style>
    <img crossorigin loading="eager" decoding="async">
  `}var Mt=class extends l.HTMLElement{constructor(){if(super(),ll(this,Ae,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=F(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[k.MEDIA_CONTROLLER,s.MEDIA_PREVIEW_IMAGE,s.MEDIA_PREVIEW_COORDS]}connectedCallback(){var e,i,r;let a=this.getAttribute(k.MEDIA_CONTROLLER);a&&(lr(this,Ae,(e=this.getRootNode())==null?void 0:e.getElementById(a)),(r=(i=nr(this,Ae))==null?void 0:i.associateElement)==null||r.call(i,this))}disconnectedCallback(){var e,i;(i=(e=nr(this,Ae))==null?void 0:e.unassociateElement)==null||i.call(e,this),lr(this,Ae,null)}attributeChangedCallback(e,i,r){var a,o,n,d,c;[s.MEDIA_PREVIEW_IMAGE,s.MEDIA_PREVIEW_COORDS].includes(e)&&this.update(),e===k.MEDIA_CONTROLLER&&(i&&((o=(a=nr(this,Ae))==null?void 0:a.unassociateElement)==null||o.call(a,this),lr(this,Ae,null)),r&&this.isConnected&&(lr(this,Ae,(n=this.getRootNode())==null?void 0:n.getElementById(r)),(c=(d=nr(this,Ae))==null?void 0:d.associateElement)==null||c.call(d,this)))}get mediaPreviewImage(){return D(this,s.MEDIA_PREVIEW_IMAGE)}set mediaPreviewImage(e){L(this,s.MEDIA_PREVIEW_IMAGE,e)}get mediaPreviewCoords(){let e=this.getAttribute(s.MEDIA_PREVIEW_COORDS);if(e)return e.split(/\s+/).map(i=>+i)}set mediaPreviewCoords(e){if(!e){this.removeAttribute(s.MEDIA_PREVIEW_COORDS);return}this.setAttribute(s.MEDIA_PREVIEW_COORDS,e.join(" "))}update(){let e=this.mediaPreviewCoords,i=this.mediaPreviewImage;if(!(e&&i))return;let[r,a,o,n]=e,d=i.split("#")[0],c=getComputedStyle(this),{maxWidth:b,maxHeight:I,minWidth:g,minHeight:v}=c,h=c.getPropertyValue("--media-preview-thumbnail-object-fit").trim()||"contain",_,E;if(h==="fill"){let ke=parseInt(b)/o,we=parseInt(I)/n,Ht=parseInt(g)/o,Ge=parseInt(v)/n;_=ke<1?ke:Math.max(ke,Ht),E=we<1?we:Math.max(we,Ge)}else{let ke=Math.min(parseInt(b)/o,parseInt(I)/n),we=Math.max(parseInt(g)/o,parseInt(v)/n),Ge=ke<1?ke:we>1?we:1;_=Ge,E=Ge}let{style:w}=C(this.shadowRoot,":host"),A=C(this.shadowRoot,"img").style,Y=this.shadowRoot.querySelector("img"),Nt=Math.min(_,E)<1?"min":"max";w.setProperty(`${Nt}-width`,"initial","important"),w.setProperty(`${Nt}-height`,"initial","important"),w.width=`${o*_}px`,w.height=`${n*E}px`;let nt=()=>{A.width=`${this.imgWidth*_}px`,A.height=`${this.imgHeight*E}px`,A.display="block"};Y.src!==d&&(Y.onload=()=>{this.imgWidth=Y.naturalWidth,this.imgHeight=Y.naturalHeight,nt(),Y.onload=null},Y.src=d,nt()),nt(),A.transform=`translate(-${r*_}px, -${a*E}px)`}};Ae=new WeakMap;Mt.shadowRootOptions={mode:"open"};Mt.getTemplateHTML=dl;l.customElements.get("media-preview-thumbnail")||l.customElements.define("media-preview-thumbnail",Mt);var ya=Mt;var ks=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},dr=(t,e,i)=>(ks(t,e,"read from private field"),i?i.call(t):e.get(t)),cl=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},cr=(t,e,i,r)=>(ks(t,e,"write to private field"),r?r.call(t,i):e.set(t,i),i),Te;function ul(t,e={}){return`
    <style>
      :host {
        font: var(--media-font,
          var(--media-font-weight, normal)
          var(--media-font-size, 14px) /
          var(--media-text-content-height, var(--media-control-height, 24px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        background: var(--media-text-background, var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7))));
        padding: var(--media-control-padding, 10px);
        display: inline-flex;
        justify-content: center;
        align-items: center;
        vertical-align: middle;
        box-sizing: border-box;
        text-align: center;
        pointer-events: auto;
      }

      
      :host(:focus-visible) {
        box-shadow: var(--media-focus-box-shadow, inset 0 0 0 2px rgb(27 127 204 / .9));
        outline: 0;
      }

      
      :host(:where(:focus)) {
        box-shadow: none;
        outline: 0;
      }
    </style>

    ${this.getSlotTemplateHTML(t,e)}
  `}function hl(t,e){return`
    <slot></slot>
  `}var oe=class extends l.HTMLElement{constructor(){if(super(),cl(this,Te,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=F(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[k.MEDIA_CONTROLLER]}attributeChangedCallback(e,i,r){var a,o,n,d,c;e===k.MEDIA_CONTROLLER&&(i&&((o=(a=dr(this,Te))==null?void 0:a.unassociateElement)==null||o.call(a,this),cr(this,Te,null)),r&&this.isConnected&&(cr(this,Te,(n=this.getRootNode())==null?void 0:n.getElementById(r)),(c=(d=dr(this,Te))==null?void 0:d.associateElement)==null||c.call(d,this)))}connectedCallback(){var e,i,r;let{style:a}=C(this.shadowRoot,":host");a.setProperty("display",`var(--media-control-display, var(--${this.localName}-display, inline-flex))`);let o=this.getAttribute(k.MEDIA_CONTROLLER);o&&(cr(this,Te,(e=this.getRootNode())==null?void 0:e.getElementById(o)),(r=(i=dr(this,Te))==null?void 0:i.associateElement)==null||r.call(i,this))}disconnectedCallback(){var e,i;(i=(e=dr(this,Te))==null?void 0:e.unassociateElement)==null||i.call(e,this),cr(this,Te,null)}};Te=new WeakMap;oe.shadowRootOptions={mode:"open"};oe.getTemplateHTML=ul;oe.getSlotTemplateHTML=hl;l.customElements.get("media-text-display")||l.customElements.define("media-text-display",oe);var ws=[{singular:"hour",plural:"hours"},{singular:"minute",plural:"minutes"},{singular:"second",plural:"seconds"}],Ms=(t,e)=>{let i=t===1?y(ws[e].singular):y(ws[e].plural);return`${t} ${i}`},rt=t=>{if(!At(t))return"";let e=Math.abs(t),i=e!==t,o=[Math.floor(e/3600),Math.floor(e/60%60),Math.floor(e%60)].map((n,d)=>n&&Ms(n,d)).filter(n=>n).join(", ")||Ms(0,2);return i?y("{time} remaining",{time:o}):o};function at(t,e){let i=!1;t<0&&(i=!0,t=0-t),t=t<0?0:t;let r=Math.floor(t%60),a=Math.floor(t/60%60),o=Math.floor(t/3600),n=Math.floor(e/60%60),d=Math.floor(e/3600);return(isNaN(t)||t===1/0)&&(o=a=r="0"),o=o>0||d>0?o+":":"",a=((o||n>=10)&&a<10?"0"+a:a)+":",r=r<10?"0"+r:r,(i?"-":"")+o+a+r}var Gc=Object.freeze({length:0,start(t){let e=t>>>0;if(e>=this.length)throw new DOMException(`Failed to execute 'start' on 'TimeRanges': The index provided (${e}) is greater than or equal to the maximum bound (${this.length}).`);return 0},end(t){let e=t>>>0;if(e>=this.length)throw new DOMException(`Failed to execute 'end' on 'TimeRanges': The index provided (${e}) is greater than or equal to the maximum bound (${this.length}).`);return 0}});var Rs=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},Ls=(t,e,i)=>(Rs(t,e,"read from private field"),i?i.call(t):e.get(t)),ml=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},pl=(t,e,i,r)=>(Rs(t,e,"write to private field"),r?r.call(t,i):e.set(t,i),i),ri,ka=class extends oe{constructor(){super(),ml(this,ri,void 0),pl(this,ri,this.shadowRoot.querySelector("slot")),Ls(this,ri).textContent=at(0)}static get observedAttributes(){return[...super.observedAttributes,s.MEDIA_PREVIEW_TIME]}attributeChangedCallback(e,i,r){super.attributeChangedCallback(e,i,r),e===s.MEDIA_PREVIEW_TIME&&r!=null&&(Ls(this,ri).textContent=at(parseFloat(r)))}get mediaPreviewTime(){return J(this,s.MEDIA_PREVIEW_TIME)}set mediaPreviewTime(e){j(this,s.MEDIA_PREVIEW_TIME,e)}};ri=new WeakMap;l.customElements.get("media-preview-time-display")||l.customElements.define("media-preview-time-display",ka);var Ds=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},El=(t,e,i)=>(Ds(t,e,"read from private field"),i?i.call(t):e.get(t)),vl=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},fl=(t,e,i,r)=>(Ds(t,e,"write to private field"),r?r.call(t,i):e.set(t,i),i),ur,wa=class extends oe{constructor(){super(),vl(this,ur,void 0),fl(this,ur,this.shadowRoot.querySelector("slot"))}static get observedAttributes(){return[...super.observedAttributes,s.MEDIA_PREVIEW_CHAPTER,s.MEDIA_LANG]}attributeChangedCallback(e,i,r){if(super.attributeChangedCallback(e,i,r),(e===s.MEDIA_PREVIEW_CHAPTER||e===s.MEDIA_LANG)&&r!==i&&r!=null)if(El(this,ur).textContent=r,r!==""){let a=y("chapter: {chapterName}",{chapterName:r});this.setAttribute("aria-valuetext",a)}else this.removeAttribute("aria-valuetext")}get mediaPreviewChapter(){return D(this,s.MEDIA_PREVIEW_CHAPTER)}set mediaPreviewChapter(e){L(this,s.MEDIA_PREVIEW_CHAPTER,e)}};ur=new WeakMap;l.customElements.get("media-preview-chapter-display")||l.customElements.define("media-preview-chapter-display",wa);var Cs=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},K=(t,e,i)=>(Cs(t,e,"read from private field"),i?i.call(t):e.get(t)),Se=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},ae=(t,e,i,r)=>(Cs(t,e,"write to private field"),r?r.call(t,i):e.set(t,i),i),_l=(t,e,i,r)=>({set _(a){ae(t,e,a,i)},get _(){return K(t,e,r)}}),Lt,hr,Rt,ai,mr,pr,Er,Dt,ot,vr,fr=class{constructor(e,i,r){Se(this,Lt,void 0),Se(this,hr,void 0),Se(this,Rt,void 0),Se(this,ai,void 0),Se(this,mr,void 0),Se(this,pr,void 0),Se(this,Er,void 0),Se(this,Dt,void 0),Se(this,ot,0),Se(this,vr,(a=performance.now())=>{ae(this,ot,requestAnimationFrame(K(this,vr))),ae(this,ai,performance.now()-K(this,Rt));let o=1e3/this.fps;if(K(this,ai)>o){ae(this,Rt,a-K(this,ai)%o);let n=1e3/((a-K(this,hr))/++_l(this,mr)._),d=(a-K(this,pr))/1e3/this.duration,c=K(this,Er)+d*this.playbackRate;c-K(this,Lt).valueAsNumber>0?ae(this,Dt,this.playbackRate/this.duration/n):(ae(this,Dt,.995*K(this,Dt)),c=K(this,Lt).valueAsNumber+K(this,Dt)),this.callback(c)}}),ae(this,Lt,e),this.callback=i,this.fps=r}start(){K(this,ot)===0&&(ae(this,Rt,performance.now()),ae(this,hr,K(this,Rt)),ae(this,mr,0),K(this,vr).call(this))}stop(){K(this,ot)!==0&&(cancelAnimationFrame(K(this,ot)),ae(this,ot,0))}update({start:e,duration:i,playbackRate:r}){let a=e-K(this,Lt).valueAsNumber,o=Math.abs(i-this.duration);(a>0||a<-.5/i||o>=.5)&&this.callback(e),ae(this,Er,e),ae(this,pr,performance.now()),this.duration=i,this.playbackRate=r}};Lt=new WeakMap;hr=new WeakMap;Rt=new WeakMap;ai=new WeakMap;mr=new WeakMap;pr=new WeakMap;Er=new WeakMap;Dt=new WeakMap;ot=new WeakMap;vr=new WeakMap;var Ca=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},O=(t,e,i)=>(Ca(t,e,"read from private field"),i?i.call(t):e.get(t)),B=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},se=(t,e,i,r)=>(Ca(t,e,"write to private field"),r?r.call(t,i):e.set(t,i),i),ne=(t,e,i)=>(Ca(t,e,"access private method"),i),Ct,$e,br,si,Ar,gr,ni,li,Ot,Ut,oi,Ma,Os,La,Tr,Oa,Sr,Ua,Ir,Pa,Ra,Us,di,yr,Da,Ps,gl=t=>{let e=t.range,i=rt(+xs(t)),r=rt(+t.mediaSeekableEnd),a=i&&r?y("{currentTime} of {totalTime}",{currentTime:i,totalTime:r}):y("video not loaded, unknown time.");e.setAttribute("aria-valuetext",a)};function bl(t){return`
    <style>
      :host {
        --media-box-border-radius: 4px;
        --media-box-padding-left: 10px;
        --media-box-padding-right: 10px;
        --media-preview-border-radius: var(--media-box-border-radius);
        --media-box-arrow-offset: var(--media-box-border-radius);
        --_control-background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        --_preview-background: var(--media-preview-background, var(--_control-background));

        
        contain: layout;
      }

      #buffered {
        background: var(--media-time-range-buffered-color, rgb(255 255 255 / .4));
        position: absolute;
        height: 100%;
        will-change: width;
      }

      #preview-rail,
      #current-rail {
        width: 100%;
        position: absolute;
        left: 0;
        bottom: 100%;
        pointer-events: none;
        will-change: transform;
      }

      [part~="box"] {
        width: min-content;
        
        position: absolute;
        bottom: 100%;
        flex-direction: column;
        align-items: center;
        transform: translateX(-50%);
      }

      [part~="current-box"] {
        display: var(--media-current-box-display, var(--media-box-display, flex));
        margin: var(--media-current-box-margin, var(--media-box-margin, 0 0 5px));
        visibility: hidden;
      }

      [part~="preview-box"] {
        display: var(--media-preview-box-display, var(--media-box-display, flex));
        margin: var(--media-preview-box-margin, var(--media-box-margin, 0 0 5px));
        transition-property: var(--media-preview-transition-property, visibility, opacity);
        transition-duration: var(--media-preview-transition-duration-out, .25s);
        transition-delay: var(--media-preview-transition-delay-out, 0s);
        visibility: hidden;
        opacity: 0;
      }

      :host(:is([${s.MEDIA_PREVIEW_IMAGE}], [${s.MEDIA_PREVIEW_TIME}])[dragging]) [part~="preview-box"] {
        transition-duration: var(--media-preview-transition-duration-in, .5s);
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        visibility: visible;
        opacity: 1;
      }

      @media (hover: hover) {
        :host(:is([${s.MEDIA_PREVIEW_IMAGE}], [${s.MEDIA_PREVIEW_TIME}]):hover) [part~="preview-box"] {
          transition-duration: var(--media-preview-transition-duration-in, .5s);
          transition-delay: var(--media-preview-transition-delay-in, .25s);
          visibility: visible;
          opacity: 1;
        }
      }

      media-preview-thumbnail,
      ::slotted(media-preview-thumbnail) {
        visibility: hidden;
        
        transition: visibility 0s .25s;
        transition-delay: calc(var(--media-preview-transition-delay-out, 0s) + var(--media-preview-transition-duration-out, .25s));
        background: var(--media-preview-thumbnail-background, var(--_preview-background));
        box-shadow: var(--media-preview-thumbnail-box-shadow, 0 0 4px rgb(0 0 0 / .2));
        max-width: var(--media-preview-thumbnail-max-width, 180px);
        max-height: var(--media-preview-thumbnail-max-height, 160px);
        min-width: var(--media-preview-thumbnail-min-width, 120px);
        min-height: var(--media-preview-thumbnail-min-height, 80px);
        border: var(--media-preview-thumbnail-border);
        border-radius: var(--media-preview-thumbnail-border-radius,
          var(--media-preview-border-radius) var(--media-preview-border-radius) 0 0);
      }

      :host([${s.MEDIA_PREVIEW_IMAGE}][dragging]) media-preview-thumbnail,
      :host([${s.MEDIA_PREVIEW_IMAGE}][dragging]) ::slotted(media-preview-thumbnail) {
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        visibility: visible;
      }

      @media (hover: hover) {
        :host([${s.MEDIA_PREVIEW_IMAGE}]:hover) media-preview-thumbnail,
        :host([${s.MEDIA_PREVIEW_IMAGE}]:hover) ::slotted(media-preview-thumbnail) {
          transition-delay: var(--media-preview-transition-delay-in, .25s);
          visibility: visible;
        }

        :host([${s.MEDIA_PREVIEW_TIME}]:hover) {
          --media-time-range-hover-display: block;
        }
      }

      media-preview-chapter-display,
      ::slotted(media-preview-chapter-display) {
        font-size: var(--media-font-size, 13px);
        line-height: 17px;
        min-width: 0;
        visibility: hidden;
        
        transition: min-width 0s, border-radius 0s, margin 0s, padding 0s, visibility 0s;
        transition-delay: calc(var(--media-preview-transition-delay-out, 0s) + var(--media-preview-transition-duration-out, .25s));
        background: var(--media-preview-chapter-background, var(--_preview-background));
        border-radius: var(--media-preview-chapter-border-radius,
          var(--media-preview-border-radius) var(--media-preview-border-radius)
          var(--media-preview-border-radius) var(--media-preview-border-radius));
        padding: var(--media-preview-chapter-padding, 3.5px 9px);
        margin: var(--media-preview-chapter-margin, 0 0 5px);
        text-shadow: var(--media-preview-chapter-text-shadow, 0 0 4px rgb(0 0 0 / .75));
      }

      :host([${s.MEDIA_PREVIEW_IMAGE}]) media-preview-chapter-display,
      :host([${s.MEDIA_PREVIEW_IMAGE}]) ::slotted(media-preview-chapter-display) {
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        border-radius: var(--media-preview-chapter-border-radius, 0);
        padding: var(--media-preview-chapter-padding, 3.5px 9px 0);
        margin: var(--media-preview-chapter-margin, 0);
        min-width: 100%;
      }

      media-preview-chapter-display[${s.MEDIA_PREVIEW_CHAPTER}],
      ::slotted(media-preview-chapter-display[${s.MEDIA_PREVIEW_CHAPTER}]) {
        visibility: visible;
      }

      media-preview-chapter-display:not([aria-valuetext]),
      ::slotted(media-preview-chapter-display:not([aria-valuetext])) {
        display: none;
      }

      media-preview-time-display,
      ::slotted(media-preview-time-display),
      media-time-display,
      ::slotted(media-time-display) {
        font-size: var(--media-font-size, 13px);
        line-height: 17px;
        min-width: 0;
        
        transition: min-width 0s, border-radius 0s;
        transition-delay: calc(var(--media-preview-transition-delay-out, 0s) + var(--media-preview-transition-duration-out, .25s));
        background: var(--media-preview-time-background, var(--_preview-background));
        border-radius: var(--media-preview-time-border-radius,
          var(--media-preview-border-radius) var(--media-preview-border-radius)
          var(--media-preview-border-radius) var(--media-preview-border-radius));
        padding: var(--media-preview-time-padding, 3.5px 9px);
        margin: var(--media-preview-time-margin, 0);
        text-shadow: var(--media-preview-time-text-shadow, 0 0 4px rgb(0 0 0 / .75));
        transform: translateX(min(
          max(calc(50% - var(--_box-width) / 2),
          calc(var(--_box-shift, 0))),
          calc(var(--_box-width) / 2 - 50%)
        ));
      }

      :host([${s.MEDIA_PREVIEW_IMAGE}]) media-preview-time-display,
      :host([${s.MEDIA_PREVIEW_IMAGE}]) ::slotted(media-preview-time-display) {
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        border-radius: var(--media-preview-time-border-radius,
          0 0 var(--media-preview-border-radius) var(--media-preview-border-radius));
        min-width: 100%;
      }

      :host([${s.MEDIA_PREVIEW_TIME}]:hover) {
        --media-time-range-hover-display: block;
      }

      [part~="arrow"],
      ::slotted([part~="arrow"]) {
        display: var(--media-box-arrow-display, inline-block);
        transform: translateX(min(
          max(calc(50% - var(--_box-width) / 2 + var(--media-box-arrow-offset)),
          calc(var(--_box-shift, 0))),
          calc(var(--_box-width) / 2 - 50% - var(--media-box-arrow-offset))
        ));
        
        border-color: transparent;
        border-top-color: var(--media-box-arrow-background, var(--_control-background));
        border-width: var(--media-box-arrow-border-width,
          var(--media-box-arrow-height, 5px) var(--media-box-arrow-width, 6px) 0);
        border-style: solid;
        justify-content: center;
        height: 0;
      }
    </style>
    <div id="preview-rail">
      <slot name="preview" part="box preview-box">
        <media-preview-thumbnail>
          <template shadowrootmode="${ya.shadowRootOptions.mode}">
            ${ya.getTemplateHTML({})}
          </template>
        </media-preview-thumbnail>
        <media-preview-chapter-display></media-preview-chapter-display>
        <media-preview-time-display></media-preview-time-display>
        <slot name="preview-arrow"><div part="arrow"></div></slot>
      </slot>
    </div>
    <div id="current-rail">
      <slot name="current" part="box current-box">
        
      </slot>
    </div>
  `}var _r=(t,e=t.mediaCurrentTime)=>{let i=Number.isFinite(t.mediaSeekableStart)?t.mediaSeekableStart:0,r=Number.isFinite(t.mediaDuration)?t.mediaDuration:t.mediaSeekableEnd;if(Number.isNaN(r))return 0;let a=(e-i)/(r-i);return Math.max(0,Math.min(a,1))},xs=(t,e=t.range.valueAsNumber)=>{let i=Number.isFinite(t.mediaSeekableStart)?t.mediaSeekableStart:0,r=Number.isFinite(t.mediaDuration)?t.mediaDuration:t.mediaSeekableEnd;return Number.isNaN(r)?0:e*(r-i)+i},ci=class extends Be{constructor(){super(),B(this,Ma),B(this,Tr),B(this,Sr),B(this,Ir),B(this,Ra),B(this,di),B(this,Da),B(this,Ct,null),B(this,$e,void 0),B(this,br,void 0),B(this,si,void 0),B(this,Ar,void 0),B(this,gr,void 0),B(this,ni,void 0),B(this,li,void 0),B(this,Ot,void 0),B(this,Ut,void 0),B(this,oi,()=>{ne(this,Ma,Os).call(this)?O(this,$e).start():O(this,$e).stop()}),B(this,La,r=>{this.dragging||(At(r)&&(this.range.valueAsNumber=r),O(this,Ut)||this.updateBar())}),this.shadowRoot.querySelector("#track").insertAdjacentHTML("afterbegin",'<div id="buffered" part="buffered"></div>'),se(this,br,this.shadowRoot.querySelectorAll('[part~="box"]')),se(this,Ar,this.shadowRoot.querySelector('[part~="preview-box"]')),se(this,gr,this.shadowRoot.querySelector('[part~="current-box"]'));let i=getComputedStyle(this);se(this,ni,parseInt(i.getPropertyValue("--media-box-padding-left"))),se(this,li,parseInt(i.getPropertyValue("--media-box-padding-right"))),se(this,$e,new fr(this.range,O(this,La),60))}static get observedAttributes(){return[...super.observedAttributes,s.MEDIA_PAUSED,s.MEDIA_DURATION,s.MEDIA_SEEKABLE,s.MEDIA_CURRENT_TIME,s.MEDIA_PREVIEW_IMAGE,s.MEDIA_PREVIEW_TIME,s.MEDIA_PREVIEW_CHAPTER,s.MEDIA_BUFFERED,s.MEDIA_PLAYBACK_RATE,s.MEDIA_LOADING,s.MEDIA_ENDED]}connectedCallback(){var e;super.connectedCallback(),this.range.setAttribute("aria-label",y("seek")),O(this,oi).call(this),se(this,Ct,this.getRootNode()),(e=O(this,Ct))==null||e.addEventListener("transitionstart",this)}disconnectedCallback(){var e;super.disconnectedCallback(),O(this,$e).stop(),(e=O(this,Ct))==null||e.removeEventListener("transitionstart",this),se(this,Ct,null)}attributeChangedCallback(e,i,r){super.attributeChangedCallback(e,i,r),i!=r&&(e===s.MEDIA_CURRENT_TIME||e===s.MEDIA_PAUSED||e===s.MEDIA_ENDED||e===s.MEDIA_LOADING||e===s.MEDIA_DURATION||e===s.MEDIA_SEEKABLE?(O(this,$e).update({start:_r(this),duration:this.mediaSeekableEnd-this.mediaSeekableStart,playbackRate:this.mediaPlaybackRate}),O(this,oi).call(this),gl(this)):e===s.MEDIA_BUFFERED&&this.updateBufferedBar(),(e===s.MEDIA_DURATION||e===s.MEDIA_SEEKABLE)&&(this.mediaChaptersCues=O(this,Ot),this.updateBar()))}get mediaChaptersCues(){return O(this,Ot)}set mediaChaptersCues(e){var i;se(this,Ot,e),this.updateSegments((i=O(this,Ot))==null?void 0:i.map(r=>({start:_r(this,r.startTime),end:_r(this,r.endTime)})))}get mediaPaused(){return T(this,s.MEDIA_PAUSED)}set mediaPaused(e){S(this,s.MEDIA_PAUSED,e)}get mediaLoading(){return T(this,s.MEDIA_LOADING)}set mediaLoading(e){S(this,s.MEDIA_LOADING,e)}get mediaDuration(){return J(this,s.MEDIA_DURATION)}set mediaDuration(e){j(this,s.MEDIA_DURATION,e)}get mediaCurrentTime(){return J(this,s.MEDIA_CURRENT_TIME)}set mediaCurrentTime(e){j(this,s.MEDIA_CURRENT_TIME,e)}get mediaPlaybackRate(){return J(this,s.MEDIA_PLAYBACK_RATE,1)}set mediaPlaybackRate(e){j(this,s.MEDIA_PLAYBACK_RATE,e)}get mediaBuffered(){let e=this.getAttribute(s.MEDIA_BUFFERED);return e?e.split(" ").map(i=>i.split(":").map(r=>+r)):[]}set mediaBuffered(e){if(!e){this.removeAttribute(s.MEDIA_BUFFERED);return}let i=e.map(r=>r.join(":")).join(" ");this.setAttribute(s.MEDIA_BUFFERED,i)}get mediaSeekable(){let e=this.getAttribute(s.MEDIA_SEEKABLE);if(e)return e.split(":").map(i=>+i)}set mediaSeekable(e){if(e==null){this.removeAttribute(s.MEDIA_SEEKABLE);return}this.setAttribute(s.MEDIA_SEEKABLE,e.join(":"))}get mediaSeekableEnd(){var e;let[,i=this.mediaDuration]=(e=this.mediaSeekable)!=null?e:[];return i}get mediaSeekableStart(){var e;let[i=0]=(e=this.mediaSeekable)!=null?e:[];return i}get mediaPreviewImage(){return D(this,s.MEDIA_PREVIEW_IMAGE)}set mediaPreviewImage(e){L(this,s.MEDIA_PREVIEW_IMAGE,e)}get mediaPreviewTime(){return J(this,s.MEDIA_PREVIEW_TIME)}set mediaPreviewTime(e){j(this,s.MEDIA_PREVIEW_TIME,e)}get mediaEnded(){return T(this,s.MEDIA_ENDED)}set mediaEnded(e){S(this,s.MEDIA_ENDED,e)}updateBar(){super.updateBar(),this.updateBufferedBar(),this.updateCurrentBox()}updateBufferedBar(){var e;let i=this.mediaBuffered;if(!i.length)return;let r;if(this.mediaEnded)r=1;else{let o=this.mediaCurrentTime,[,n=this.mediaSeekableStart]=(e=i.find(([d,c])=>d<=o&&o<=c))!=null?e:[];r=_r(this,n)}let{style:a}=C(this.shadowRoot,"#buffered");a.setProperty("width",`${r*100}%`)}updateCurrentBox(){if(!this.shadowRoot.querySelector('slot[name="current"]').assignedElements().length)return;let i=C(this.shadowRoot,"#current-rail"),r=C(this.shadowRoot,'[part~="current-box"]'),a=ne(this,Tr,Oa).call(this,O(this,gr)),o=ne(this,Sr,Ua).call(this,a,this.range.valueAsNumber),n=ne(this,Ir,Pa).call(this,a,this.range.valueAsNumber);i.style.transform=`translateX(${o})`,i.style.setProperty("--_range-width",`${a.range.width}`),r.style.setProperty("--_box-shift",`${n}`),r.style.setProperty("--_box-width",`${a.box.width}px`),r.style.setProperty("visibility","initial")}handleEvent(e){switch(super.handleEvent(e),e.type){case"input":ne(this,Da,Ps).call(this);break;case"pointermove":ne(this,Ra,Us).call(this,e);break;case"pointerup":O(this,Ut)&&se(this,Ut,!1);break;case"pointerdown":se(this,Ut,!0);break;case"pointerleave":ne(this,di,yr).call(this,null);break;case"transitionstart":ve(e.target,this)&&setTimeout(()=>O(this,oi).call(this),0);break}}};Ct=new WeakMap;$e=new WeakMap;br=new WeakMap;si=new WeakMap;Ar=new WeakMap;gr=new WeakMap;ni=new WeakMap;li=new WeakMap;Ot=new WeakMap;Ut=new WeakMap;oi=new WeakMap;Ma=new WeakSet;Os=function(){return this.isConnected&&!this.mediaPaused&&!this.mediaLoading&&!this.mediaEnded&&this.mediaSeekableEnd>0&&Ii(this)};La=new WeakMap;Tr=new WeakSet;Oa=function(t){var e;let r=((e=this.getAttribute("bounds")?Ce(this,`#${this.getAttribute("bounds")}`):this.parentElement)!=null?e:this).getBoundingClientRect(),a=this.range.getBoundingClientRect(),o=t.offsetWidth,n=-(a.left-r.left-o/2),d=r.right-a.left-o/2;return{box:{width:o,min:n,max:d},bounds:r,range:a}};Sr=new WeakSet;Ua=function(t,e){let i=`${e*100}%`,{width:r,min:a,max:o}=t.box;if(!r)return i;if(Number.isNaN(a)||(i=`max(${`calc(1 / var(--_range-width) * 100 * ${a}% + var(--media-box-padding-left))`}, ${i})`),!Number.isNaN(o)){let d=`calc(1 / var(--_range-width) * 100 * ${o}% - var(--media-box-padding-right))`;i=`min(${i}, ${d})`}return i};Ir=new WeakSet;Pa=function(t,e){let{width:i,min:r,max:a}=t.box,o=e*t.range.width;if(o<r+O(this,ni)){let n=t.range.left-t.bounds.left-O(this,ni);return`${o-i/2+n}px`}if(o>a-O(this,li)){let n=t.bounds.right-t.range.right-O(this,li);return`${o+i/2-n-t.range.width}px`}return 0};Ra=new WeakSet;Us=function(t){let e=[...O(this,br)].some(I=>t.composedPath().includes(I));if(!this.dragging&&(e||!t.composedPath().includes(this))){ne(this,di,yr).call(this,null);return}let i=this.mediaSeekableEnd;if(!i)return;let r=C(this.shadowRoot,"#preview-rail"),a=C(this.shadowRoot,'[part~="preview-box"]'),o=ne(this,Tr,Oa).call(this,O(this,Ar)),n=(t.clientX-o.range.left)/o.range.width;n=Math.max(0,Math.min(1,n));let d=ne(this,Sr,Ua).call(this,o,n),c=ne(this,Ir,Pa).call(this,o,n);r.style.transform=`translateX(${d})`,r.style.setProperty("--_range-width",`${o.range.width}`),a.style.setProperty("--_box-shift",`${c}`),a.style.setProperty("--_box-width",`${o.box.width}px`);let b=Math.round(O(this,si))-Math.round(n*i);Math.abs(b)<1&&n>.01&&n<.99||(se(this,si,n*i),ne(this,di,yr).call(this,O(this,si)))};di=new WeakSet;yr=function(t){this.dispatchEvent(new l.CustomEvent(m.MEDIA_PREVIEW_REQUEST,{composed:!0,bubbles:!0,detail:t}))};Da=new WeakSet;Ps=function(){O(this,$e).stop();let t=xs(this);this.dispatchEvent(new l.CustomEvent(m.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:t}))};ci.shadowRootOptions={mode:"open"};ci.getContainerTemplateHTML=bl;l.customElements.get("media-time-range")||l.customElements.define("media-time-range",ci);var Ha=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},Ee=(t,e,i)=>(Ha(t,e,"read from private field"),i?i.call(t):e.get(t)),st=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Fa=(t,e,i,r)=>(Ha(t,e,"write to private field"),r?r.call(t,i):e.set(t,i),i),Ke=(t,e,i)=>(Ha(t,e,"access private method"),i),Pt,Ie,Rr,Wa,Hs,Mr,Ba,ui,kr,wr,xa,Ve={REMAINING:"remaining",SHOW_DURATION:"showduration",NO_TOGGLE:"notoggle"},Ns=[...Object.values(Ve),s.MEDIA_CURRENT_TIME,s.MEDIA_DURATION,s.MEDIA_SEEKABLE],Fs=["Enter"," "],Al="&nbsp;/&nbsp;",Na=(t,{timesSep:e=Al}={})=>{var i,r;let a=(i=t.mediaCurrentTime)!=null?i:0,[,o]=(r=t.mediaSeekable)!=null?r:[],n=0;Number.isFinite(t.mediaDuration)?n=t.mediaDuration:Number.isFinite(o)&&(n=o);let d=t.remaining?at(0-(n-a)):at(a);return t.showDuration?`${d}${e}${at(n)}`:d},Tl=t=>{var e;let i=t.mediaCurrentTime,[,r]=(e=t.mediaSeekable)!=null?e:[],a=null;if(Number.isFinite(t.mediaDuration)?a=t.mediaDuration:Number.isFinite(r)&&(a=r),i==null||a===null){t.setAttribute("aria-description",y("video not loaded, unknown time."));return}let o=t.remaining?rt(0-(a-i)):rt(i);if(!t.showDuration){t.setAttribute("aria-description",o);return}let n=rt(a),d=y("{currentTime} of {totalTime}",{currentTime:o,totalTime:n});t.setAttribute("aria-description",d)};function Sl(t,e){return`
    <slot>${Na(e)}</slot>
  `}var Il=t=>{t.setAttribute("aria-label",y("playback time"))},Lr=class extends oe{constructor(){super(),st(this,Wa),st(this,Mr),st(this,ui),st(this,wr),st(this,Pt,void 0),st(this,Ie,null),st(this,Rr,e=>{let{metaKey:i,altKey:r,key:a}=e;if(i||r||!Fs.includes(a)){this.removeEventListener("keyup",Ee(this,Ie));return}this.addEventListener("keyup",Ee(this,Ie))}),Fa(this,Pt,this.shadowRoot.querySelector("slot")),Ee(this,Pt).innerHTML=`${Na(this)}`}static get observedAttributes(){return[...super.observedAttributes,...Ns,"disabled"]}connectedCallback(){let{style:e}=C(this.shadowRoot,":host(:hover:not([notoggle]))");e.setProperty("cursor","var(--media-cursor, pointer)"),e.setProperty("background","var(--media-control-hover-background, rgba(50 50 70 / .7))"),this.setAttribute("aria-label",y("playback time")),Ke(this,ui,kr).call(this),super.connectedCallback()}toggleTimeDisplay(){this.noToggle||(this.hasAttribute("remaining")?this.removeAttribute("remaining"):this.setAttribute("remaining",""))}disconnectedCallback(){this.disable(),Ke(this,Mr,Ba).call(this),super.disconnectedCallback()}attributeChangedCallback(e,i,r){Il(this),Ns.includes(e)?this.update():e==="disabled"&&r!==i?r==null?Ke(this,ui,kr).call(this):Ke(this,wr,xa).call(this):e===Ve.NO_TOGGLE&&r!==i&&(this.noToggle?Ke(this,wr,xa).call(this):Ke(this,ui,kr).call(this)),super.attributeChangedCallback(e,i,r)}enable(){this.noToggle||(this.tabIndex=0)}disable(){this.tabIndex=-1}get remaining(){return T(this,Ve.REMAINING)}set remaining(e){S(this,Ve.REMAINING,e)}get showDuration(){return T(this,Ve.SHOW_DURATION)}set showDuration(e){S(this,Ve.SHOW_DURATION,e)}get noToggle(){return T(this,Ve.NO_TOGGLE)}set noToggle(e){S(this,Ve.NO_TOGGLE,e)}get mediaDuration(){return J(this,s.MEDIA_DURATION)}set mediaDuration(e){j(this,s.MEDIA_DURATION,e)}get mediaCurrentTime(){return J(this,s.MEDIA_CURRENT_TIME)}set mediaCurrentTime(e){j(this,s.MEDIA_CURRENT_TIME,e)}get mediaSeekable(){let e=this.getAttribute(s.MEDIA_SEEKABLE);if(e)return e.split(":").map(i=>+i)}set mediaSeekable(e){if(e==null){this.removeAttribute(s.MEDIA_SEEKABLE);return}this.setAttribute(s.MEDIA_SEEKABLE,e.join(":"))}update(){let e=Na(this);Tl(this),e!==Ee(this,Pt).innerHTML&&(Ee(this,Pt).innerHTML=e)}};Pt=new WeakMap;Ie=new WeakMap;Rr=new WeakMap;Wa=new WeakSet;Hs=function(){Ee(this,Ie)||(Fa(this,Ie,t=>{let{key:e}=t;if(!Fs.includes(e)){this.removeEventListener("keyup",Ee(this,Ie));return}this.toggleTimeDisplay()}),this.addEventListener("keydown",Ee(this,Rr)),this.addEventListener("click",this.toggleTimeDisplay))};Mr=new WeakSet;Ba=function(){Ee(this,Ie)&&(this.removeEventListener("keyup",Ee(this,Ie)),this.removeEventListener("keydown",Ee(this,Rr)),this.removeEventListener("click",this.toggleTimeDisplay),Fa(this,Ie,null))};ui=new WeakSet;kr=function(){!this.noToggle&&!this.hasAttribute("disabled")&&(this.setAttribute("role","button"),this.enable(),Ke(this,Wa,Hs).call(this))};wr=new WeakSet;xa=function(){this.removeAttribute("role"),this.disable(),Ke(this,Mr,Ba).call(this)};Lr.getSlotTemplateHTML=Sl;l.customElements.get("media-time-display")||l.customElements.define("media-time-display",Lr);var Ws=`<svg aria-hidden="true" viewBox="0 0 28 24">
  <path d="M24 3H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h20a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1Zm-1 16H5V5h18v14Zm-3-8h-7v5h7v-5Z"/>
</svg>`;function yl(t){return`
    <style>
      :host([${s.MEDIA_IS_PIP}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      :host(:not([${s.MEDIA_IS_PIP}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${s.MEDIA_IS_PIP}]) slot[name=tooltip-enter],
      :host(:not([${s.MEDIA_IS_PIP}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter">${Ws}</slot>
      <slot name="exit">${Ws}</slot>
    </slot>
  `}function kl(){return`
    <slot name="tooltip-enter">${y("Enter picture in picture mode")}</slot>
    <slot name="tooltip-exit">${y("Exit picture in picture mode")}</slot>
  `}var Bs=t=>{let e=t.mediaIsPip?y("exit picture in picture mode"):y("enter picture in picture mode");t.setAttribute("aria-label",e)},hi=class extends z{static get observedAttributes(){return[...super.observedAttributes,s.MEDIA_IS_PIP,s.MEDIA_PIP_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),Bs(this)}attributeChangedCallback(e,i,r){super.attributeChangedCallback(e,i,r),e===s.MEDIA_IS_PIP&&Bs(this)}get mediaPipUnavailable(){return D(this,s.MEDIA_PIP_UNAVAILABLE)}set mediaPipUnavailable(e){L(this,s.MEDIA_PIP_UNAVAILABLE,e)}get mediaIsPip(){return T(this,s.MEDIA_IS_PIP)}set mediaIsPip(e){S(this,s.MEDIA_IS_PIP,e)}handleClick(){let e=this.mediaIsPip?m.MEDIA_EXIT_PIP_REQUEST:m.MEDIA_ENTER_PIP_REQUEST;this.dispatchEvent(new l.CustomEvent(e,{composed:!0,bubbles:!0}))}};hi.getSlotTemplateHTML=yl;hi.getTooltipContentHTML=kl;l.customElements.get("media-pip-button")||l.customElements.define("media-pip-button",hi);var Vs=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},wl=(t,e,i)=>(Vs(t,e,"read from private field"),i?i.call(t):e.get(t)),Ml=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Ll=(t,e,i,r)=>(Vs(t,e,"write to private field"),r?r.call(t,i):e.set(t,i),i),Dr,Rl=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M16 3v2.5h3.5V9H22V3h-6ZM4 9h2.5V5.5H10V3H4v6Zm15.5 9.5H16V21h6v-6h-2.5v3.5ZM6.5 15H4v6h6v-2.5H6.5V15Z"/>
</svg>`,Dl=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M18.5 6.5V3H16v6h6V6.5h-3.5ZM16 21h2.5v-3.5H22V15h-6v6ZM4 17.5h3.5V21H10v-6H4v2.5Zm3.5-11H4V9h6V3H7.5v3.5Z"/>
</svg>`;function Cl(t){return`
    <style>
      :host([${s.MEDIA_IS_FULLSCREEN}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      
      :host(:not([${s.MEDIA_IS_FULLSCREEN}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${s.MEDIA_IS_FULLSCREEN}]) slot[name=tooltip-enter],
      :host(:not([${s.MEDIA_IS_FULLSCREEN}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter">${Rl}</slot>
      <slot name="exit">${Dl}</slot>
    </slot>
  `}function Ol(){return`
    <slot name="tooltip-enter">${y("Enter fullscreen mode")}</slot>
    <slot name="tooltip-exit">${y("Exit fullscreen mode")}</slot>
  `}var $s=t=>{let e=t.mediaIsFullscreen?y("exit fullscreen mode"):y("enter fullscreen mode");t.setAttribute("aria-label",e)},mi=class extends z{constructor(){super(...arguments),Ml(this,Dr,null)}static get observedAttributes(){return[...super.observedAttributes,s.MEDIA_IS_FULLSCREEN,s.MEDIA_FULLSCREEN_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),$s(this)}attributeChangedCallback(e,i,r){super.attributeChangedCallback(e,i,r),e===s.MEDIA_IS_FULLSCREEN&&$s(this)}get mediaFullscreenUnavailable(){return D(this,s.MEDIA_FULLSCREEN_UNAVAILABLE)}set mediaFullscreenUnavailable(e){L(this,s.MEDIA_FULLSCREEN_UNAVAILABLE,e)}get mediaIsFullscreen(){return T(this,s.MEDIA_IS_FULLSCREEN)}set mediaIsFullscreen(e){S(this,s.MEDIA_IS_FULLSCREEN,e)}handleClick(e){Ll(this,Dr,e);let i=wl(this,Dr)instanceof PointerEvent,r=this.mediaIsFullscreen?new l.CustomEvent(m.MEDIA_EXIT_FULLSCREEN_REQUEST,{composed:!0,bubbles:!0}):new l.CustomEvent(m.MEDIA_ENTER_FULLSCREEN_REQUEST,{composed:!0,bubbles:!0,detail:i});this.dispatchEvent(r)}};Dr=new WeakMap;mi.getSlotTemplateHTML=Cl;mi.getTooltipContentHTML=Ol;l.customElements.get("media-fullscreen-button")||l.customElements.define("media-fullscreen-button",mi);var Gs=(t,e,i)=>{if(!e.has(t))throw TypeError("Cannot "+i)},pi=(t,e,i)=>(Gs(t,e,"read from private field"),i?i.call(t):e.get(t)),Ks=(t,e,i)=>{if(e.has(t))throw TypeError("Cannot add the same private member more than once");e instanceof WeakSet?e.add(t):e.set(t,i)},Ei=(t,e,i,r)=>(Gs(t,e,"write to private field"),r?r.call(t,i):e.set(t,i),i),ye,Or,Cr={LOADING_DELAY:"loadingdelay",NO_AUTOHIDE:"noautohide"},qs=500,Ul=`
<svg aria-hidden="true" viewBox="0 0 100 100">
  <path d="M73,50c0-12.7-10.3-23-23-23S27,37.3,27,50 M30.9,50c0-10.5,8.5-19.1,19.1-19.1S69.1,39.5,69.1,50">
    <animateTransform
       attributeName="transform"
       attributeType="XML"
       type="rotate"
       dur="1s"
       from="0 50 50"
       to="360 50 50"
       repeatCount="indefinite" />
  </path>
</svg>
`;function Pl(t){return`
    <style>
      :host {
        display: var(--media-control-display, var(--media-loading-indicator-display, inline-block));
        vertical-align: middle;
        box-sizing: border-box;
        --_loading-indicator-delay: var(--media-loading-indicator-transition-delay, ${qs}ms);
      }

      #status {
        color: rgba(0,0,0,0);
        width: 0px;
        height: 0px;
      }

      :host slot[name=icon] > *,
      :host ::slotted([slot=icon]) {
        opacity: var(--media-loading-indicator-opacity, 0);
        transition: opacity 0.15s;
      }

      :host([${s.MEDIA_LOADING}]:not([${s.MEDIA_PAUSED}])) slot[name=icon] > *,
      :host([${s.MEDIA_LOADING}]:not([${s.MEDIA_PAUSED}])) ::slotted([slot=icon]) {
        opacity: var(--media-loading-indicator-opacity, 1);
        transition: opacity 0.15s var(--_loading-indicator-delay);
      }

      :host #status {
        visibility: var(--media-loading-indicator-opacity, hidden);
        transition: visibility 0.15s;
      }

      :host([${s.MEDIA_LOADING}]:not([${s.MEDIA_PAUSED}])) #status {
        visibility: var(--media-loading-indicator-opacity, visible);
        transition: visibility 0.15s var(--_loading-indicator-delay);
      }

      svg, img, ::slotted(svg), ::slotted(img) {
        width: var(--media-loading-indicator-icon-width);
        height: var(--media-loading-indicator-icon-height, 100px);
        fill: var(--media-icon-color, var(--media-primary-color, rgb(238 238 238)));
        vertical-align: middle;
      }
    </style>

    <slot name="icon">${Ul}</slot>
    <div id="status" role="status" aria-live="polite">${y("media loading")}</div>
  `}var vi=class extends l.HTMLElement{constructor(){if(super(),Ks(this,ye,void 0),Ks(this,Or,qs),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=F(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[k.MEDIA_CONTROLLER,s.MEDIA_PAUSED,s.MEDIA_LOADING,Cr.LOADING_DELAY]}attributeChangedCallback(e,i,r){var a,o,n,d,c;e===Cr.LOADING_DELAY&&i!==r?this.loadingDelay=Number(r):e===k.MEDIA_CONTROLLER&&(i&&((o=(a=pi(this,ye))==null?void 0:a.unassociateElement)==null||o.call(a,this),Ei(this,ye,null)),r&&this.isConnected&&(Ei(this,ye,(n=this.getRootNode())==null?void 0:n.getElementById(r)),(c=(d=pi(this,ye))==null?void 0:d.associateElement)==null||c.call(d,this)))}connectedCallback(){var e,i,r;let a=this.getAttribute(k.MEDIA_CONTROLLER);a&&(Ei(this,ye,(e=this.getRootNode())==null?void 0:e.getElementById(a)),(r=(i=pi(this,ye))==null?void 0:i.associateElement)==null||r.call(i,this))}disconnectedCallback(){var e,i;(i=(e=pi(this,ye))==null?void 0:e.unassociateElement)==null||i.call(e,this),Ei(this,ye,null)}get loadingDelay(){return pi(this,Or)}set loadingDelay(e){Ei(this,Or,e);let{style:i}=C(this.shadowRoot,":host");i.setProperty("--_loading-indicator-delay",`var(--media-loading-indicator-transition-delay, ${e}ms)`)}get mediaPaused(){return T(this,s.MEDIA_PAUSED)}set mediaPaused(e){S(this,s.MEDIA_PAUSED,e)}get mediaLoading(){return T(this,s.MEDIA_LOADING)}set mediaLoading(e){S(this,s.MEDIA_LOADING,e)}get mediaController(){return D(this,k.MEDIA_CONTROLLER)}set mediaController(e){L(this,k.MEDIA_CONTROLLER,e)}get noAutohide(){return T(this,Cr.NO_AUTOHIDE)}set noAutohide(e){S(this,Cr.NO_AUTOHIDE,e)}};ye=new WeakMap;Or=new WeakMap;vi.shadowRootOptions={mode:"open"};vi.getTemplateHTML=Pl;l.customElements.get("media-loading-indicator")||l.customElements.define("media-loading-indicator",vi);
