System.register(["jimu-core/emotion","jimu-core","jimu-theme","jimu-ui","jimu-for-builder"],function(e,t){var i={},o={},s={},n={},r={};return{setters:[function(e){i.jsx=e.jsx},function(e){o.ReactRedux=e.ReactRedux,o.classNames=e.classNames,o.css=e.css,o.hooks=e.hooks,o.polished=e.polished},function(e){s.ThemeSwitchComponent=e.ThemeSwitchComponent,s.useTheme=e.useTheme,s.useTheme2=e.useTheme2,s.useUseTheme2=e.useUseTheme2},function(e){n.Link=e.Link,n.Tooltip=e.Tooltip,n.defaultMessages=e.defaultMessages,n.hooks=e.hooks},function(e){r.getAppConfigAction=e.getAppConfigAction}],execute:function(){e((()=>{"use strict";var e={79244(e){e.exports=o},67386(e){e.exports=i},4108(e){e.exports=r},1888(e){e.exports=s},14321(e){e.exports=n}};const t={};function l(i){const o=t[i];if(void 0!==o)return o.exports;const s=t[i]={exports:{}};return e[i](s,s.exports,l),s.exports}l.d=(e,t)=>{if(Array.isArray(t))for(var i=0;i<t.length;){var o=t[i++],s=t[i++];l.o(e,o)?0===s&&i++:0===s?Object.defineProperty(e,o,{enumerable:!0,value:t[i++]}):Object.defineProperty(e,o,{enumerable:!0,get:s})}else for(var o in t)l.o(t,o)&&!l.o(e,o)&&Object.defineProperty(e,o,{enumerable:!0,get:t[o]})},l.o=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),l.r=e=>{Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},l.p="";let u={};l.p=window.jimuConfig.baseUrl,l.r(u),l.d(u,{default:()=>y});var c=l(67386),a=l(79244),d=l(1888),m=l(14321),p=l(4108);const f=["default","primary","secondary","tertiary","danger","link"],g=(e,t,i,o,s)=>a.css`
    ${s?"min-width: 100%;":"min-width: 360px;"}
    display: grid;
    grid-template-columns: ${s?"repeat(2, 1fr)":"1fr 1fr 1fr"};
    gap: ${e.sys.spacing[3]};
    padding: ${e.sys.spacing[5]};
    .button-item{
      width: 100%;
      font-size: ${a.polished.rem(13)};
    }
    .button-item.jimu-link-link {
      text-decoration: underline;
    }
    .quick-style-item{
      padding: ${e.sys.spacing[2]};
      margin: 2px;
      &.quick-style-item-selected{
        outline: 2px solid ${t.sys.color.primary.light};
      }
      ${i||"tertiary"!==o?"":"color: inherit;"}
      background-color: ${e.sys.color.surface.background};
      color: ${e.sys.color.surface.backgroundText};
      cursor: pointer;
    }
  `,y={QuickStyle:e=>{var t,i,o;const{widgetId:s}=e,{isMobileType:n}=e,r=m.hooks.useClassicTheme(),l=a.ReactRedux.useSelector(e=>{var t;return null===(t=(e.appStateInBuilder?e.appStateInBuilder:e).appConfig.widgets[s])||void 0===t?void 0:t.config}),u=!(null===(t=null==l?void 0:l.styleConfig)||void 0===t?void 0:t.useCustom)&&(null===(o=null===(i=null==l?void 0:l.styleConfig)||void 0===i?void 0:i.themeStyle)||void 0===o?void 0:o.quickStyleType)||"default",y=(0,d.useTheme)(),h=(0,d.useTheme2)(),x=(0,d.useUseTheme2)(),v=window.jimuConfig.isBuilder!==x?h:y,T=window.jimuConfig.isBuilder!==x?y:h,j=a.hooks.useTranslation(m.defaultMessages);return(0,c.jsx)("div",{css:g(v,T,r,u,n),children:(0,c.jsx)(d.ThemeSwitchComponent,{useTheme2:window.jimuConfig.isBuilder,children:f.map((e,t)=>(0,c.jsx)("div",{className:(0,a.classNames)("quick-style-item",{"quick-style-item-selected":u===e}),onClick:()=>{(e=>{let t=l.setIn(["styleConfig","useCustom"],!1);t=t.setIn(["styleConfig","themeStyle","quickStyleType"],e),t=t.set("styleConfig",t.styleConfig.without("customStyle")),(0,p.getAppConfigAction)().editWidgetConfig(s,t).exec()})(e)},children:(0,c.jsx)(m.Tooltip,{title:j(`${e}Button`),children:(0,c.jsx)(m.Link,{role:"button",color:r||"tertiary"!==e?null:"inherit",className:"button-item text-truncate",type:e,children:j("variableButton")})})},t))})})}};return u})())}}});