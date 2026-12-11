import{$ as Ki$1,$t as Uo,A as GI,Ai as w1,An as Zu,At as Qg,B as Ho,Bt as St$1,Ci as ue,Cn as Yi$1,D as Fr,Dn as Zi$1,Dt as QI,En as Zg,Er as jr,Et as Q,Fi as xe,Fn as _t,Fr as kn,G as Io,Gr as nE,H as I1,Hi as zJ,Ii as y,In as _v,It as Rn,Ji as e,K as It$1,Ki as zs,Kr as nL,L as HT,Li as yF,Lr as la,M as Gn,Mi as wg,Mr as kc,Ni as wt,Nn as _F,Nt as Qu,Oi as vL,P as Gs,Pn as _le,Pr as ke,Pt as Re,Qr as pL,Rn as aM,Si as uL,St as PF,T as Ese,Ti as ut,Tn as Z,Tr as jo,Tt as Pt,U as IY,Ut as TF,Vt as Sv,Wi as ze,Wn as ble,X as Ju,Xr as pE,Xt as Ud,Y as Jj,Yn as d0,Z as Ke,Zr as pF,_i as tg,_n as Xg,_r as gF,_t as O,ai as pv,an as Vo,at as Ln,b as DF,bn as Xw,br as gt,bt as Ov,c as AF,cn as W$1,cr as fA,ct as MF,di as rY,en as Us,f as Ale,fn as X,ft as Mn,g as Bt,gi as tE,gt as Nv,hi as t$,hr as g,i as $Y,in as Vh,ir as ee,it as Le,j as Gi,jr as kb,jt as Qi$1,ki as w,kr as k,lt as Mb,m as BJ,mi as sv,n as $,nn as VJ,nr as eE,oi as q$1,pr as fy,pt as N,q as J,qn as cL,qr as ne,ri as pt,rt as L,s as $s,si as q2,sn as Vy,sr as f$1,u as Ae,un as Ws,ut as Mc,vr as gL,w as E,wi as ur,wr as it$1,xn as Ye,xr as gv,xt as P,yn as Xu,yt as On,z as Hb,zn as aa$1,zr as lt,zt as Sl}from"./main-C3RBIEPR.js";import{a as R2,d as l3,g as s1,h as q2$1,i as O2,l as e4,n as I2,p as n3,r as J1,s as a4,t as C1,u as f4}from"./chunk-uU2sC1py.js";var Yt=class{_box;_destroyed=new E;_resizeSubject=new E;_resizeObserver;_elementObservables=/* @__PURE__ */ new Map;constructor(o){this._box=o,typeof ResizeObserver<`u`&&(this._resizeObserver=new ResizeObserver(e=>this._resizeSubject.next(e)))}observe(o){return this._elementObservables.has(o)||this._elementObservables.set(o,new O(e=>{let t=this._resizeSubject.subscribe(e);return this._resizeObserver?.observe(o,{box:this._box}),()=>{this._resizeObserver?.unobserve(o),t.unsubscribe(),this._elementObservables.delete(o)}}).pipe(X(e=>e.filter(t=>t.target===o)),ue(e=>e.length>0),kc({bufferSize:1,refCount:!0}),It$1(this._destroyed))),this._elementObservables.get(o)}destroy(){this._destroyed.next(),this._destroyed.complete(),this._resizeSubject.complete(),this._elementObservables.clear()}};var Qn=(()=>{class n{_cleanupErrorListener;_observers=/* @__PURE__ */ new Map;_ngZone=f$1(N);constructor(){}ngOnDestroy(){for(let[,e]of this._observers)e.destroy();this._observers.clear(),this._cleanupErrorListener?.()}observe(e,t){let i=t?.box||`content-box`;return this._observers.has(i)||this._observers.set(i,new Yt(i)),this._observers.get(i).observe(e)}static ɵfac=function(t){return new(t||n)};static ɵprov=w({token:n,factory:n.ɵfac})}return n})();var Ie=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵdir=W$1({type:n,selectors:[[`mat-label`]]})}return n})();var Qi=new y(`MatError`);var Kt=(()=>{class n{align=`start`;id=f$1(Ln).getId(`mat-mdc-hint-`);static ɵfac=function(t){return new(t||n)};static ɵdir=W$1({type:n,selectors:[[`mat-hint`]],hostAttrs:[1,`mat-mdc-form-field-hint`,`mat-mdc-form-field-bottom-align`],hostVars:4,hostBindings:function(t,i){t&2&&(jo(`id`,i.id),St$1(`align`,null),kn(`mat-mdc-form-field-hint-end`,i.align===`end`))},inputs:{align:`align`,id:`id`}})}return n})();var Zi=new y(`MatPrefix`);var Yi=new y(`MatSuffix`);var ti=new y(`FloatingLabelParent`);var Zn=(()=>{class n{_elementRef=f$1(ne);get floating(){return this._floating}set floating(e){this._floating=e,this.monitorResize&&this._handleResize()}_floating=!1;get monitorResize(){return this._monitorResize}set monitorResize(e){this._monitorResize=e,this._monitorResize?this._subscribeToResize():this._resizeSubscription.unsubscribe()}_monitorResize=!1;_resizeObserver=f$1(Qn);_ngZone=f$1(N);_parent=f$1(ti);_resizeSubscription=new Q;ngOnDestroy(){this._resizeSubscription.unsubscribe()}getWidth(){return Ki(this._elementRef.nativeElement)}get element(){return this._elementRef.nativeElement}_handleResize(){setTimeout(()=>this._parent._handleLabelResized())}_subscribeToResize(){this._resizeSubscription.unsubscribe(),this._ngZone.runOutsideAngular(()=>{this._resizeSubscription=this._resizeObserver.observe(this._elementRef.nativeElement,{box:`border-box`}).subscribe(()=>this._handleResize())})}static ɵfac=function(t){return new(t||n)};static ɵdir=W$1({type:n,selectors:[[`label`,`matFormFieldFloatingLabel`,``]],hostAttrs:[1,`mdc-floating-label`,`mat-mdc-floating-label`],hostVars:2,hostBindings:function(t,i){t&2&&kn(`mdc-floating-label--float-above`,i.floating)},inputs:{floating:`floating`,monitorResize:`monitorResize`}})}return n})();function Ki(n){let o=n;if(o.offsetParent!==null)return o.scrollWidth;let e=o.cloneNode(!0);e.style.setProperty(`position`,`absolute`),e.style.setProperty(`transform`,`translate(-9999px, -9999px)`),document.documentElement.appendChild(e);let t=e.scrollWidth;return e.remove(),t}var Yn=`mdc-line-ripple--active`;var St=`mdc-line-ripple--deactivating`;var Kn=(()=>{class n{_elementRef=f$1(ne);_cleanupTransitionEnd;constructor(){let e=f$1(N),t=f$1(ze);e.runOutsideAngular(()=>{this._cleanupTransitionEnd=t.listen(this._elementRef.nativeElement,`transitionend`,this._handleTransitionEnd)})}activate(){let e=this._elementRef.nativeElement.classList;e.remove(St),e.add(Yn)}deactivate(){this._elementRef.nativeElement.classList.add(St)}_handleTransitionEnd=e=>{let t=this._elementRef.nativeElement.classList,i=t.contains(St);e.propertyName===`opacity`&&i&&t.remove(Yn,St)};ngOnDestroy(){this._cleanupTransitionEnd()}static ɵfac=function(t){return new(t||n)};static ɵdir=W$1({type:n,selectors:[[`div`,`matFormFieldLineRipple`,``]],hostAttrs:[1,`mdc-line-ripple`]})}return n})();var Xn=(()=>{class n{_elementRef=f$1(ne);_ngZone=f$1(N);open=!1;_notch;ngAfterViewInit(){let e=this._elementRef.nativeElement,t=e.querySelector(`.mdc-floating-label`);t?(e.classList.add(`mdc-notched-outline--upgraded`),typeof requestAnimationFrame==`function`&&(t.style.transitionDuration=`0s`,this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>t.style.transitionDuration=``)}))):e.classList.add(`mdc-notched-outline--no-label`)}_setNotchWidth(e){let t=this._notch.nativeElement;!this.open||!e?t.style.width=``:t.style.width=`calc(${e}px * var(--mat-mdc-form-field-floating-label-scale, 0.75) + 9px)`}_setMaxWidth(e){this._notch.nativeElement.style.setProperty(`--mat-form-field-notch-max-width`,`calc(100% - ${e}px)`)}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){let e=[`notch`];return lt({type:n,selectors:[[`div`,`matFormFieldNotchedOutline`,``]],viewQuery:function(a,d){if(a&1&&Ki$1(e,5),a&2){let m;Zi$1(m=Qi$1())&&(d._notch=m.first)}},hostAttrs:[1,`mdc-notched-outline`],hostVars:2,hostBindings:function(a,d){a&2&&kn(`mdc-notched-outline--notched`,d.open)},inputs:{open:[0,`matFormFieldNotchedOutlineOpen`,`open`]},ngContentSelectors:[`*`],decls:5,vars:0,consts:[[`notch`,``],[1,`mat-mdc-notch-piece`,`mdc-notched-outline__leading`],[1,`mat-mdc-notch-piece`,`mdc-notched-outline__notch`],[1,`mat-mdc-notch-piece`,`mdc-notched-outline__trailing`]],template:function(a,d){a&1&&(Ws(),Qu(0,`div`,1),zs(1,`div`,2,0),Gs(3),$s(),Qu(4,`div`,3))},encapsulation:2})})()}return n})();var Je=(()=>{class n{id;ngField=null;ngControl=null;focused=!1;empty=!1;shouldLabelFloat=!1;required=!1;disabled=!1;errorState=!1;controlType;autofilled;userAriaDescribedBy;disableAutomaticLabeling;describedByIds;stateChanges=null;value;static ɵfac=function(t){return new(t||n)};static ɵdir=W$1({type:n})}return n})();var et=new y(`MatFormField`);var Xi=new y(`MAT_FORM_FIELD_DEFAULT_OPTIONS`);var Jn=`fill`;var Ji=`auto`;var ei=`fixed`;var ea=`translateY(-50%)`;var Ge=(()=>{class n{_elementRef=f$1(ne);_changeDetectorRef=f$1(gt);_platform=f$1(Ke);_idGenerator=f$1(Ln);_ngZone=f$1(N);_defaults=f$1(Xi,{optional:!0});_currentDirection;_unwrapMaybeSignal(e){return Io(e)?e():e}_textField;_iconPrefixContainer;_textPrefixContainer;_iconSuffixContainer;_textSuffixContainer;_floatingLabel;_notchedOutline;_lineRipple;_iconPrefixContainerSignal=VJ(`iconPrefixContainer`);_textPrefixContainerSignal=VJ(`textPrefixContainer`);_iconSuffixContainerSignal=VJ(`iconSuffixContainer`);_textSuffixContainerSignal=VJ(`textSuffixContainer`);_prefixSuffixContainers=wt(()=>[this._iconPrefixContainerSignal(),this._textPrefixContainerSignal(),this._iconSuffixContainerSignal(),this._textSuffixContainerSignal()].map(e=>e?.nativeElement).filter(e=>e!==void 0));_formFieldControl;_prefixChildren;_suffixChildren;_errorChildren;_hintChildren;_labelChild=BJ(Ie);get hideRequiredMarker(){return this._hideRequiredMarker}set hideRequiredMarker(e){this._hideRequiredMarker=aM(e)}_hideRequiredMarker=!1;color=`primary`;get floatLabel(){return this._floatLabel||this._defaults?.floatLabel||Ji}set floatLabel(e){e!==this._floatLabel&&(this._floatLabel=e,this._changeDetectorRef.markForCheck())}_floatLabel;get appearance(){return this._appearanceSignal()}set appearance(e){let t=e||this._defaults?.appearance||Jn;this._appearanceSignal.set(t)}_appearanceSignal=q$1(Jn);get subscriptSizing(){return this._subscriptSizing||this._defaults?.subscriptSizing||ei}set subscriptSizing(e){this._subscriptSizing=e||this._defaults?.subscriptSizing||ei}_subscriptSizing=null;get hintLabel(){return this._hintLabel}set hintLabel(e){this._hintLabel=e,this._processHints()}_hintLabel=``;_hasIconPrefix=!1;_hasTextPrefix=!1;_hasIconSuffix=!1;_hasTextSuffix=!1;_labelId=this._idGenerator.getId(`mat-mdc-form-field-label-`);_hintLabelId=this._idGenerator.getId(`mat-mdc-hint-`);_describedByIds;get _control(){return this._explicitFormFieldControl||this._formFieldControl}set _control(e){this._explicitFormFieldControl=e}_destroyed=new E;_isFocused=null;_explicitFormFieldControl;_previousControl=null;_previousControlValidatorFn=null;_stateChanges;_valueChanges;_describedByChanges;_outlineLabelOffsetResizeObserver=null;_animationsDisabled=Nv();constructor(){let e=this._defaults,t=f$1(ur);e&&(e.appearance&&(this.appearance=e.appearance),this._hideRequiredMarker=!!e?.hideRequiredMarker,e.color&&(this.color=e.color)),Pt(()=>this._currentDirection=t.valueSignal()),this._syncOutlineLabelOffset()}ngAfterViewInit(){this._updateFocusState(),this._animationsDisabled||this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{this._elementRef.nativeElement.classList.add(`mat-form-field-animations-enabled`)},300)}),this._changeDetectorRef.detectChanges()}ngAfterContentInit(){this._assertFormFieldControl(),this._initializeSubscript(),this._initializePrefixAndSuffix()}ngAfterContentChecked(){this._assertFormFieldControl(),this._control!==this._previousControl&&(this._initializeControl(this._previousControl),this._control.ngControl&&this._control.ngControl.control&&(this._previousControlValidatorFn=l3(this._control.ngField)?null:this._control.ngControl.control.validator),this._previousControl=this._control,this._changeDetectorRef.markForCheck()),this._control.ngControl&&this._control.ngControl.control&&!l3(this._control.ngField)&&this._control.ngControl.control.validator!==this._previousControlValidatorFn&&this._changeDetectorRef.markForCheck()}ngOnDestroy(){this._outlineLabelOffsetResizeObserver?.disconnect(),this._stateChanges?.unsubscribe(),this._valueChanges?.unsubscribe(),this._describedByChanges?.unsubscribe(),this._destroyed.next(),this._destroyed.complete()}getLabelId=wt(()=>this._hasFloatingLabel()?this._labelId:null);getConnectedOverlayOrigin(){return this._textField||this._elementRef}_animateAndLockLabel(){this._hasFloatingLabel()&&(this.floatLabel=`always`)}_initializeControl(e){let t=this._control,i=`mat-mdc-form-field-type-`;e&&this._elementRef.nativeElement.classList.remove(i+e.controlType),t.controlType&&this._elementRef.nativeElement.classList.add(i+t.controlType),this._stateChanges?.unsubscribe(),this._stateChanges=t.stateChanges?.subscribe(()=>{this._updateFocusState(),this._changeDetectorRef.markForCheck()}),this._describedByChanges?.unsubscribe(),this._describedByChanges=t.stateChanges?.pipe(Bt([void 0,void 0]),X(()=>[this._unwrapMaybeSignal(t.errorState),t.userAriaDescribedBy]),Mc(),ue(([[a,d],[m,_]])=>a!==m||d!==_)).subscribe(()=>this._syncDescribedByIds()),this._valueChanges?.unsubscribe(),t.ngControl&&t.ngControl.valueChanges&&!l3(t.ngField)&&(this._valueChanges=t.ngControl.valueChanges.pipe(It$1(this._destroyed)).subscribe(()=>this._changeDetectorRef.markForCheck()))}_checkPrefixAndSuffixTypes(){this._hasIconPrefix=!!this._prefixChildren.find(e=>!e._isText),this._hasTextPrefix=!!this._prefixChildren.find(e=>e._isText),this._hasIconSuffix=!!this._suffixChildren.find(e=>!e._isText),this._hasTextSuffix=!!this._suffixChildren.find(e=>e._isText)}_initializePrefixAndSuffix(){this._checkPrefixAndSuffixTypes(),Vh(this._prefixChildren.changes,this._suffixChildren.changes).subscribe(()=>{this._checkPrefixAndSuffixTypes(),this._changeDetectorRef.markForCheck()})}_initializeSubscript(){this._hintChildren.changes.subscribe(()=>{this._processHints(),this._changeDetectorRef.markForCheck()}),this._errorChildren.changes.subscribe(()=>{this._syncDescribedByIds(),this._changeDetectorRef.markForCheck()}),this._validateHints(),this._syncDescribedByIds()}_assertFormFieldControl(){this._control}_updateFocusState(){let e=this._unwrapMaybeSignal(this._control.focused);e&&!this._isFocused?(this._isFocused=!0,this._lineRipple?.activate()):!e&&(this._isFocused||this._isFocused===null)&&(this._isFocused=!1,this._lineRipple?.deactivate()),this._elementRef.nativeElement.classList.toggle(`mat-focused`,e),this._textField?.nativeElement.classList.toggle(`mdc-text-field--focused`,e)}_syncOutlineLabelOffset(){zJ({earlyRead:()=>{if(this._appearanceSignal()!==`outline`)return this._outlineLabelOffsetResizeObserver?.disconnect(),null;if(globalThis.ResizeObserver){this._outlineLabelOffsetResizeObserver||=new globalThis.ResizeObserver(()=>{this._writeOutlinedLabelStyles(this._getOutlinedLabelOffset())});for(let e of this._prefixSuffixContainers())this._outlineLabelOffsetResizeObserver.observe(e,{box:`border-box`})}return this._getOutlinedLabelOffset()},write:e=>this._writeOutlinedLabelStyles(e())})}_shouldAlwaysFloat(){return this.floatLabel===`always`}_hasOutline(){return this.appearance===`outline`}_forceDisplayInfixLabel(){return!this._platform.isBrowser&&this._prefixChildren.length&&!this._shouldLabelFloat()}_hasFloatingLabel=wt(()=>!!this._labelChild());_shouldLabelFloat(){return this._hasFloatingLabel()?this._shouldAlwaysFloat()||this._unwrapMaybeSignal(this._control.shouldLabelFloat):!1}_shouldForward(e){let t=this._control?.ngField||this._control?.ngControl;if(!t)return!1;if(l3(t)){let i=t();return e===`valid`?i.valid():e===`dirty`?i.dirty():e===`touched`?i.touched():e===`pending`?i.pending():e===`untouched`?!i.touched():e===`pristine`?!i.dirty():e===`invalid`?!i.valid():!1}else{let i=t;return e===`valid`?i.valid:e===`dirty`?i.dirty:e===`touched`?i.touched:e===`pending`?i.pending:e===`untouched`?i.untouched:e===`pristine`?i.pristine:e===`invalid`?i.invalid:!1}}_getSubscriptMessageType(){return this._errorChildren&&this._errorChildren.length>0&&this._unwrapMaybeSignal(this._control.errorState)?`error`:`hint`}_handleLabelResized(){this._refreshOutlineNotchWidth()}_refreshOutlineNotchWidth(){!this._hasOutline()||!this._floatingLabel||!this._shouldLabelFloat()?this._notchedOutline?._setNotchWidth(0):this._notchedOutline?._setNotchWidth(this._floatingLabel.getWidth())}_processHints(){this._validateHints(),this._syncDescribedByIds()}_validateHints(){this._hintChildren}_syncDescribedByIds(){if(this._control){let e=[];if(this._control.userAriaDescribedBy&&typeof this._control.userAriaDescribedBy==`string`&&e.push(...this._control.userAriaDescribedBy.split(` `)),this._getSubscriptMessageType()===`hint`){let a=this._hintChildren?this._hintChildren.find(m=>m.align===`start`):null,d=this._hintChildren?this._hintChildren.find(m=>m.align===`end`):null;a?e.push(a.id):this._hintLabel&&e.push(this._hintLabelId),d&&e.push(d.id)}else this._errorChildren&&e.push(...this._errorChildren.map(a=>a.id));let t=this._control.describedByIds,i;if(t){let a=this._describedByIds||e;i=e.concat(t.filter(d=>d&&!a.includes(d)))}else i=e;this._control.setDescribedByIds(i),this._describedByIds=e}}_getOutlinedLabelOffset(){if(!this._hasOutline()||!this._floatingLabel)return null;if(!this._iconPrefixContainer&&!this._textPrefixContainer)return[``,null];if(!this._isAttachedToDom())return null;let e=this._iconPrefixContainer?.nativeElement,t=this._textPrefixContainer?.nativeElement,i=this._iconSuffixContainer?.nativeElement,a=this._textSuffixContainer?.nativeElement,d=e?.getBoundingClientRect().width??0,m=t?.getBoundingClientRect().width??0,_=i?.getBoundingClientRect().width??0,L=a?.getBoundingClientRect().width??0;return[`var(--mat-mdc-form-field-label-transform, ${ea} translateX(${`calc(${this._currentDirection===`rtl`?`-1`:`1`} * (${`${d+m}px`} + var(--mat-mdc-form-field-label-offset-x, 0px)))`}))`,d+m+_+L]}_writeOutlinedLabelStyles(e){if(e!==null){let[t,i]=e;this._floatingLabel&&(this._floatingLabel.element.style.transform=t),i!==null&&this._notchedOutline?._setMaxWidth(i)}}_isAttachedToDom(){let e=this._elementRef.nativeElement;if(e.getRootNode){let t=e.getRootNode();return t&&t!==e}return document.documentElement.contains(e)}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){let e=[`iconPrefixContainer`],t=[`textPrefixContainer`],i=[`iconSuffixContainer`],a=[`textSuffixContainer`],d=[`textField`],m=[`*`,[[`mat-label`]],[[``,`matPrefix`,``],[``,`matIconPrefix`,``]],[[``,`matTextPrefix`,``]],[[``,`matTextSuffix`,``]],[[``,`matSuffix`,``],[``,`matIconSuffix`,``]],[[`mat-error`],[``,`matError`,``]],[[`mat-hint`,3,`align`,`end`]],[[`mat-hint`,`align`,`end`]]],_=[`*`,`mat-label`,`[matPrefix], [matIconPrefix]`,`[matTextPrefix]`,`[matTextSuffix]`,`[matSuffix], [matIconSuffix]`,`mat-error, [matError]`,`mat-hint:not([align='end'])`,`mat-hint[align='end']`];function L(v,T){v&1&&Zu(0,`span`,21)}function C(v,T){if(v&1&&(Yi$1(0,`label`,20),Gs(1,1),pF(2,L,1,0,`span`,21),Us()),v&2){let c=MF(2);Xw(`floating`,c._shouldLabelFloat())(`monitorResize`,c._hasOutline())(`id`,c._labelId),St$1(`for`,c._control.disableAutomaticLabeling?null:c._control.id),wg(2),gF(!c.hideRequiredMarker&&c._unwrapMaybeSignal(c._control.required)?2:-1)}}function M(v,T){if(v&1&&pF(0,C,3,5,`label`,20),v&2){let c=MF();gF(c._hasFloatingLabel()?0:-1)}}function R(v,T){v&1&&Zu(0,`div`,7)}function u(v,T){}function D(v,T){if(v&1&&Gi(0,u,0,0,`ng-template`,13),v&2){MF(2);let c=PF(1);Xw(`ngTemplateOutlet`,c)}}function U(v,T){if(v&1&&(Yi$1(0,`div`,9),pF(1,D,1,1,null,13),Us()),v&2){let c=MF();Xw(`matFormFieldNotchedOutlineOpen`,c._shouldLabelFloat()),wg(),gF(c._forceDisplayInfixLabel()?-1:1)}}function Dt(v,T){v&1&&(Yi$1(0,`div`,10,2),Gs(2,2),Us())}function zi(v,T){v&1&&(Yi$1(0,`div`,11,3),Gs(2,3),Us())}function Pi(v,T){}function Bi(v,T){if(v&1&&Gi(0,Pi,0,0,`ng-template`,13),v&2){MF();let c=PF(1);Xw(`ngTemplateOutlet`,c)}}function Vi(v,T){v&1&&(Yi$1(0,`div`,14,4),Gs(2,4),Us())}function Hi(v,T){v&1&&(Yi$1(0,`div`,15,5),Gs(2,5),Us())}function $i(v,T){v&1&&Zu(0,`div`,16)}function ji(v,T){v&1&&(Yi$1(0,`div`,18),Gs(1,6),Us())}function qi(v,T){if(v&1&&(Yi$1(0,`mat-hint`,22),nL(1),Us()),v&2){let c=MF(2);Xw(`id`,c._hintLabelId),wg(),pE(c.hintLabel)}}function Wi(v,T){if(v&1&&(Yi$1(0,`div`,19),pF(1,qi,2,2,`mat-hint`,22),Gs(2,7),Zu(3,`div`,23),Gs(4,8),Us()),v&2){let c=MF();wg(),gF(c.hintLabel?1:-1)}}return lt({type:n,selectors:[[`mat-form-field`]],contentQueries:function(T,c,A){if(T&1&&(tE(A,c._labelChild,Ie,5),Zg(A,Je,5)(A,Zi,5)(A,Yi,5)(A,Qi,5)(A,Kt,5)),T&2){AF();let Z;Zi$1(Z=Qi$1())&&(c._formFieldControl=Z.first),Zi$1(Z=Qi$1())&&(c._prefixChildren=Z),Zi$1(Z=Qi$1())&&(c._suffixChildren=Z),Zi$1(Z=Qi$1())&&(c._errorChildren=Z),Zi$1(Z=Qi$1())&&(c._hintChildren=Z)}},viewQuery:function(T,c){if(T&1&&(nE(c._iconPrefixContainerSignal,e,5)(c._textPrefixContainerSignal,t,5)(c._iconSuffixContainerSignal,i,5)(c._textSuffixContainerSignal,a,5),Ki$1(d,5)(e,5)(t,5)(i,5)(a,5)(Zn,5)(Xn,5)(Kn,5)),T&2){AF(4);let A;Zi$1(A=Qi$1())&&(c._textField=A.first),Zi$1(A=Qi$1())&&(c._iconPrefixContainer=A.first),Zi$1(A=Qi$1())&&(c._textPrefixContainer=A.first),Zi$1(A=Qi$1())&&(c._iconSuffixContainer=A.first),Zi$1(A=Qi$1())&&(c._textSuffixContainer=A.first),Zi$1(A=Qi$1())&&(c._floatingLabel=A.first),Zi$1(A=Qi$1())&&(c._notchedOutline=A.first),Zi$1(A=Qi$1())&&(c._lineRipple=A.first)}},hostAttrs:[1,`mat-mdc-form-field`],hostVars:38,hostBindings:function(T,c){T&2&&kn(`mat-mdc-form-field-label-always-float`,c._shouldAlwaysFloat())(`mat-mdc-form-field-has-icon-prefix`,c._hasIconPrefix)(`mat-mdc-form-field-has-icon-suffix`,c._hasIconSuffix)(`mat-form-field-invalid`,c._unwrapMaybeSignal(c._control.errorState))(`mat-form-field-disabled`,c._unwrapMaybeSignal(c._control.disabled))(`mat-form-field-autofilled`,c._unwrapMaybeSignal(c._control.autofilled))(`mat-form-field-appearance-fill`,c.appearance==`fill`)(`mat-form-field-appearance-outline`,c.appearance==`outline`)(`mat-form-field-hide-placeholder`,c._hasFloatingLabel()&&!c._shouldLabelFloat())(`mat-primary`,c.color!==`accent`&&c.color!==`warn`)(`mat-accent`,c.color===`accent`)(`mat-warn`,c.color===`warn`)(`ng-untouched`,c._shouldForward(`untouched`))(`ng-touched`,c._shouldForward(`touched`))(`ng-pristine`,c._shouldForward(`pristine`))(`ng-dirty`,c._shouldForward(`dirty`))(`ng-valid`,c._shouldForward(`valid`))(`ng-invalid`,c._shouldForward(`invalid`))(`ng-pending`,c._shouldForward(`pending`))},inputs:{hideRequiredMarker:`hideRequiredMarker`,color:`color`,floatLabel:`floatLabel`,appearance:`appearance`,subscriptSizing:`subscriptSizing`,hintLabel:`hintLabel`},exportAs:[`matFormField`],features:[pt([{provide:et,useExisting:n},{provide:ti,useExisting:n}])],ngContentSelectors:_,decls:18,vars:21,consts:[[`labelTemplate`,``],[`textField`,``],[`iconPrefixContainer`,``],[`textPrefixContainer`,``],[`textSuffixContainer`,``],[`iconSuffixContainer`,``],[1,`mat-mdc-text-field-wrapper`,`mdc-text-field`,3,`click`],[1,`mat-mdc-form-field-focus-overlay`],[1,`mat-mdc-form-field-flex`],[`matFormFieldNotchedOutline`,``,3,`matFormFieldNotchedOutlineOpen`],[1,`mat-mdc-form-field-icon-prefix`],[1,`mat-mdc-form-field-text-prefix`],[1,`mat-mdc-form-field-infix`],[3,`ngTemplateOutlet`],[1,`mat-mdc-form-field-text-suffix`],[1,`mat-mdc-form-field-icon-suffix`],[`matFormFieldLineRipple`,``],[`aria-atomic`,`true`,`aria-live`,`polite`,1,`mat-mdc-form-field-subscript-wrapper`,`mat-mdc-form-field-bottom-align`],[1,`mat-mdc-form-field-error-wrapper`],[1,`mat-mdc-form-field-hint-wrapper`],[`matFormFieldFloatingLabel`,``,3,`floating`,`monitorResize`,`id`],[`aria-hidden`,`true`,1,`mat-mdc-form-field-required-marker`,`mdc-floating-label--required`],[3,`id`],[1,`mat-mdc-form-field-hint-spacer`]],template:function(T,c){if(T&1&&(Ws(m),Gi(0,M,1,1,`ng-template`,null,0,vL),Yi$1(2,`div`,6,1),Mn(`click`,function(Z){return c._control.onContainerClick(Z)}),pF(4,R,1,0,`div`,7),Yi$1(5,`div`,8),pF(6,U,2,2,`div`,9),pF(7,Dt,3,0,`div`,10),pF(8,zi,3,0,`div`,11),Yi$1(9,`div`,12),pF(10,Bi,1,1,null,13),Gs(11),Us(),pF(12,Vi,3,0,`div`,14),pF(13,Hi,3,0,`div`,15),Us(),pF(14,$i,1,0,`div`,16),Us(),Yi$1(15,`div`,17),pF(16,ji,2,0,`div`,18)(17,Wi,5,1,`div`,19),Us()),T&2){let A,Z=c._unwrapMaybeSignal(c._control.disabled);wg(2),kn(`mdc-text-field--filled`,!c._hasOutline())(`mdc-text-field--outlined`,c._hasOutline())(`mdc-text-field--no-label`,!c._hasFloatingLabel())(`mdc-text-field--disabled`,Z)(`mdc-text-field--invalid`,c._unwrapMaybeSignal(c._control.errorState)),wg(2),gF(!c._hasOutline()&&!Z?4:-1),wg(2),gF(c._hasOutline()?6:-1),wg(),gF(c._hasIconPrefix?7:-1),wg(),gF(c._hasTextPrefix?8:-1),wg(2),gF(!c._hasOutline()||c._forceDisplayInfixLabel()?10:-1),wg(2),gF(c._hasTextSuffix?12:-1),wg(),gF(c._hasIconSuffix?13:-1),wg(),gF(c._hasOutline()?-1:14),wg(),kn(`mat-mdc-form-field-subscript-dynamic-size`,c.subscriptSizing===`dynamic`);let Gi=c._getSubscriptMessageType();wg(),gF((A=Gi)===`error`?16:A===`hint`?17:-1)}},dependencies:[Zn,Xn,w1,Kn,Kt],styles:[`.mdc-text-field {
  display: inline-flex;
  align-items: baseline;
  padding: 0 16px;
  position: relative;
  box-sizing: border-box;
  overflow: hidden;
  will-change: opacity, transform, color;
  border-top-left-radius: 4px;
  border-top-right-radius: 4px;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
}

.mdc-text-field__input {
  width: 100%;
  min-width: 0;
  border: none;
  border-radius: 0;
  background: none;
  padding: 0;
  -moz-appearance: none;
  -webkit-appearance: none;
  height: 28px;
}
.mdc-text-field__input::-webkit-calendar-picker-indicator, .mdc-text-field__input::-webkit-search-cancel-button {
  display: none;
}
.mdc-text-field__input::-ms-clear {
  display: none;
}
.mdc-text-field__input:focus {
  outline: none;
}
.mdc-text-field__input:invalid {
  box-shadow: none;
}
.mdc-text-field__input::placeholder {
  opacity: 0;
}
.mdc-text-field__input::-moz-placeholder {
  opacity: 0;
}
.mdc-text-field__input::-webkit-input-placeholder {
  opacity: 0;
}
.mdc-text-field__input:-ms-input-placeholder {
  opacity: 0;
}
.mdc-text-field--no-label .mdc-text-field__input::placeholder, .mdc-text-field--focused .mdc-text-field__input::placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input::-moz-placeholder, .mdc-text-field--focused .mdc-text-field__input::-moz-placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input::-webkit-input-placeholder, .mdc-text-field--focused .mdc-text-field__input::-webkit-input-placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input:-ms-input-placeholder, .mdc-text-field--focused .mdc-text-field__input:-ms-input-placeholder {
  opacity: 1;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::placeholder {
  opacity: 0;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::-moz-placeholder {
  opacity: 0;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::-webkit-input-placeholder {
  opacity: 0;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive:-ms-input-placeholder {
  opacity: 0;
}
.mdc-text-field--outlined .mdc-text-field__input, .mdc-text-field--filled.mdc-text-field--no-label .mdc-text-field__input {
  height: 100%;
}
.mdc-text-field--outlined .mdc-text-field__input {
  display: flex;
  border: none !important;
  background-color: transparent;
}
.mdc-text-field--disabled .mdc-text-field__input {
  pointer-events: auto;
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input {
  color: var(--%NS%mat-form-field-filled-input-text-color, var(--%NS%mat-sys-on-surface));
  caret-color: var(--%NS%mat-form-field-filled-caret-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input::placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input::-moz-placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input:-ms-input-placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input {
  color: var(--%NS%mat-form-field-outlined-input-text-color, var(--%NS%mat-sys-on-surface));
  caret-color: var(--%NS%mat-form-field-outlined-caret-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::-moz-placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input:-ms-input-placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled) .mdc-text-field__input {
  caret-color: var(--%NS%mat-form-field-filled-error-caret-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--outlined.mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled) .mdc-text-field__input {
  caret-color: var(--%NS%mat-form-field-outlined-error-caret-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-text-field__input {
  color: var(--%NS%mat-form-field-filled-disabled-input-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mdc-text-field__input {
  color: var(--%NS%mat-form-field-outlined-disabled-input-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mdc-text-field--disabled .mdc-text-field__input {
    background-color: Window;
  }
}

.mdc-text-field--filled {
  height: 56px;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
  border-top-left-radius: var(--%NS%mat-form-field-filled-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-top-right-radius: var(--%NS%mat-form-field-filled-container-shape, var(--%NS%mat-sys-corner-extra-small));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) {
  background-color: var(--%NS%mat-form-field-filled-container-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--disabled {
  background-color: var(--%NS%mat-form-field-filled-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 4%, transparent));
}

.mdc-text-field--outlined {
  height: 56px;
  overflow: visible;
  padding-right: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)));
  padding-left: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)) + 4px);
}
[dir=rtl] .mdc-text-field--outlined {
  padding-right: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)) + 4px);
  padding-left: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)));
}

.mdc-floating-label {
  position: absolute;
  left: 0;
  transform-origin: left top;
  line-height: 1.15rem;
  text-align: left;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: text;
  overflow: hidden;
  will-change: transform;
}
[dir=rtl] .mdc-floating-label {
  right: 0;
  left: auto;
  transform-origin: right top;
  text-align: right;
}
.mdc-text-field .mdc-floating-label {
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
}
.mdc-notched-outline .mdc-floating-label {
  display: inline-block;
  position: relative;
  max-width: 100%;
}
.mdc-text-field--outlined .mdc-floating-label {
  left: 4px;
  right: auto;
}
[dir=rtl] .mdc-text-field--outlined .mdc-floating-label {
  left: auto;
  right: 4px;
}
.mdc-text-field--filled .mdc-floating-label {
  left: 16px;
  right: auto;
}
[dir=rtl] .mdc-text-field--filled .mdc-floating-label {
  left: auto;
  right: 16px;
}
.mdc-text-field--disabled .mdc-floating-label {
  cursor: default;
}
@media (forced-colors: active) {
  .mdc-text-field--disabled .mdc-floating-label {
    z-index: 1;
  }
}
.mdc-text-field--filled.mdc-text-field--no-label .mdc-floating-label {
  display: none;
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-focus-label-text-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-hover-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-error-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-error-focus-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-error-hover-label-text-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-text-field--filled .mdc-floating-label {
  font-family: var(--%NS%mat-form-field-filled-label-text-font, var(--%NS%mat-sys-body-large-font));
  font-size: var(--%NS%mat-form-field-filled-label-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-form-field-filled-label-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-form-field-filled-label-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-focus-label-text-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-hover-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-error-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-error-focus-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-error-hover-label-text-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-text-field--outlined .mdc-floating-label {
  font-family: var(--%NS%mat-form-field-outlined-label-text-font, var(--%NS%mat-sys-body-large-font));
  font-size: var(--%NS%mat-form-field-outlined-label-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-form-field-outlined-label-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-form-field-outlined-label-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}

.mdc-floating-label--float-above {
  cursor: auto;
  transform: translateY(-106%) scale(0.75);
}
.mdc-text-field--filled .mdc-floating-label--float-above {
  transform: translateY(-106%) scale(0.75);
}
.mdc-text-field--outlined .mdc-floating-label--float-above {
  transform: translateY(-37.25px) scale(1);
  font-size: 0.75rem;
}
.mdc-notched-outline .mdc-floating-label--float-above {
  text-overflow: clip;
}
.mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  max-width: 133.3333333333%;
}
.mdc-text-field--outlined.mdc-notched-outline--upgraded .mdc-floating-label--float-above, .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  transform: translateY(-34.75px) scale(0.75);
}
.mdc-text-field--outlined.mdc-notched-outline--upgraded .mdc-floating-label--float-above, .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  font-size: 1rem;
}

.mdc-floating-label--%NS%required:not(.mdc-floating-label--hide-required-marker)::after {
  margin-left: 1px;
  margin-right: 0;
  content: "*";
}
[dir=rtl] .mdc-floating-label--%NS%required:not(.mdc-floating-label--hide-required-marker)::after {
  margin-left: 0;
  margin-right: 1px;
}

.mdc-notched-outline {
  display: flex;
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  height: 100%;
  text-align: left;
  pointer-events: none;
}
[dir=rtl] .mdc-notched-outline {
  text-align: right;
}
.mdc-text-field--outlined .mdc-notched-outline {
  z-index: 1;
}

.mat-mdc-notch-piece {
  box-sizing: border-box;
  height: 100%;
  pointer-events: none;
  border: none;
  border-top: 1px solid;
  border-bottom: 1px solid;
}
.mdc-text-field--focused .mat-mdc-notch-piece {
  border-width: 2px;
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-outline-color, var(--%NS%mat-sys-outline));
  border-width: var(--%NS%mat-form-field-outlined-outline-width, 1px);
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-hover-outline-color, var(--%NS%mat-sys-on-surface));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-focus-outline-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-disabled-outline-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-error-outline-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--focused):hover .mdc-notched-outline .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-error-hover-outline-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-error-focus-outline-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-notched-outline .mat-mdc-notch-piece {
  border-width: var(--%NS%mat-form-field-outlined-focus-outline-width, 2px);
}

.mdc-notched-outline__leading {
  border-left: 1px solid;
  border-right: none;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-top-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}
.mdc-text-field--outlined .mdc-notched-outline .mdc-notched-outline__leading {
  width: max(12px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)));
}
[dir=rtl] .mdc-notched-outline__leading {
  border-left: none;
  border-right: 1px solid;
  border-bottom-left-radius: 0;
  border-top-left-radius: 0;
  border-top-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}

.mdc-notched-outline__trailing {
  flex-grow: 1;
  border-left: none;
  border-right: 1px solid;
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  border-top-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}
[dir=rtl] .mdc-notched-outline__trailing {
  border-left: 1px solid;
  border-right: none;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-top-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}

.mdc-notched-outline__notch {
  flex: 0 0 auto;
  width: auto;
}
.mdc-text-field--outlined .mdc-notched-outline .mdc-notched-outline__notch {
  max-width: min(var(--%NS%mat-form-field-notch-max-width, 100%), calc(100% - max(12px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small))) * 2));
}
.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  max-width: min(100%, calc(100% - max(12px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small))) * 2));
}
.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-top: 1px;
}
.mdc-text-field--focused.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-top: 2px;
}
.mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-left: 0;
  padding-right: 8px;
  border-top: none;
}
[dir=rtl] .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-left: 8px;
  padding-right: 0;
}
.mdc-notched-outline--no-label .mdc-notched-outline__notch {
  display: none;
}

.mdc-line-ripple::before, .mdc-line-ripple::after {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  border-bottom-style: solid;
  content: "";
}
.mdc-line-ripple::before {
  z-index: 1;
  border-bottom-width: var(--%NS%mat-form-field-filled-active-indicator-height, 1px);
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-active-indicator-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-hover-active-indicator-color, var(--%NS%mat-sys-on-surface));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-disabled-active-indicator-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-error-active-indicator-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--focused):hover .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-error-hover-active-indicator-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-line-ripple::after {
  transform: scaleX(0);
  opacity: 0;
  z-index: 2;
}
.mdc-text-field--filled .mdc-line-ripple::after {
  border-bottom-width: var(--%NS%mat-form-field-filled-focus-active-indicator-height, 2px);
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-line-ripple::after {
  border-bottom-color: var(--%NS%mat-form-field-filled-focus-active-indicator-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--filled.mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled) .mdc-line-ripple::after {
  border-bottom-color: var(--%NS%mat-form-field-filled-error-focus-active-indicator-color, var(--%NS%mat-sys-error));
}

.mdc-line-ripple--%NS%active::after {
  transform: scaleX(1);
  opacity: 1;
}

.mdc-line-ripple--%NS%deactivating::after {
  opacity: 0;
}

.mdc-text-field--disabled {
  pointer-events: none;
}

.mat-mdc-form-field-textarea-control {
  vertical-align: middle;
  resize: vertical;
  box-sizing: border-box;
  height: auto;
  margin: 0;
  padding: 0;
  border: none;
  overflow: auto;
}

.mat-mdc-form-field-input-control.mat-mdc-form-field-input-control {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font: inherit;
  letter-spacing: inherit;
  text-decoration: inherit;
  text-transform: inherit;
  border: none;
}

.mat-mdc-form-field .mat-mdc-floating-label.mdc-floating-label {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  line-height: normal;
  pointer-events: all;
  will-change: auto;
}

.mat-mdc-form-field:not(.mat-form-field-disabled) .mat-mdc-floating-label.mdc-floating-label {
  cursor: inherit;
}

.mdc-text-field--%NS%no-label:not(.mdc-text-field--textarea) .mat-mdc-form-field-input-control.mdc-text-field__input,
.mat-mdc-text-field-wrapper .mat-mdc-form-field-input-control {
  height: auto;
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-input-control.mdc-text-field__input[type=color] {
  height: 23px;
}

.mat-mdc-text-field-wrapper {
  height: auto;
  flex: auto;
  will-change: auto;
}

.mat-mdc-form-field-has-icon-prefix .mat-mdc-text-field-wrapper {
  padding-left: 0;
  --%NS%mat-mdc-form-field-label-offset-x: -16px;
}

.mat-mdc-form-field-has-icon-suffix .mat-mdc-text-field-wrapper {
  padding-right: 0;
}

[dir=rtl] .mat-mdc-text-field-wrapper {
  padding-left: 16px;
  padding-right: 16px;
}
[dir=rtl] .mat-mdc-form-field-has-icon-suffix .mat-mdc-text-field-wrapper {
  padding-left: 0;
}
[dir=rtl] .mat-mdc-form-field-has-icon-prefix .mat-mdc-text-field-wrapper {
  padding-right: 0;
}

.mat-form-field-disabled .mdc-text-field__input::placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input::-moz-placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input:-ms-input-placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-form-field-label-always-float .mdc-text-field__input::placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
  opacity: 1;
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-infix .mat-mdc-floating-label {
  left: auto;
  right: auto;
}

.mat-mdc-text-field-wrapper.mdc-text-field--outlined .mdc-text-field__input {
  display: inline-block;
}

.mat-mdc-form-field .mat-mdc-text-field-wrapper.mdc-text-field .mdc-notched-outline__notch {
  padding-top: 0;
}

.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field .mdc-notched-outline__notch {
  border-left: 1px solid transparent;
}

[dir=rtl] .mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field .mdc-notched-outline__notch {
  border-left: none;
  border-right: 1px solid transparent;
}

.mat-mdc-form-field-infix {
  min-height: var(--%NS%mat-form-field-container-height, 56px);
  padding-top: var(--%NS%mat-form-field-filled-with-label-container-padding-top, 24px);
  padding-bottom: var(--%NS%mat-form-field-filled-with-label-container-padding-bottom, 8px);
}
.mdc-text-field--outlined .mat-mdc-form-field-infix, .mdc-text-field--no-label .mat-mdc-form-field-infix {
  padding-top: var(--%NS%mat-form-field-container-vertical-padding, 16px);
  padding-bottom: var(--%NS%mat-form-field-container-vertical-padding, 16px);
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-flex .mat-mdc-floating-label {
  top: calc(var(--%NS%mat-form-field-container-height, 56px) / 2);
}

.mdc-text-field--filled .mat-mdc-floating-label {
  display: var(--%NS%mat-form-field-filled-label-display, block);
}

.mat-mdc-text-field-wrapper.mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  --%NS%mat-mdc-form-field-label-transform: translateY(calc(calc(6.75px + var(--%NS%mat-form-field-container-height, 56px) / 2) * -1))
    scale(var(--%NS%mat-mdc-form-field-floating-label-scale, 0.75));
  transform: var(--%NS%mat-mdc-form-field-label-transform);
}

@keyframes _mat-form-field-subscript-animation {
  from {
    opacity: 0;
    transform: translateY(-5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.mat-mdc-form-field-subscript-wrapper {
  box-sizing: border-box;
  width: 100%;
  position: relative;
}

.mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field-error-wrapper {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  padding: 0 16px;
  opacity: 1;
  transform: translateY(0);
  animation: _mat-form-field-subscript-animation 0ms cubic-bezier(0.55, 0, 0.55, 0.2);
}

.mat-mdc-form-field-subscript-dynamic-size .mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field-subscript-dynamic-size .mat-mdc-form-field-error-wrapper {
  position: static;
}

.mat-mdc-form-field-bottom-align::before {
  content: "";
  display: inline-block;
  height: 16px;
}

.mat-mdc-form-field-bottom-align.mat-mdc-form-field-subscript-dynamic-size::before {
  content: unset;
}

.mat-mdc-form-field-hint-end {
  order: 1;
}

.mat-mdc-form-field-hint-wrapper {
  display: flex;
}

.mat-mdc-form-field-hint-spacer {
  flex: 1 0 1em;
}

.mat-mdc-form-field-error {
  display: block;
  color: var(--%NS%mat-form-field-error-text-color, var(--%NS%mat-sys-error));
}

.mat-mdc-form-field-subscript-wrapper,
.mat-mdc-form-field-bottom-align::before {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--%NS%mat-form-field-subscript-text-font, var(--%NS%mat-sys-body-small-font));
  line-height: var(--%NS%mat-form-field-subscript-text-line-height, var(--%NS%mat-sys-body-small-line-height));
  font-size: var(--%NS%mat-form-field-subscript-text-size, var(--%NS%mat-sys-body-small-size));
  letter-spacing: var(--%NS%mat-form-field-subscript-text-tracking, var(--%NS%mat-sys-body-small-tracking));
  font-weight: var(--%NS%mat-form-field-subscript-text-weight, var(--%NS%mat-sys-body-small-weight));
}

.mat-mdc-form-field-focus-overlay {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  opacity: 0;
  pointer-events: none;
  background-color: var(--%NS%mat-form-field-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-text-field-wrapper:hover .mat-mdc-form-field-focus-overlay {
  opacity: var(--%NS%mat-form-field-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-form-field.mat-focused .mat-mdc-form-field-focus-overlay {
  opacity: var(--%NS%mat-form-field-focus-state-layer-opacity, 0);
}

select.mat-mdc-form-field-input-control {
  -moz-appearance: none;
  -webkit-appearance: none;
  background-color: transparent;
  display: inline-flex;
  box-sizing: border-box;
}
select.mat-mdc-form-field-input-control:not(:disabled) {
  cursor: pointer;
}
select.mat-mdc-form-field-input-control:not(.mat-mdc-native-select-inline) option {
  color: var(--%NS%mat-form-field-select-option-text-color, var(--%NS%mat-sys-neutral10));
}
select.mat-mdc-form-field-input-control:not(.mat-mdc-native-select-inline) option:disabled {
  color: var(--%NS%mat-form-field-select-disabled-option-text-color, color-mix(in srgb, var(--%NS%mat-sys-neutral10) 38%, transparent));
}

.mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-infix::after {
  content: "";
  width: 0;
  height: 0;
  border-left: 5px solid transparent;
  border-right: 5px solid transparent;
  border-top: 5px solid;
  position: absolute;
  right: 0;
  top: 50%;
  margin-top: -2.5px;
  pointer-events: none;
  color: var(--%NS%mat-form-field-enabled-select-arrow-color, var(--%NS%mat-sys-on-surface-variant));
}
[dir=rtl] .mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-infix::after {
  right: auto;
  left: 0;
}
.mat-mdc-form-field-type-mat-native-select.mat-focused .mat-mdc-form-field-infix::after {
  color: var(--%NS%mat-form-field-focus-select-arrow-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-form-field-type-mat-native-select.mat-form-field-disabled .mat-mdc-form-field-infix::after {
  color: var(--%NS%mat-form-field-disabled-select-arrow-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-input-control {
  padding-right: 15px;
}
[dir=rtl] .mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-input-control {
  padding-right: 0;
  padding-left: 15px;
}

@media (forced-colors: active) {
  .mat-form-field-appearance-fill .mat-mdc-text-field-wrapper {
    outline: solid 1px;
  }
}
@media (forced-colors: active) {
  .mat-form-field-appearance-fill.mat-form-field-disabled .mat-mdc-text-field-wrapper {
    outline-color: GrayText;
  }
}

@media (forced-colors: active) {
  .mat-form-field-appearance-fill.mat-focused .mat-mdc-text-field-wrapper {
    outline: dashed 3px;
  }
}

@media (forced-colors: active) {
  .mat-mdc-form-field.mat-focused .mdc-notched-outline {
    border: dashed 3px;
  }
}

.mat-mdc-form-field-input-control[type=date], .mat-mdc-form-field-input-control[type=datetime], .mat-mdc-form-field-input-control[type=datetime-local], .mat-mdc-form-field-input-control[type=month], .mat-mdc-form-field-input-control[type=week], .mat-mdc-form-field-input-control[type=time] {
  line-height: 1;
}
.mat-mdc-form-field-input-control::-webkit-datetime-edit {
  line-height: 1;
  padding: 0;
  margin-bottom: -2px;
}

.mat-mdc-form-field {
  --%NS%mat-mdc-form-field-floating-label-scale: 0.75;
  display: inline-flex;
  flex-direction: column;
  min-width: 0;
  text-align: left;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--%NS%mat-form-field-container-text-font, var(--%NS%mat-sys-body-large-font));
  line-height: var(--%NS%mat-form-field-container-text-line-height, var(--%NS%mat-sys-body-large-line-height));
  font-size: var(--%NS%mat-form-field-container-text-size, var(--%NS%mat-sys-body-large-size));
  letter-spacing: var(--%NS%mat-form-field-container-text-tracking, var(--%NS%mat-sys-body-large-tracking));
  font-weight: var(--%NS%mat-form-field-container-text-weight, var(--%NS%mat-sys-body-large-weight));
}
.mat-mdc-form-field .mdc-text-field--outlined .mdc-floating-label--float-above {
  font-size: calc(var(--%NS%mat-form-field-outlined-label-text-populated-size) * var(--%NS%mat-mdc-form-field-floating-label-scale));
}
.mat-mdc-form-field .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  font-size: var(--%NS%mat-form-field-outlined-label-text-populated-size);
}
[dir=rtl] .mat-mdc-form-field {
  text-align: right;
}

.mat-mdc-form-field-flex {
  display: inline-flex;
  align-items: baseline;
  box-sizing: border-box;
  width: 100%;
}

.mat-mdc-text-field-wrapper {
  width: 100%;
  z-index: 0;
}

.mat-mdc-form-field-icon-prefix,
.mat-mdc-form-field-icon-suffix {
  align-self: center;
  line-height: 0;
  pointer-events: auto;
  position: relative;
  z-index: 1;
}
.mat-mdc-form-field-icon-prefix > .mat-icon,
.mat-mdc-form-field-icon-suffix > .mat-icon {
  padding: 0 12px;
  box-sizing: content-box;
}

.mat-mdc-form-field-icon-prefix {
  color: var(--%NS%mat-form-field-leading-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-form-field-disabled .mat-mdc-form-field-icon-prefix {
  color: var(--%NS%mat-form-field-disabled-leading-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-trailing-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-form-field-disabled .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-disabled-trailing-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-invalid .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-error-trailing-icon-color, var(--%NS%mat-sys-error));
}
.mat-form-field-invalid:not(.mat-focused):not(.mat-form-field-disabled) .mat-mdc-text-field-wrapper:hover .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-error-hover-trailing-icon-color, var(--%NS%mat-sys-on-error-container));
}
.mat-form-field-invalid.mat-focused .mat-mdc-text-field-wrapper .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-error-focus-trailing-icon-color, var(--%NS%mat-sys-error));
}

.mat-mdc-form-field-icon-prefix,
[dir=rtl] .mat-mdc-form-field-icon-suffix {
  padding: 0 4px 0 0;
}

.mat-mdc-form-field-icon-suffix,
[dir=rtl] .mat-mdc-form-field-icon-prefix {
  padding: 0 0 0 4px;
}

.mat-mdc-form-field-subscript-wrapper .mat-icon,
.mat-mdc-form-field label .mat-icon {
  width: 1em;
  height: 1em;
  font-size: inherit;
}

.mat-mdc-form-field-infix {
  flex: auto;
  min-width: 0;
  width: 180px;
  position: relative;
  box-sizing: border-box;
}
.mat-mdc-form-field-infix:has(textarea[cols]) {
  width: auto;
}

.mat-mdc-form-field .mdc-notched-outline__notch {
  margin-left: -1px;
  -webkit-clip-path: inset(-9em -999em -9em 1px);
  clip-path: inset(-9em -999em -9em 1px);
}
[dir=rtl] .mat-mdc-form-field .mdc-notched-outline__notch {
  margin-left: 0;
  margin-right: -1px;
  -webkit-clip-path: inset(-9em 1px -9em -999em);
  clip-path: inset(-9em 1px -9em -999em);
}

.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-floating-label {
  transition: transform 150ms cubic-bezier(0.4, 0, 0.2, 1), color 150ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input {
  transition: opacity 150ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::-moz-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::-webkit-input-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input:-ms-input-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::-moz-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::-moz-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::-webkit-input-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::-webkit-input-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input:-ms-input-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input:-ms-input-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field--%NS%filled:not(.mdc-ripple-upgraded):focus .mdc-text-field__ripple::before {
  transition-duration: 75ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-line-ripple::after {
  transition: transform 180ms cubic-bezier(0.4, 0, 0.2, 1), opacity 180ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field.mat-form-field-animations-enabled .mat-mdc-form-field-error-wrapper {
  animation-duration: 300ms;
}

.mdc-notched-outline .mdc-floating-label {
  max-width: calc(100% + 1px);
}

.mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  max-width: calc(133.3333333333% + 1px);
}
`],encapsulation:2})})()}return n})();var Fe=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=ee({type:n});static ɵinj=J({imports:[QI,Ge,Ho]})}return n})();var ta=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵcmp=lt({type:n,selectors:[[`ng-component`]],hostAttrs:[`cdk-text-field-style-loader`,``],decls:0,vars:0,template:function(t,i){},styles:[`textarea.cdk-textarea-autosize {
  resize: none;
}

textarea.cdk-textarea-autosize-measuring {
  padding: 2px 0 !important;
  box-sizing: content-box !important;
  height: auto !important;
  overflow: hidden !important;
}

textarea.cdk-textarea-autosize-measuring-firefox {
  padding: 2px 0 !important;
  box-sizing: content-box !important;
  height: 0 !important;
}

@keyframes cdk-text-field-autofill-start { /*!*/ }
@keyframes cdk-text-field-autofill-end { /*!*/ }
.cdk-text-field-autofill-monitored:-webkit-autofill {
  animation: cdk-text-field-autofill-start 0s 1ms;
}

.cdk-text-field-autofill-monitored:not(:-webkit-autofill) {
  animation: cdk-text-field-autofill-end 0s 1ms;
}
`],encapsulation:2})}return n})();var na={passive:!0};var ii=(()=>{class n{_platform=f$1(Ke);_ngZone=f$1(N);_renderer=f$1(it$1).createRenderer(null,null);_styleLoader=f$1(la);_monitoredElements=/* @__PURE__ */ new Map;monitor(e){if(!this._platform.isBrowser)return Ae;this._styleLoader.load(ta);let t=Vo(e),i=this._monitoredElements.get(t);if(i)return i.subject;let a=new E,d=`cdk-text-field-autofilled`,m=L=>{L.animationName===`cdk-text-field-autofill-start`&&!t.classList.contains(d)?(t.classList.add(d),this._ngZone.run(()=>a.next({target:L.target,isAutofilled:!0}))):L.animationName===`cdk-text-field-autofill-end`&&t.classList.contains(d)&&(t.classList.remove(d),this._ngZone.run(()=>a.next({target:L.target,isAutofilled:!1})))},_=this._ngZone.runOutsideAngular(()=>(t.classList.add(`cdk-text-field-autofill-monitored`),this._renderer.listen(t,`animationstart`,m,na)));return this._monitoredElements.set(t,{subject:a,unlisten:_}),a}stopMonitoring(e){let t=Vo(e),i=this._monitoredElements.get(t);i&&(i.unlisten(),i.subject.complete(),t.classList.remove(`cdk-text-field-autofill-monitored`),t.classList.remove(`cdk-text-field-autofilled`),this._monitoredElements.delete(t))}ngOnDestroy(){this._monitoredElements.forEach((e,t)=>this.stopMonitoring(t))}static ɵfac=function(t){return new(t||n)};static ɵprov=w({token:n,factory:n.ɵfac})}return n})();var ai=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=ee({type:n});static ɵinj=J({})}return n})();var oi=new y(`MAT_INPUT_VALUE_ACCESSOR`);var Ct=(()=>{class n{isErrorState(e,t){return!!(e&&e.invalid&&(e.touched||t&&t.submitted))}isSignalErrorState(e){if(!e)return!1;let t=e().invalid(),i=e().touched();return t&&i}static ɵfac=function(t){return new(t||n)};static ɵprov=w({token:n,factory:n.ɵfac})}return n})();var Ue=class{_defaultMatcher;_parentFormGroup;_parentForm;_stateChanges;errorState=!1;matcher;ngControl;formField;constructor(o,e,t,i,a){this._defaultMatcher=o,this._parentFormGroup=t,this._parentForm=i,this._stateChanges=a,e?Io(e.field)&&!e.updateValueAndValidity?(this.formField=e,this.ngControl=null):(this.formField=null,this.ngControl=e):this.ngControl=this.formField=null}updateErrorState(){let o=this.errorState,e=this._getCurrentErrorState(this.matcher||this._defaultMatcher);e!==o&&(this.errorState=e,this._stateChanges.next())}_getCurrentErrorState(o){if(this.formField&&o?.isSignalErrorState)return o.isSignalErrorState(this.formField.field())??!1;let e=this._parentFormGroup||this._parentForm,t=this.ngControl?this.ngControl.control:null;return o?.isErrorState(t,e)??!1}};var ia=[`button`,`checkbox`,`file`,`hidden`,`image`,`radio`,`range`,`reset`,`submit`];var aa=new y(`MAT_INPUT_CONFIG`);var ri=(()=>{class n{_elementRef=f$1(ne);_platform=f$1(Ke);ngControl=f$1(On,{optional:!0,self:!0});_autofillMonitor=f$1(ii);_ngZone=f$1(N);_formField=f$1(et,{optional:!0});_renderer=f$1(ze);_uid=f$1(Ln).getId(`mat-input-`);_previousNativeValue;_inputValueAccessor;_signalBasedValueAccessor;_previousPlaceholder=null;_errorStateTracker;_config=f$1(aa,{optional:!0});_cleanupIosKeyup;_cleanupWebkitWheel;_isServer=!1;_isNativeSelect=!1;_isTextarea=!1;_isInFormField=!1;focused=!1;stateChanges=new E;controlType=`mat-input`;autofilled=!1;get disabled(){return this._disabled}set disabled(e){this._disabled=aM(e),this.focused&&(this.focused=!1,this.stateChanges.next())}_disabled=!1;get id(){return this._id}set id(e){this._id=e||this._uid}_id;placeholder;name;get required(){return this._required??this.ngControl?.control?.hasValidator(Vy.required)??!1}set required(e){this._required=aM(e)}_required;get type(){return this._type}set type(e){this._type=e||`text`,this._validateType(),!this._isTextarea&&s1().has(this._type)&&(this._elementRef.nativeElement.type=this._type)}_type=`text`;get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(e){this._errorStateTracker.matcher=e}userAriaDescribedBy;get value(){return this._signalBasedValueAccessor?this._signalBasedValueAccessor.value():this._inputValueAccessor.value}set value(e){e!==this.value&&(this._signalBasedValueAccessor?this._signalBasedValueAccessor.value.set(e):this._inputValueAccessor.value=e,this.stateChanges.next())}get readonly(){return this._readonly}set readonly(e){this._readonly=aM(e)}_readonly=!1;disabledInteractive;get errorState(){return this._errorStateTracker.errorState}set errorState(e){this._errorStateTracker.errorState=e}_neverEmptyInputTypes=[`date`,`datetime`,`datetime-local`,`month`,`time`,`week`].filter(e=>s1().has(e));constructor(){let e=f$1(Jj,{optional:!0}),t=f$1(rY,{optional:!0}),i=f$1(Ct),a=f$1(oi,{optional:!0,self:!0}),d=f$1(n3,{optional:!0,self:!0}),m=this._elementRef.nativeElement,_=m.nodeName.toLowerCase();a?Io(a.value)?this._signalBasedValueAccessor=a:this._inputValueAccessor=a:this._inputValueAccessor=m,this._previousNativeValue=this.value,this.id=this.id,this._platform.IOS&&this._ngZone.runOutsideAngular(()=>{this._cleanupIosKeyup=this._renderer.listen(m,`keyup`,this._iOSKeyupListener)}),this._errorStateTracker=new Ue(i,d||this.ngControl,t,e,this.stateChanges),this._isServer=!this._platform.isBrowser,this._isNativeSelect=_===`select`,this._isTextarea=_===`textarea`,this._isInFormField=!!this._formField,this.disabledInteractive=this._config?.disabledInteractive||!1,this._isNativeSelect&&(this.controlType=m.multiple?`mat-native-select-multiple`:`mat-native-select`),this._signalBasedValueAccessor&&Pt(()=>{this._signalBasedValueAccessor.value(),this.stateChanges.next()})}ngAfterViewInit(){this._platform.isBrowser&&this._autofillMonitor.monitor(this._elementRef.nativeElement).subscribe(e=>{this.autofilled=e.isAutofilled,this.stateChanges.next()})}ngOnChanges(){this.stateChanges.next()}ngOnDestroy(){this.stateChanges.complete(),this._platform.isBrowser&&this._autofillMonitor.stopMonitoring(this._elementRef.nativeElement),this._cleanupIosKeyup?.(),this._cleanupWebkitWheel?.()}ngDoCheck(){this.ngControl&&(this.updateErrorState(),this.ngControl.disabled!==null&&this.ngControl.disabled!==this.disabled&&(this.disabled=this.ngControl.disabled,this.stateChanges.next())),this._dirtyCheckNativeValue(),this._dirtyCheckPlaceholder()}focus(e){this._elementRef.nativeElement.focus(e)}updateErrorState(){this._errorStateTracker.updateErrorState()}_focusChanged(e){if(e!==this.focused){if(!this._isNativeSelect&&e&&this.disabled&&this.disabledInteractive){let t=this._elementRef.nativeElement;t.type===`number`?(t.type=`text`,t.setSelectionRange(0,0),t.type=`number`):t.setSelectionRange(0,0)}this.focused=e,this.stateChanges.next()}}_onInput(){}_dirtyCheckNativeValue(){let e=this._elementRef.nativeElement.value;this._previousNativeValue!==e&&(this._previousNativeValue=e,this.stateChanges.next())}_dirtyCheckPlaceholder(){let e=this._getPlaceholder();if(e!==this._previousPlaceholder){let t=this._elementRef.nativeElement;this._previousPlaceholder=e,e?t.setAttribute(`placeholder`,e):t.removeAttribute(`placeholder`)}}_getPlaceholder(){return this.placeholder||null}_validateType(){ia.indexOf(this._type)}_isNeverEmpty(){return this._neverEmptyInputTypes.indexOf(this._type)>-1}_isBadInput(){let e=this._elementRef.nativeElement.validity;return e&&e.badInput}get empty(){return!this._isNeverEmpty()&&!this._elementRef.nativeElement.value&&!this._isBadInput()&&!this.autofilled}get shouldLabelFloat(){if(this._isNativeSelect){let e=this._elementRef.nativeElement,t=e.options[0];return this.focused||e.multiple||!this.empty||!!(e.selectedIndex>-1&&t&&t.label)}else return this.focused&&!this.disabled||!this.empty}get describedByIds(){return this._elementRef.nativeElement.getAttribute(`aria-describedby`)?.split(` `)||[]}setDescribedByIds(e){let t=this._elementRef.nativeElement;e.length?t.setAttribute(`aria-describedby`,e.join(` `)):t.removeAttribute(`aria-describedby`)}onContainerClick(){this.focused||this.focus()}_isInlineSelect(){let e=this._elementRef.nativeElement;return this._isNativeSelect&&(e.multiple||e.size>1)}_iOSKeyupListener=e=>{let t=e.target;!t.value&&t.selectionStart===0&&t.selectionEnd===0&&(t.setSelectionRange(1,1),t.setSelectionRange(0,0))};_getReadonlyAttribute(){return this._isNativeSelect?null:this.readonly||this.disabled&&this.disabledInteractive?`true`:null}static ɵfac=function(t){return new(t||n)};static ɵdir=W$1({type:n,selectors:[[`input`,`matInput`,``],[`textarea`,`matInput`,``],[`select`,`matNativeControl`,``],[`input`,`matNativeControl`,``],[`textarea`,`matNativeControl`,``]],hostAttrs:[1,`mat-mdc-input-element`],hostVars:21,hostBindings:function(t,i){t&1&&Mn(`focus`,function(){return i._focusChanged(!0)})(`blur`,function(){return i._focusChanged(!1)})(`input`,function(){return i._onInput()}),t&2&&(jo(`id`,i.id)(`disabled`,i.disabled&&!i.disabledInteractive)(`required`,i.required),St$1(`name`,i.name||null)(`readonly`,i._getReadonlyAttribute())(`aria-disabled`,i.disabled&&i.disabledInteractive?`true`:null)(`aria-invalid`,i.empty&&i.required?null:i.errorState)(`aria-required`,i.required)(`id`,i.id),kn(`mat-input-server`,i._isServer)(`mat-mdc-form-field-textarea-control`,i._isInFormField&&i._isTextarea)(`mat-mdc-form-field-input-control`,i._isInFormField)(`mat-mdc-input-disabled-interactive`,i.disabledInteractive)(`mdc-text-field__input`,i._isInFormField)(`mat-mdc-native-select-inline`,i._isInlineSelect()))},inputs:{disabled:`disabled`,id:`id`,placeholder:`placeholder`,name:`name`,required:`required`,type:`type`,errorStateMatcher:`errorStateMatcher`,userAriaDescribedBy:[0,`aria-describedby`,`userAriaDescribedBy`],value:`value`,readonly:`readonly`,disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,ke]},exportAs:[`matInput`],features:[pt([{provide:Je,useExisting:n}]),Le]})}return n})();var Xt=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=ee({type:n});static ɵinj=J({imports:[Fe,Fe,ai,Ho]})}return n})();var li=(()=>{class n{labelPosition=`after`;static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){return lt({type:n,selectors:[[``,`mat-internal-form-field`,``]],hostAttrs:[1,`mdc-form-field`,`mat-internal-form-field`],hostVars:2,hostBindings:function(i,a){i&2&&kn(`mdc-form-field--align-end`,a.labelPosition===`before`)},inputs:{labelPosition:`labelPosition`},ngContentSelectors:[`*`],decls:1,vars:0,template:function(i,a){i&1&&(Ws(),Gs(0))},styles:[`.mat-internal-form-field {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  display: inline-flex;
  align-items: center;
  vertical-align: middle;
}
.mat-internal-form-field > label, .mat-internal-form-field > .mat-internal-form-field-label {
  margin-left: 0;
  margin-right: auto;
  padding-left: 4px;
  padding-right: 0;
  order: 0;
}
[dir=rtl] .mat-internal-form-field > label, [dir=rtl] .mat-internal-form-field > .mat-internal-form-field-label {
  margin-left: auto;
  margin-right: 0;
  padding-left: 0;
  padding-right: 4px;
}

.mdc-form-field--align-end > label, .mdc-form-field--align-end > .mat-internal-form-field-label {
  margin-left: auto;
  margin-right: 0;
  padding-left: 0;
  padding-right: 4px;
  order: -1;
}
[dir=rtl] .mdc-form-field--align-end .mdc-form-field--align-end label, [dir=rtl] .mdc-form-field--align-end .mdc-form-field--align-end .mat-internal-form-field-label {
  margin-left: 0;
  margin-right: auto;
  padding-left: 4px;
  padding-right: 0;
}
`],encapsulation:2})})()}return n})();var ra=new y(`mat-slide-toggle-default-options`,{providedIn:`root`,factory:()=>({disableToggleValue:!1,hideIcon:!1,disabledInteractive:!1})});var kt=class{source;checked;constructor(o,e){this.source=o,this.checked=e}};var Jt=(()=>{class n{_elementRef=f$1(ne);_focusMonitor=f$1(Sv);_changeDetectorRef=f$1(gt);defaults=f$1(ra);_injector=f$1($);_signalFormField=null;_onChange=e=>{};_onTouched=()=>{};_validatorOnChange=()=>{};_uniqueId;_checked=!1;_createChangeEvent(e){return new kt(this,e)}_labelId;get buttonId(){return`${this.id||this._uniqueId}-button`}_switchElement;focus(){this._switchElement.nativeElement.focus()}_noopAnimations=Nv();_focused=!1;name=null;id;labelPosition=`after`;ariaLabel=null;ariaLabelledby=null;ariaDescribedby;required=!1;color;disabled=!1;fullWidth=!1;disableRipple=!1;tabIndex=0;get checked(){return this._checked}set checked(e){this._checked=e,this._changeDetectorRef.markForCheck()}hideIcon;disabledInteractive;change=new Z;toggleChange=new Z;get inputId(){return`${this.id||this._uniqueId}-input`}constructor(){f$1(la).load(R2);let e=f$1(new Ju(`tabindex`),{optional:!0}),t=this.defaults;this.tabIndex=e==null?0:parseInt(e)||0,this.color=t.color||`accent`,this.id=this._uniqueId=f$1(Ln).getId(`mat-mdc-slide-toggle-`),this.hideIcon=t.hideIcon??!1,this.disabledInteractive=t.disabledInteractive??!1,this._labelId=this._uniqueId+`-label`}ngOnInit(){this._signalFormField=this._injector.get(n3,void 0,{optional:!0,self:!0})}ngAfterContentInit(){this._focusMonitor.monitor(this._elementRef,!0).subscribe(e=>{e===`keyboard`||e===`program`?(this._focused=!0,this._changeDetectorRef.markForCheck()):e||Promise.resolve().then(()=>{this._focused=!1,this._onTouched(),this._changeDetectorRef.markForCheck()})})}ngOnChanges(e){e.required&&this._validatorOnChange()}ngOnDestroy(){this._focusMonitor.stopMonitoring(this._elementRef)}writeValue(e){this.checked=!!e}registerOnChange(e){this._onChange=e}registerOnTouched(e){this._onTouched=e}validate(e){return this.required&&e.value!==!0&&!this._signalFormField?{required:!0}:null}registerOnValidatorChange(e){this._validatorOnChange=e}setDisabledState(e){this.disabled=e,this._changeDetectorRef.markForCheck()}toggle(){this.checked=!this.checked,this._onChange(this.checked)}_emitChangeEvent(){this._onChange(this.checked),this.change.emit(this._createChangeEvent(this.checked))}_handleClick(){this.disabled||(this.toggleChange.emit(),this.defaults.disableToggleValue||(this.checked=!this.checked,this._onChange(this.checked),this.change.emit(new kt(this,this.checked))))}_getAriaLabelledBy(){return this.ariaLabelledby?this.ariaLabelledby:this.ariaLabel?null:this._labelId}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){let e=[`switch`],t=[`*`];function i(a,d){a&1&&(Yi$1(0,`span`,11),Hb(),Yi$1(1,`svg`,13),Zu(2,`path`,14),Us(),Yi$1(3,`svg`,15),Zu(4,`path`,16),Us()())}return lt({type:n,selectors:[[`mat-slide-toggle`]],viewQuery:function(d,m){if(d&1&&Ki$1(e,5),d&2){let _;Zi$1(_=Qi$1())&&(m._switchElement=_.first)}},hostAttrs:[1,`mat-mdc-slide-toggle`],hostVars:15,hostBindings:function(d,m){d&2&&(jo(`id`,m.id),St$1(`tabindex`,null)(`aria-label`,null)(`name`,null)(`aria-labelledby`,null),Qg(m.color?`mat-`+m.color:``),kn(`mat-mdc-slide-toggle-focused`,m._focused)(`mat-mdc-slide-toggle-checked`,m.checked)(`mat-slide-toggle-full-width`,m.fullWidth)(`_mat-animation-noopable`,m._noopAnimations))},inputs:{name:`name`,id:`id`,labelPosition:`labelPosition`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],ariaDescribedby:[0,`aria-describedby`,`ariaDescribedby`],required:[2,`required`,`required`,ke],color:`color`,disabled:[2,`disabled`,`disabled`,ke],fullWidth:[2,`fullWidth`,`fullWidth`,ke],disableRipple:[2,`disableRipple`,`disableRipple`,ke],tabIndex:[2,`tabIndex`,`tabIndex`,a=>a==null?0:fy(a)],checked:[2,`checked`,`checked`,ke],hideIcon:[2,`hideIcon`,`hideIcon`,ke],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,ke]},outputs:{change:`change`,toggleChange:`toggleChange`},exportAs:[`matSlideToggle`],features:[pt([{provide:Ud,useExisting:_t(()=>n),multi:!0},{provide:aa$1,useExisting:n,multi:!0}]),Le],ngContentSelectors:t,decls:14,vars:27,consts:[[`switch`,``],[`mat-internal-form-field`,``,3,`labelPosition`],[`role`,`switch`,`type`,`button`,1,`mdc-switch`,3,`click`,`tabIndex`,`disabled`],[1,`mat-mdc-slide-toggle-touch-target`],[1,`mdc-switch__track`],[1,`mdc-switch__handle-track`],[1,`mdc-switch__handle`],[1,`mdc-switch__shadow`],[1,`mdc-elevation-overlay`],[1,`mdc-switch__ripple`],[`mat-ripple`,``,1,`mat-mdc-slide-toggle-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`,`matRippleCentered`],[1,`mdc-switch__icons`],[1,`mdc-label`,3,`click`,`for`],[`viewBox`,`0 0 24 24`,`aria-hidden`,`true`,1,`mdc-switch__icon`,`mdc-switch__icon--on`],[`d`,`M19.69,5.23L8.96,15.96l-4.23-4.23L2.96,13.5l6,6L21.46,7L19.69,5.23z`],[`viewBox`,`0 0 24 24`,`aria-hidden`,`true`,1,`mdc-switch__icon`,`mdc-switch__icon--off`],[`d`,`M20 13H4v-2h16v2z`]],template:function(d,m){if(d&1&&(Ws(),Yi$1(0,`div`,1)(1,`button`,2,0),Mn(`click`,function(){return m._handleClick()}),Zu(3,`div`,3)(4,`span`,4),Yi$1(5,`span`,5)(6,`span`,6)(7,`span`,7),Zu(8,`span`,8),Us(),Yi$1(9,`span`,9),Zu(10,`span`,10),Us(),pF(11,i,5,0,`span`,11),Us()()(),Yi$1(12,`label`,12),Mn(`click`,function(L){return L.stopPropagation()}),Gs(13),Us()()),d&2){let _=PF(2);Xw(`labelPosition`,m.labelPosition),wg(),kn(`mdc-switch--selected`,m.checked)(`mdc-switch--unselected`,!m.checked)(`mdc-switch--checked`,m.checked)(`mdc-switch--disabled`,m.disabled)(`mat-mdc-slide-toggle-disabled-interactive`,m.disabledInteractive),Xw(`tabIndex`,m.disabled&&!m.disabledInteractive?-1:m.tabIndex)(`disabled`,m.disabled&&!m.disabledInteractive),St$1(`id`,m.buttonId)(`name`,m.name)(`aria-label`,m.ariaLabel)(`aria-labelledby`,m._getAriaLabelledBy())(`aria-describedby`,m.ariaDescribedby)(`aria-required`,m.required||null)(`aria-checked`,m.checked)(`aria-disabled`,m.disabled&&m.disabledInteractive?`true`:null),wg(9),Xw(`matRippleTrigger`,_)(`matRippleDisabled`,m.disableRipple||m.disabled)(`matRippleCentered`,!0),wg(),gF(m.hideIcon?-1:11),wg(),Xw(`for`,m.buttonId),St$1(`id`,m._labelId)}},dependencies:[C1,li],styles:[`.mdc-switch {
  align-items: center;
  background: none;
  border: none;
  cursor: pointer;
  display: inline-flex;
  flex-shrink: 0;
  margin: 0;
  outline: none;
  overflow: visible;
  padding: 0;
  position: relative;
  width: var(--%NS%mat-slide-toggle-track-width, 52px);
}
.mdc-switch.mdc-switch--disabled {
  cursor: default;
  pointer-events: none;
}
.mdc-switch.mat-mdc-slide-toggle-disabled-interactive {
  pointer-events: auto;
}

.mdc-switch__track {
  overflow: hidden;
  position: relative;
  width: 100%;
  height: var(--%NS%mat-slide-toggle-track-height, 32px);
  border-radius: var(--%NS%mat-slide-toggle-track-shape, var(--%NS%mat-sys-corner-full));
}
.mdc-switch--disabled.mdc-switch .mdc-switch__track {
  opacity: var(--%NS%mat-slide-toggle-disabled-track-opacity, 0.12);
}
.mdc-switch__track::before, .mdc-switch__track::after {
  border: 1px solid transparent;
  border-radius: inherit;
  box-sizing: border-box;
  content: "";
  height: 100%;
  left: 0;
  position: absolute;
  width: 100%;
  border-width: var(--%NS%mat-slide-toggle-track-outline-width, 2px);
  border-color: var(--%NS%mat-slide-toggle-track-outline-color, var(--%NS%mat-sys-outline));
}
.mdc-switch--selected .mdc-switch__track::before, .mdc-switch--selected .mdc-switch__track::after {
  border-width: var(--%NS%mat-slide-toggle-selected-track-outline-width, 2px);
  border-color: var(--%NS%mat-slide-toggle-selected-track-outline-color, transparent);
}
.mdc-switch--disabled .mdc-switch__track::before, .mdc-switch--disabled .mdc-switch__track::after {
  border-width: var(--%NS%mat-slide-toggle-disabled-unselected-track-outline-width, 2px);
  border-color: var(--%NS%mat-slide-toggle-disabled-unselected-track-outline-color, var(--%NS%mat-sys-on-surface));
}
@media (forced-colors: active) {
  .mdc-switch__track {
    border-color: currentColor;
  }
}
.mdc-switch__track::before {
  transition: transform 75ms 0ms cubic-bezier(0, 0, 0.2, 1);
  transform: translateX(0);
  background: var(--%NS%mat-slide-toggle-unselected-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch--selected .mdc-switch__track::before {
  transition: transform 75ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  transform: translateX(100%);
}
[dir=rtl] .mdc-switch--selected .mdc-switch--selected .mdc-switch__track::before {
  transform: translateX(-100%);
}
.mdc-switch--selected .mdc-switch__track::before {
  opacity: var(--%NS%mat-slide-toggle-hidden-track-opacity, 0);
  transition: var(--%NS%mat-slide-toggle-hidden-track-transition, opacity 75ms);
}
.mdc-switch--unselected .mdc-switch__track::before {
  opacity: var(--%NS%mat-slide-toggle-visible-track-opacity, 1);
  transition: var(--%NS%mat-slide-toggle-visible-track-transition, opacity 75ms);
}
.mdc-switch:enabled:hover:not(:focus):not(:active) .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-unselected-hover-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch:enabled:focus:not(:active) .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-unselected-focus-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch:enabled:active .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-unselected-pressed-track-color, var(--%NS%mat-sys-surface-variant));
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:hover:not(:focus):not(:active) .mdc-switch__track::before, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:focus:not(:active) .mdc-switch__track::before, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:active .mdc-switch__track::before, .mdc-switch.mdc-switch--disabled .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-disabled-unselected-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch__track::after {
  transform: translateX(-100%);
  background: var(--%NS%mat-slide-toggle-selected-track-color, var(--%NS%mat-sys-primary));
}
[dir=rtl] .mdc-switch__track::after {
  transform: translateX(100%);
}
.mdc-switch--selected .mdc-switch__track::after {
  transform: translateX(0);
}
.mdc-switch--selected .mdc-switch__track::after {
  opacity: var(--%NS%mat-slide-toggle-visible-track-opacity, 1);
  transition: var(--%NS%mat-slide-toggle-visible-track-transition, opacity 75ms);
}
.mdc-switch--unselected .mdc-switch__track::after {
  opacity: var(--%NS%mat-slide-toggle-hidden-track-opacity, 0);
  transition: var(--%NS%mat-slide-toggle-hidden-track-transition, opacity 75ms);
}
.mdc-switch:enabled:hover:not(:focus):not(:active) .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-selected-hover-track-color, var(--%NS%mat-sys-primary));
}
.mdc-switch:enabled:focus:not(:active) .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-selected-focus-track-color, var(--%NS%mat-sys-primary));
}
.mdc-switch:enabled:active .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-selected-pressed-track-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:hover:not(:focus):not(:active) .mdc-switch__track::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:focus:not(:active) .mdc-switch__track::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:active .mdc-switch__track::after, .mdc-switch.mdc-switch--disabled .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-disabled-selected-track-color, var(--%NS%mat-sys-on-surface));
}

.mdc-switch__handle-track {
  height: 100%;
  pointer-events: none;
  position: absolute;
  top: 0;
  transition: transform 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
  left: 0;
  right: auto;
  transform: translateX(0);
  width: calc(100% - var(--%NS%mat-slide-toggle-handle-width));
}
[dir=rtl] .mdc-switch__handle-track {
  left: auto;
  right: 0;
}
.mdc-switch--selected .mdc-switch__handle-track {
  transform: translateX(100%);
}
[dir=rtl] .mdc-switch--selected .mdc-switch__handle-track {
  transform: translateX(-100%);
}

.mdc-switch__handle {
  display: flex;
  pointer-events: auto;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  left: 0;
  right: auto;
  transition: width 75ms cubic-bezier(0.4, 0, 0.2, 1), height 75ms cubic-bezier(0.4, 0, 0.2, 1), margin 75ms cubic-bezier(0.4, 0, 0.2, 1);
  width: var(--%NS%mat-slide-toggle-handle-width);
  height: var(--%NS%mat-slide-toggle-handle-height);
  border-radius: var(--%NS%mat-slide-toggle-handle-shape, var(--%NS%mat-sys-corner-full));
}
[dir=rtl] .mdc-switch__handle {
  left: auto;
  right: 0;
}
.mat-mdc-slide-toggle .mdc-switch--unselected .mdc-switch__handle {
  width: var(--%NS%mat-slide-toggle-unselected-handle-size, 16px);
  height: var(--%NS%mat-slide-toggle-unselected-handle-size, 16px);
  margin: var(--%NS%mat-slide-toggle-unselected-handle-horizontal-margin, 0 8px);
}
.mat-mdc-slide-toggle .mdc-switch--unselected .mdc-switch__handle:has(.mdc-switch__icons) {
  margin: var(--%NS%mat-slide-toggle-unselected-with-icon-handle-horizontal-margin, 0 4px);
}
.mat-mdc-slide-toggle .mdc-switch--selected .mdc-switch__handle {
  width: var(--%NS%mat-slide-toggle-selected-handle-size, 24px);
  height: var(--%NS%mat-slide-toggle-selected-handle-size, 24px);
  margin: var(--%NS%mat-slide-toggle-selected-handle-horizontal-margin, 0 24px);
}
.mat-mdc-slide-toggle .mdc-switch--selected .mdc-switch__handle:has(.mdc-switch__icons) {
  margin: var(--%NS%mat-slide-toggle-selected-with-icon-handle-horizontal-margin, 0 24px);
}
.mat-mdc-slide-toggle .mdc-switch__handle:has(.mdc-switch__icons) {
  width: var(--%NS%mat-slide-toggle-with-icon-handle-size, 24px);
  height: var(--%NS%mat-slide-toggle-with-icon-handle-size, 24px);
}
.mat-mdc-slide-toggle .mdc-switch:active:not(.mdc-switch--disabled) .mdc-switch__handle {
  width: var(--%NS%mat-slide-toggle-pressed-handle-size, 28px);
  height: var(--%NS%mat-slide-toggle-pressed-handle-size, 28px);
}
.mat-mdc-slide-toggle .mdc-switch--%NS%selected:active:not(.mdc-switch--disabled) .mdc-switch__handle {
  margin: var(--%NS%mat-slide-toggle-selected-pressed-handle-horizontal-margin, 0 22px);
}
.mat-mdc-slide-toggle .mdc-switch--%NS%unselected:active:not(.mdc-switch--disabled) .mdc-switch__handle {
  margin: var(--%NS%mat-slide-toggle-unselected-pressed-handle-horizontal-margin, 0 2px);
}
.mdc-switch--disabled.mdc-switch--selected .mdc-switch__handle::after {
  opacity: var(--%NS%mat-slide-toggle-disabled-selected-handle-opacity, 1);
}
.mdc-switch--disabled.mdc-switch--unselected .mdc-switch__handle::after {
  opacity: var(--%NS%mat-slide-toggle-disabled-unselected-handle-opacity, 0.38);
}
.mdc-switch__handle::before, .mdc-switch__handle::after {
  border: 1px solid transparent;
  border-radius: inherit;
  box-sizing: border-box;
  content: "";
  width: 100%;
  height: 100%;
  left: 0;
  position: absolute;
  top: 0;
  transition: background-color 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1), border-color 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
  z-index: -1;
}
@media (forced-colors: active) {
  .mdc-switch__handle::before, .mdc-switch__handle::after {
    border-color: currentColor;
  }
}
.mdc-switch--%NS%selected:enabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-handle-color, var(--%NS%mat-sys-on-primary));
}
.mdc-switch--%NS%selected:enabled:hover:not(:focus):not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-hover-handle-color, var(--%NS%mat-sys-primary-container));
}
.mdc-switch--%NS%selected:enabled:focus:not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-focus-handle-color, var(--%NS%mat-sys-primary-container));
}
.mdc-switch--%NS%selected:enabled:active .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-pressed-handle-color, var(--%NS%mat-sys-primary-container));
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--%NS%selected:hover:not(:focus):not(:active) .mdc-switch__handle::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--%NS%selected:focus:not(:active) .mdc-switch__handle::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--%NS%selected:active .mdc-switch__handle::after, .mdc-switch--selected.mdc-switch--disabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-disabled-selected-handle-color, var(--%NS%mat-sys-surface));
}
.mdc-switch--%NS%unselected:enabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-handle-color, var(--%NS%mat-sys-outline));
}
.mdc-switch--%NS%unselected:enabled:hover:not(:focus):not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-hover-handle-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-switch--%NS%unselected:enabled:focus:not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-focus-handle-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-switch--%NS%unselected:enabled:active .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-pressed-handle-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-switch--unselected.mdc-switch--disabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-disabled-unselected-handle-color, var(--%NS%mat-sys-on-surface));
}
.mdc-switch__handle::before {
  background: var(--%NS%mat-slide-toggle-handle-surface-color);
}

.mdc-switch__shadow {
  border-radius: inherit;
  bottom: 0;
  left: 0;
  position: absolute;
  right: 0;
  top: 0;
}
.mdc-switch:enabled .mdc-switch__shadow {
  box-shadow: var(--%NS%mat-slide-toggle-handle-elevation-shadow);
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:hover:not(:focus):not(:active) .mdc-switch__shadow, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:focus:not(:active) .mdc-switch__shadow, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:active .mdc-switch__shadow, .mdc-switch.mdc-switch--disabled .mdc-switch__shadow {
  box-shadow: var(--%NS%mat-slide-toggle-disabled-handle-elevation-shadow);
}

.mdc-switch__ripple {
  left: 50%;
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%);
  z-index: -1;
  width: var(--%NS%mat-slide-toggle-state-layer-size, 40px);
  height: var(--%NS%mat-slide-toggle-state-layer-size, 40px);
}
.mdc-switch__ripple::after {
  content: "";
  opacity: 0;
}
.mdc-switch--disabled .mdc-switch__ripple::after {
  display: none;
}
.mat-mdc-slide-toggle-disabled-interactive .mdc-switch__ripple::after {
  display: block;
}
.mdc-switch:hover .mdc-switch__ripple::after {
  transition: 75ms opacity cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:enabled:focus .mdc-switch__ripple::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:enabled:active .mdc-switch__ripple::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:enabled:hover:not(:focus) .mdc-switch__ripple::after, .mdc-switch--%NS%unselected:enabled:hover:not(:focus) .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-unselected-hover-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-slide-toggle-unselected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mdc-switch--%NS%unselected:enabled:focus .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-unselected-focus-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-slide-toggle-unselected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mdc-switch--%NS%unselected:enabled:active .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-unselected-pressed-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-slide-toggle-unselected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
  transition: opacity 75ms linear;
}
.mdc-switch--%NS%selected:enabled:hover:not(:focus) .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-selected-hover-state-layer-color, var(--%NS%mat-sys-primary));
  opacity: var(--%NS%mat-slide-toggle-selected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mdc-switch--%NS%selected:enabled:focus .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-selected-focus-state-layer-color, var(--%NS%mat-sys-primary));
  opacity: var(--%NS%mat-slide-toggle-selected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mdc-switch--%NS%selected:enabled:active .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-selected-pressed-state-layer-color, var(--%NS%mat-sys-primary));
  opacity: var(--%NS%mat-slide-toggle-selected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
  transition: opacity 75ms linear;
}

.mdc-switch__icons {
  position: relative;
  height: 100%;
  width: 100%;
  z-index: 1;
  transform: translateZ(0);
}
.mdc-switch--disabled.mdc-switch--unselected .mdc-switch__icons {
  opacity: var(--%NS%mat-slide-toggle-disabled-unselected-icon-opacity, 0.38);
}
.mdc-switch--disabled.mdc-switch--selected .mdc-switch__icons {
  opacity: var(--%NS%mat-slide-toggle-disabled-selected-icon-opacity, 0.38);
}

.mdc-switch__icon {
  bottom: 0;
  left: 0;
  margin: auto;
  position: absolute;
  right: 0;
  top: 0;
  opacity: 0;
  transition: opacity 30ms 0ms cubic-bezier(0.4, 0, 1, 1);
}
.mdc-switch--unselected .mdc-switch__icon {
  width: var(--%NS%mat-slide-toggle-unselected-icon-size, 16px);
  height: var(--%NS%mat-slide-toggle-unselected-icon-size, 16px);
  fill: var(--%NS%mat-slide-toggle-unselected-icon-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch--unselected.mdc-switch--disabled .mdc-switch__icon {
  fill: var(--%NS%mat-slide-toggle-disabled-unselected-icon-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch--selected .mdc-switch__icon {
  width: var(--%NS%mat-slide-toggle-selected-icon-size, 16px);
  height: var(--%NS%mat-slide-toggle-selected-icon-size, 16px);
  fill: var(--%NS%mat-slide-toggle-selected-icon-color, var(--%NS%mat-sys-on-primary-container));
}
.mdc-switch--selected.mdc-switch--disabled .mdc-switch__icon {
  fill: var(--%NS%mat-slide-toggle-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface));
}

.mdc-switch--selected .mdc-switch__icon--on,
.mdc-switch--unselected .mdc-switch__icon--off {
  opacity: 1;
  transition: opacity 45ms 30ms cubic-bezier(0, 0, 0.2, 1);
}

.mat-mdc-slide-toggle {
  -webkit-user-select: none;
  user-select: none;
  display: inline-block;
  -webkit-tap-highlight-color: transparent;
  outline: 0;
}
.mat-mdc-slide-toggle .mat-icon {
  min-height: fit-content;
  flex-shrink: 0;
}
.mat-mdc-slide-toggle .mat-mdc-slide-toggle-ripple,
.mat-mdc-slide-toggle .mdc-switch__ripple::after {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}
.mat-mdc-slide-toggle .mat-mdc-slide-toggle-ripple:not(:empty),
.mat-mdc-slide-toggle .mdc-switch__ripple::after:not(:empty) {
  transform: translateZ(0);
}
.mat-mdc-slide-toggle.mat-mdc-slide-toggle-focused .mat-focus-indicator::before {
  content: "";
}
.mat-mdc-slide-toggle .mat-internal-form-field {
  color: var(--%NS%mat-slide-toggle-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-slide-toggle-label-text-font, var(--%NS%mat-sys-body-medium-font));
  line-height: var(--%NS%mat-slide-toggle-label-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-slide-toggle-label-text-size, var(--%NS%mat-sys-body-medium-size));
  letter-spacing: var(--%NS%mat-slide-toggle-label-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
  font-weight: var(--%NS%mat-slide-toggle-label-text-weight, var(--%NS%mat-sys-body-medium-weight));
}
.mat-mdc-slide-toggle .mat-ripple-element {
  opacity: 0.12;
}
.mat-mdc-slide-toggle .mat-focus-indicator::before {
  border-radius: 50%;
}
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle-track,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__icon,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle::before,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle::after,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__track::before,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__track::after {
  transition: none;
}
.mat-mdc-slide-toggle .mdc-switch:enabled + .mdc-label {
  cursor: pointer;
}
.mat-mdc-slide-toggle .mdc-switch--disabled + label {
  color: var(--%NS%mat-slide-toggle-disabled-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-slide-toggle label:empty {
  display: none;
}

.mat-slide-toggle-full-width {
  width: 100%;
}
.mat-slide-toggle-full-width .mat-internal-form-field {
  width: 100%;
  justify-content: space-between;
}
.mat-slide-toggle-full-width .mat-internal-form-field label {
  margin: 0;
  flex-grow: 1;
  text-align: end;
}
.mat-slide-toggle-full-width .mdc-form-field--align-end label {
  text-align: start;
}

.mat-mdc-slide-toggle-touch-target {
  position: absolute;
  top: 50%;
  left: 50%;
  height: var(--%NS%mat-slide-toggle-touch-target-size, 48px);
  width: 100%;
  transform: translate(-50%, -50%);
  display: var(--%NS%mat-slide-toggle-touch-target-display, block);
}
[dir=rtl] .mat-mdc-slide-toggle-touch-target {
  left: auto;
  right: 50%;
  transform: translate(50%, -50%);
}
`],encapsulation:2})})()}return n})();var en=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=ee({type:n});static ɵinj=J({imports:[Jt,Ho]})}return n})();var tt=class{_multiple;_emitChanges;compareWith;_selection=/* @__PURE__ */ new Set;_deselectedToEmit=[];_selectedToEmit=[];_selected=null;get selected(){return this._selected||(this._selected=Array.from(this._selection.values())),this._selected}changed=new E;bulk={select:o=>this._select(o),deselect:o=>this._deselect(o),setSelection:o=>this._setSelection(o)};constructor(o=!1,e,t=!0,i){this._multiple=o,this._emitChanges=t,this.compareWith=i,e&&e.length&&(o?e.forEach(a=>this._markSelected(a)):this._markSelected(e[0]),this._selectedToEmit.length=0)}select(...o){return this._select(o)}deselect(...o){return this._deselect(o)}setSelection(...o){return this._setSelection(o)}toggle(o){return this.isSelected(o)?this.deselect(o):this.select(o)}clear(o=!0){this._unmarkAll();let e=this._hasQueuedChanges();return o&&this._emitChangeEvent(),e}isSelected(o){return this._selection.has(this._getConcreteValue(o))}isEmpty(){return this._selection.size===0}hasValue(){return!this.isEmpty()}sort(o){this._multiple&&this.selected&&this._selected.sort(o)}isMultipleSelection(){return this._multiple}_select(o){this._verifyValueAssignment(o),o.forEach(t=>this._markSelected(t));let e=this._hasQueuedChanges();return this._emitChangeEvent(),e}_deselect(o){this._verifyValueAssignment(o),o.forEach(t=>this._unmarkSelected(t));let e=this._hasQueuedChanges();return this._emitChangeEvent(),e}_setSelection(o){this._verifyValueAssignment(o);let e=this.selected,t=new Set(o.map(a=>this._getConcreteValue(a)));o.forEach(a=>this._markSelected(a)),e.filter(a=>!t.has(this._getConcreteValue(a,t))).forEach(a=>this._unmarkSelected(a));let i=this._hasQueuedChanges();return this._emitChangeEvent(),i}_emitChangeEvent(){this._selected=null,(this._selectedToEmit.length||this._deselectedToEmit.length)&&(this.changed.next({source:this,added:this._selectedToEmit,removed:this._deselectedToEmit}),this._deselectedToEmit=[],this._selectedToEmit=[])}_markSelected(o){o=this._getConcreteValue(o),this.isSelected(o)||(this._multiple||this._unmarkAll(),this.isSelected(o)||this._selection.add(o),this._emitChanges&&this._selectedToEmit.push(o))}_unmarkSelected(o){o=this._getConcreteValue(o),this.isSelected(o)&&(this._selection.delete(o),this._emitChanges&&this._deselectedToEmit.push(o))}_unmarkAll(){this.isEmpty()||this._selection.forEach(o=>this._unmarkSelected(o))}_verifyValueAssignment(o){o.length>1&&this._multiple}_hasQueuedChanges(){return!!(this._deselectedToEmit.length||this._selectedToEmit.length)}_getConcreteValue(o,e){if(this.compareWith){e=e??this._selection;for(let t of e)if(this.compareWith(o,t))return t;return o}else return o}};var di=(()=>{class n{_animationsDisabled=Nv();state=`unchecked`;disabled=!1;appearance=`full`;static ɵfac=function(t){return new(t||n)};static ɵcmp=lt({type:n,selectors:[[`mat-pseudo-checkbox`]],hostAttrs:[1,`mat-pseudo-checkbox`],hostVars:12,hostBindings:function(t,i){t&2&&kn(`mat-pseudo-checkbox-indeterminate`,i.state===`indeterminate`)(`mat-pseudo-checkbox-checked`,i.state===`checked`)(`mat-pseudo-checkbox-disabled`,i.disabled)(`mat-pseudo-checkbox-minimal`,i.appearance===`minimal`)(`mat-pseudo-checkbox-full`,i.appearance===`full`)(`_mat-animation-noopable`,i._animationsDisabled)},inputs:{state:`state`,disabled:`disabled`,appearance:`appearance`},decls:0,vars:0,template:function(t,i){},styles:[`.mat-pseudo-checkbox {
  border-radius: 2px;
  cursor: pointer;
  display: inline-block;
  vertical-align: middle;
  box-sizing: border-box;
  position: relative;
  flex-shrink: 0;
  transition: border-color 90ms cubic-bezier(0, 0, 0.2, 0.1), background-color 90ms cubic-bezier(0, 0, 0.2, 0.1);
}
.mat-pseudo-checkbox::after {
  position: absolute;
  opacity: 0;
  content: "";
  border-bottom: 2px solid currentColor;
  transition: opacity 90ms cubic-bezier(0, 0, 0.2, 0.1);
}
.mat-pseudo-checkbox._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-pseudo-checkbox._mat-animation-noopable::after {
  transition: none;
}

.mat-pseudo-checkbox-disabled {
  cursor: default;
}

.mat-pseudo-checkbox-indeterminate::after {
  left: 1px;
  opacity: 1;
  border-radius: 2px;
}

.mat-pseudo-checkbox-checked::after {
  left: 1px;
  border-left: 2px solid currentColor;
  transform: rotate(-45deg);
  opacity: 1;
  box-sizing: content-box;
}

.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked::after, .mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate::after {
  color: var(--%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color, var(--%NS%mat-sys-primary));
}
.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled::after, .mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled::after {
  color: var(--%NS%mat-pseudo-checkbox-minimal-disabled-selected-checkmark-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-pseudo-checkbox-full {
  border-color: var(--%NS%mat-pseudo-checkbox-full-unselected-icon-color, var(--%NS%mat-sys-on-surface-variant));
  border-width: 2px;
  border-style: solid;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-disabled {
  border-color: var(--%NS%mat-pseudo-checkbox-full-disabled-unselected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate {
  background-color: var(--%NS%mat-pseudo-checkbox-full-selected-icon-color, var(--%NS%mat-sys-primary));
  border-color: transparent;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked::after, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate::after {
  color: var(--%NS%mat-pseudo-checkbox-full-selected-checkmark-color, var(--%NS%mat-sys-on-primary));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled {
  background-color: var(--%NS%mat-pseudo-checkbox-full-disabled-selected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled::after, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled::after {
  color: var(--%NS%mat-pseudo-checkbox-full-disabled-selected-checkmark-color, var(--%NS%mat-sys-surface));
}

.mat-pseudo-checkbox {
  width: 18px;
  height: 18px;
}

.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked::after {
  width: 14px;
  height: 6px;
  transform-origin: center;
  top: -4.2426406871px;
  left: 0;
  bottom: 0;
  right: 0;
  margin: auto;
}
.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate::after {
  top: 8px;
  width: 16px;
}

.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked::after {
  width: 10px;
  height: 4px;
  transform-origin: center;
  top: -2.8284271247px;
  left: 0;
  bottom: 0;
  right: 0;
  margin: auto;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate::after {
  top: 6px;
  width: 12px;
}
`],encapsulation:2})}return n})();var nn=new y(`MAT_OPTION_PARENT_COMPONENT`);var an=new y(`MatOptgroup`);var tn=class{source;isUserInput;constructor(o,e=!1){this.source=o,this.isUserInput=e}};var Qe=(()=>{class n{_element=f$1(ne);_changeDetectorRef=f$1(gt);_parent=f$1(nn,{optional:!0});group=f$1(an,{optional:!0});_signalDisableRipple=!1;_selected=!1;_active=!1;_mostRecentViewValue=``;get multiple(){return this._parent&&this._parent.multiple}get selected(){return this._selected}value;id=f$1(Ln).getId(`mat-option-`);get disabled(){return this.group&&this.group.disabled||this._disabled()}set disabled(e){this._disabled.set(e)}_disabled=q$1(!1);get disableRipple(){return this._signalDisableRipple?this._parent.disableRipple():!!this._parent?.disableRipple}get hideSingleSelectionIndicator(){return!!(this._parent&&this._parent.hideSingleSelectionIndicator)}onSelectionChange=new Z;_text;_stateChanges=new E;constructor(){let e=f$1(la);e.load(R2),e.load(GI),this._signalDisableRipple=!!this._parent&&Io(this._parent.disableRipple)}get active(){return this._active}get viewValue(){return(this._text?.nativeElement.textContent||``).trim()}select(e=!0){this._selected||(this._selected=!0,this._changeDetectorRef.markForCheck(),e&&this._emitSelectionChangeEvent())}deselect(e=!0){this._selected&&(this._selected=!1,this._changeDetectorRef.markForCheck(),e&&this._emitSelectionChangeEvent())}focus(e,t){let i=this._getHostElement();typeof i.focus==`function`&&i.focus(t)}setActiveStyles(){this._active||(this._active=!0,this._changeDetectorRef.markForCheck())}setInactiveStyles(){this._active&&(this._active=!1,this._changeDetectorRef.markForCheck())}getLabel(){return this.viewValue}_handleKeydown(e){(e.keyCode===13||e.keyCode===32)&&!jr(e)&&(this._selectViaInteraction(),e.preventDefault())}_selectViaInteraction(){this.disabled||(this._selected=this.multiple?!this._selected:!0,this._changeDetectorRef.markForCheck(),this._emitSelectionChangeEvent(!0))}_getTabIndex(){return this.disabled?`-1`:`0`}_getHostElement(){return this._element.nativeElement}ngAfterViewChecked(){if(this._selected){let e=this.viewValue;e!==this._mostRecentViewValue&&(this._mostRecentViewValue&&this._stateChanges.next(),this._mostRecentViewValue=e)}}ngOnDestroy(){this._stateChanges.complete()}_emitSelectionChangeEvent(e=!1){this.onSelectionChange.emit(new tn(this,e))}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){let e=[`text`],t=[[[`mat-icon`]],`*`],i=[`mat-icon`,`*`];function a(_,L){if(_&1&&Zu(0,`mat-pseudo-checkbox`,1),_&2){let C=MF();Xw(`disabled`,C.disabled)(`state`,C.selected?`checked`:`unchecked`)}}function d(_,L){if(_&1&&Zu(0,`mat-pseudo-checkbox`,3),_&2){let C=MF();Xw(`disabled`,C.disabled)}}function m(_,L){if(_&1&&(Yi$1(0,`span`,4),nL(1),Us()),_&2){let C=MF();wg(),Xg(`(`,C.group.label,`)`)}}return lt({type:n,selectors:[[`mat-option`]],viewQuery:function(L,C){if(L&1&&Ki$1(e,7),L&2){let M;Zi$1(M=Qi$1())&&(C._text=M.first)}},hostAttrs:[`role`,`option`,1,`mat-mdc-option`,`mdc-list-item`],hostVars:11,hostBindings:function(L,C){L&1&&Mn(`click`,function(){return C._selectViaInteraction()})(`keydown`,function(R){return C._handleKeydown(R)}),L&2&&(jo(`id`,C.id),St$1(`aria-selected`,C.selected)(`aria-disabled`,C.disabled.toString()),kn(`mdc-list-item--selected`,C.selected)(`mat-mdc-option-multiple`,C.multiple)(`mat-mdc-option-active`,C.active)(`mdc-list-item--disabled`,C.disabled))},inputs:{value:`value`,id:`id`,disabled:[2,`disabled`,`disabled`,ke]},outputs:{onSelectionChange:`onSelectionChange`},exportAs:[`matOption`],ngContentSelectors:i,decls:8,vars:5,consts:[[`text`,``],[`aria-hidden`,`true`,1,`mat-mdc-option-pseudo-checkbox`,3,`disabled`,`state`],[1,`mdc-list-item__primary-text`],[`state`,`checked`,`aria-hidden`,`true`,`appearance`,`minimal`,1,`mat-mdc-option-pseudo-checkbox`,3,`disabled`],[1,`cdk-visually-hidden`],[`aria-hidden`,`true`,`mat-ripple`,``,1,`mat-mdc-option-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`]],template:function(L,C){L&1&&(Ws(t),pF(0,a,1,2,`mat-pseudo-checkbox`,1),Gs(1),Yi$1(2,`span`,2,0),Gs(4,1),Us(),pF(5,d,1,1,`mat-pseudo-checkbox`,3),pF(6,m,2,1,`span`,4),Zu(7,`div`,5)),L&2&&(gF(C.multiple?0:-1),wg(5),gF(!C.multiple&&C.selected&&!C.hideSingleSelectionIndicator?5:-1),wg(),gF(C.group&&C.group._inert?6:-1),wg(),Xw(`matRippleTrigger`,C._getHostElement())(`matRippleDisabled`,C.disabled||C.disableRipple))},dependencies:[di,C1],styles:[`.mat-mdc-option {
  -webkit-user-select: none;
  user-select: none;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  display: flex;
  position: relative;
  align-items: center;
  justify-content: flex-start;
  overflow: hidden;
  min-height: 48px;
  padding: 0 16px;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  color: var(--%NS%mat-option-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-option-label-text-font, var(--%NS%mat-sys-label-large-font));
  line-height: var(--%NS%mat-option-label-text-line-height, var(--%NS%mat-sys-label-large-line-height));
  font-size: var(--%NS%mat-option-label-text-size, var(--%NS%mat-sys-body-large-size));
  letter-spacing: var(--%NS%mat-option-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  font-weight: var(--%NS%mat-option-label-text-weight, var(--%NS%mat-sys-body-large-weight));
}
.mat-mdc-option:hover:not(.mdc-list-item--disabled) {
  background-color: var(--%NS%mat-option-hover-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-hover-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-option:focus.mdc-list-item, .mat-mdc-option.mat-mdc-option-active.mdc-list-item {
  background-color: var(--%NS%mat-option-focus-state-layer-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) calc(var(--%NS%mat-sys-focus-state-layer-opacity) * 100%), transparent));
  outline: 0;
}
.mat-mdc-option.mdc-list-item--%NS%selected:not(.mdc-list-item--disabled):not(.mat-mdc-option-active, .mat-mdc-option-multiple, :focus, :hover) {
  background-color: var(--%NS%mat-option-selected-state-layer-color, var(--%NS%mat-sys-secondary-container));
}
.mat-mdc-option.mdc-list-item--%NS%selected:not(.mdc-list-item--disabled):not(.mat-mdc-option-active, .mat-mdc-option-multiple, :focus, :hover) .mdc-list-item__primary-text {
  color: var(--%NS%mat-option-selected-state-label-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-option .mat-pseudo-checkbox {
  --%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color: var(--%NS%mat-option-selected-state-label-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-mdc-option.mdc-list-item {
  align-items: center;
  background: transparent;
}
.mat-mdc-option.mdc-list-item--disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-option.mdc-list-item--disabled .mat-mdc-option-pseudo-checkbox, .mat-mdc-option.mdc-list-item--disabled .mdc-list-item__primary-text, .mat-mdc-option.mdc-list-item--disabled > mat-icon {
  opacity: 0.38;
}
.mat-mdc-optgroup .mat-mdc-option:not(.mat-mdc-option-multiple) {
  padding-left: 32px;
}
[dir=rtl] .mat-mdc-optgroup .mat-mdc-option:not(.mat-mdc-option-multiple) {
  padding-left: 16px;
  padding-right: 32px;
}
.mat-mdc-option .mat-icon,
.mat-mdc-option .mat-pseudo-checkbox-full {
  margin-right: 16px;
  flex-shrink: 0;
}
[dir=rtl] .mat-mdc-option .mat-icon,
[dir=rtl] .mat-mdc-option .mat-pseudo-checkbox-full {
  margin-right: 0;
  margin-left: 16px;
}
.mat-mdc-option .mat-pseudo-checkbox-minimal {
  margin-left: 16px;
  flex-shrink: 0;
}
[dir=rtl] .mat-mdc-option .mat-pseudo-checkbox-minimal {
  margin-right: 16px;
  margin-left: 0;
}
.mat-mdc-option .mat-mdc-option-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}
.mat-mdc-option .mdc-list-item__primary-text {
  white-space: normal;
  font-size: inherit;
  font-weight: inherit;
  letter-spacing: inherit;
  line-height: inherit;
  font-family: inherit;
  text-decoration: inherit;
  text-transform: inherit;
  margin-right: auto;
}
[dir=rtl] .mat-mdc-option .mdc-list-item__primary-text {
  margin-right: 0;
  margin-left: auto;
}
@media (forced-colors: active) {
  .mat-mdc-option.mdc-list-item--%NS%selected:not(:has(.mat-mdc-option-pseudo-checkbox))::after {
    content: "";
    position: absolute;
    top: 50%;
    right: 16px;
    transform: translateY(-50%);
    width: 10px;
    height: 0;
    border-bottom: solid 10px;
    border-radius: 10px;
  }
  [dir=rtl] .mat-mdc-option.mdc-list-item--%NS%selected:not(:has(.mat-mdc-option-pseudo-checkbox))::after {
    right: auto;
    left: 16px;
  }
}

.mat-mdc-option-multiple {
  --%NS%mat-list-list-item-selected-container-color: var(--%NS%mat-list-list-item-container-color, transparent);
}

.mat-mdc-option-active .mat-focus-indicator::before {
  content: "";
}
`],encapsulation:2})})()}return n})();function si(n,o,e){if(e.length){let t=o.toArray(),i=e.toArray(),a=0;for(let d=0;d<n+1;d++)t[d].group&&t[d].group===i[a]&&a++;return a}return 0}function ci(n,o,e,t){return n<e?n:n+o>e+t?Math.max(0,n-t+o):e}var mi=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=ee({type:n});static ɵinj=J({imports:[Ho]})}return n})();var on=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=ee({type:n});static ɵinj=J({imports:[I2,mi,Qe,Ho]})}return n})();var fa=new y(`mat-select-scroll-strategy`,{providedIn:`root`,factory:()=>{let n=f$1($);return()=>gv(n)}});var pa=new y(`MAT_SELECT_CONFIG`);var ua=new y(`MatSelectTrigger`);var rn=class{source;value;constructor(o,e){this.source=o,this.value=e}};var ui=(()=>{class n{_viewportRuler=f$1(Uo);_changeDetectorRef=f$1(gt);_elementRef=f$1(ne);_dir=f$1(ur,{optional:!0});_idGenerator=f$1(Ln);_renderer=f$1(ze);_parentFormField=f$1(et,{optional:!0});ngControl=f$1(On,{self:!0,optional:!0});_liveAnnouncer=f$1($Y);_defaultOptions=f$1(pa,{optional:!0});_animationsDisabled=Nv();_popoverLocation;_initialized=new E;_cleanupDetach;options;optionGroups;customTrigger;_positions=[{originX:`start`,originY:`bottom`,overlayX:`start`,overlayY:`top`},{originX:`end`,originY:`bottom`,overlayX:`end`,overlayY:`top`},{originX:`start`,originY:`top`,overlayX:`start`,overlayY:`bottom`,panelClass:`mat-mdc-select-panel-above`},{originX:`end`,originY:`top`,overlayX:`end`,overlayY:`bottom`,panelClass:`mat-mdc-select-panel-above`}];_scrollOptionIntoView(e){let t=this.options.toArray()[e];if(t){let i=this.panel.nativeElement,a=si(e,this.options,this.optionGroups),d=t._getHostElement();e===0&&a===1?i.scrollTop=0:i.scrollTop=ci(d.offsetTop,d.offsetHeight,i.scrollTop,i.offsetHeight)}}_positioningSettled(){this._scrollOptionIntoView(this._keyManager.activeItemIndex||0)}_getChangeEvent(e){return new rn(this,e)}_scrollStrategyFactory=f$1(fa);_panelOpen=!1;_compareWith=(e,t)=>e===t;_uid=this._idGenerator.getId(`mat-select-`);_triggerAriaLabelledBy=null;_previousControl;_destroy=new E;_errorStateTracker;stateChanges=new E;disableAutomaticLabeling=!0;userAriaDescribedBy;_selectionModel;_keyManager;_preferredOverlayOrigin;_overlayWidth;_onChange=()=>{};_onTouched=()=>{};_valueId=this._idGenerator.getId(`mat-select-value-`);_scrollStrategy;_overlayPanelClass=this._defaultOptions?.overlayPanelClass||``;get focused(){return this._focused||this._panelOpen}_focused=!1;controlType=`mat-select`;trigger;panel;_overlayDir;panelClass;disabled=!1;get disableRipple(){return this._disableRipple()}set disableRipple(e){this._disableRipple.set(e)}_disableRipple=q$1(!1);tabIndex=0;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(e){this._hideSingleSelectionIndicator=e,this._syncParentProperties()}_hideSingleSelectionIndicator=this._defaultOptions?.hideSingleSelectionIndicator??!1;get placeholder(){return this._placeholder}set placeholder(e){this._placeholder=e,this.stateChanges.next()}_placeholder;get required(){return this._required??this.ngControl?.control?.hasValidator(Vy.required)??!1}set required(e){this._required=e,this.stateChanges.next()}_required;get multiple(){return this._multiple}set multiple(e){this._selectionModel,this._multiple=e}_multiple=!1;disableOptionCentering=this._defaultOptions?.disableOptionCentering??!1;get compareWith(){return this._compareWith}set compareWith(e){this._compareWith=e,this._selectionModel&&this._initializeSelection()}get value(){return this._value}set value(e){this._assignValue(e)&&this._onChange(e)}_value;ariaLabel=``;ariaLabelledby;get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(e){this._errorStateTracker.matcher=e}typeaheadDebounceInterval;sortComparator;get id(){return this._id}set id(e){this._id=e||this._uid,this.stateChanges.next()}_id;get errorState(){return this._errorStateTracker.errorState}set errorState(e){this._errorStateTracker.errorState=e}panelWidth=this._defaultOptions&&typeof this._defaultOptions.panelWidth<`u`?this._defaultOptions.panelWidth:`auto`;canSelectNullableOptions=this._defaultOptions?.canSelectNullableOptions??!1;optionSelectionChanges=Gn(()=>{let e=this.options;return e?e.changes.pipe(Bt(e),Re(()=>Vh(...e.map(t=>t.onSelectionChange)))):this._initialized.pipe(Re(()=>this.optionSelectionChanges))});openedChange=new Z;_openedStream=this.openedChange.pipe(ue(e=>e),X(()=>{}));_closedStream=this.openedChange.pipe(ue(e=>!e),X(()=>{}));selectionChange=new Z;valueChange=new Z;constructor(){let e=f$1(Ct),t=f$1(Jj,{optional:!0}),i=f$1(rY,{optional:!0}),a=f$1(new Ju(`tabindex`),{optional:!0}),d=f$1(_v,{optional:!0}),m=f$1(n3,{optional:!0,self:!0});this.ngControl&&(this.ngControl.valueAccessor=this),this._defaultOptions?.typeaheadDebounceInterval!=null&&(this.typeaheadDebounceInterval=this._defaultOptions.typeaheadDebounceInterval),this._errorStateTracker=new Ue(e,m||this.ngControl,i,t,this.stateChanges),this._scrollStrategy=this._scrollStrategyFactory(),this.tabIndex=a==null?0:parseInt(a)||0,this._popoverLocation=d?.usePopover===!1?null:`inline`,this.id=this.id}ngOnInit(){this._selectionModel=new tt(this.multiple),this.stateChanges.next(),this._viewportRuler.change().pipe(It$1(this._destroy)).subscribe(()=>{this.panelOpen&&(this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._changeDetectorRef.detectChanges())})}ngAfterContentInit(){this._initialized.next(),this._initialized.complete(),this._initKeyManager(),this._selectionModel.changed.pipe(It$1(this._destroy)).subscribe(e=>{e.added.forEach(t=>t.select()),e.removed.forEach(t=>t.deselect())}),this.options.changes.pipe(Bt(null),It$1(this._destroy)).subscribe(()=>{this._resetOptions(),this._initializeSelection()})}ngDoCheck(){let e=this._getTriggerAriaLabelledby(),t=this.ngControl;if(e!==this._triggerAriaLabelledBy){let i=this._elementRef.nativeElement;this._triggerAriaLabelledBy=e,e?i.setAttribute(`aria-labelledby`,e):i.removeAttribute(`aria-labelledby`)}t&&(this._previousControl!==t.control&&(this._previousControl!==void 0&&t.disabled!==null&&t.disabled!==this.disabled&&(this.disabled=t.disabled),this._previousControl=t.control),this.updateErrorState())}ngOnChanges(e){(e.disabled||e.userAriaDescribedBy)&&this.stateChanges.next(),e.typeaheadDebounceInterval&&this._keyManager&&this._keyManager.withTypeAhead(this.typeaheadDebounceInterval),e.panelClass&&this.panelClass instanceof Set&&(this.panelClass=Array.from(this.panelClass))}ngOnDestroy(){this._cleanupDetach?.(),this._keyManager?.destroy(),this._destroy.next(),this._destroy.complete(),this.stateChanges.complete()}toggle(){this.panelOpen?this.close():this.open()}open(){this._canOpen()&&(this._parentFormField&&(this._preferredOverlayOrigin=this._parentFormField.getConnectedOverlayOrigin()),this._cleanupDetach?.(),this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._panelOpen=!0,this._overlayDir.positionChange.pipe(Ye(1)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this._positioningSettled()}),this._overlayDir.attachOverlay(),this._keyManager.withHorizontalOrientation(null),this._highlightCorrectOption(),this._changeDetectorRef.markForCheck(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!0)))}close(){this._panelOpen&&(this._panelOpen=!1,this._exitAndDetach(),this._keyManager.withHorizontalOrientation(this._isRtl()?`rtl`:`ltr`),this._changeDetectorRef.markForCheck(),this._onTouched(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!1)))}_exitAndDetach(){if(this._animationsDisabled||!this.panel){this._detachOverlay();return}this._cleanupDetach?.(),this._cleanupDetach=()=>{t(),clearTimeout(i),this._cleanupDetach=void 0};let e=this.panel.nativeElement,t=this._renderer.listen(e,`animationend`,a=>{a.animationName===`_mat-select-exit`&&(this._cleanupDetach?.(),this._detachOverlay())}),i=setTimeout(()=>{this._cleanupDetach?.(),this._detachOverlay()},200);e.classList.add(`mat-select-panel-exit`)}_detachOverlay(){this._overlayDir.detachOverlay(),this._changeDetectorRef.markForCheck()}writeValue(e){this._assignValue(e)}registerOnChange(e){this._onChange=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this.disabled=e,this._changeDetectorRef.markForCheck(),this.stateChanges.next()}get panelOpen(){return this._panelOpen}get selected(){return this.multiple?this._selectionModel?.selected||[]:this._selectionModel?.selected[0]}get triggerValue(){if(this.empty)return``;if(this._multiple){let e=this._selectionModel.selected.map(t=>t.viewValue);return this._isRtl()&&e.reverse(),e.join(`, `)}return this._selectionModel.selected[0].viewValue}updateErrorState(){this._errorStateTracker.updateErrorState()}_isRtl(){return this._dir?this._dir.value===`rtl`:!1}_handleKeydown(e){this.disabled||(this.panelOpen?this._handleOpenKeydown(e):this._handleClosedKeydown(e))}_handleClosedKeydown(e){let t=e.keyCode,i=t===40||t===38||t===37||t===39,a=t===13||t===32,d=this._keyManager;if(!d.isTyping()&&a&&!jr(e)||(this.multiple||e.altKey)&&i)e.preventDefault(),this.open();else if(!this.multiple){let m=this.selected;d.onKeydown(e);let _=this.selected;_&&m!==_&&this._liveAnnouncer.announce(_.viewValue,1e4)}}_handleOpenKeydown(e){let t=this._keyManager,i=e.keyCode,a=i===40||i===38,d=t.isTyping();if(a&&e.altKey)e.preventDefault(),this.close();else if(!d&&(i===13||i===32)&&t.activeItem&&!jr(e))e.preventDefault(),t.activeItem._selectViaInteraction();else if(!d&&this._multiple&&i===65&&e.ctrlKey){e.preventDefault();let m=this.options.some(_=>!_.disabled&&!_.selected);this.options.forEach(_=>{_.disabled||(m?_.select():_.deselect())})}else{let m=t.activeItemIndex;t.onKeydown(e),this._multiple&&a&&e.shiftKey&&t.activeItem&&t.activeItemIndex!==m&&t.activeItem._selectViaInteraction()}}_handleOverlayKeydown(e){e.keyCode===27&&!jr(e)&&(e.preventDefault(),this.close())}_onFocus(){this.disabled||(this._focused=!0,this.stateChanges.next())}_onBlur(){this._focused=!1,this._keyManager?.cancelTypeahead(),!this.disabled&&!this.panelOpen&&(this._onTouched(),this._changeDetectorRef.markForCheck(),this.stateChanges.next())}get empty(){return!this._selectionModel||this._selectionModel.isEmpty()}_initializeSelection(){Promise.resolve().then(()=>{this.ngControl&&(this._value=this.ngControl.value),this._setSelectionByValue(this._value),this.stateChanges.next()})}_setSelectionByValue(e){if(this.options.forEach(t=>t.setInactiveStyles()),this._selectionModel.clear(),this.multiple&&e)e.forEach(t=>this._selectOptionByValue(t)),this._sortValues();else{let t=this._selectOptionByValue(e);t?this._keyManager.updateActiveItem(t):this.panelOpen||this._keyManager.updateActiveItem(-1)}this._changeDetectorRef.markForCheck()}_selectOptionByValue(e){let t=this.options.find(i=>{if(this._selectionModel.isSelected(i))return!1;try{return(i.value!=null||this.canSelectNullableOptions)&&this._compareWith(i.value,e)}catch{return!1}});return t&&this._selectionModel.select(t),t}_assignValue(e){return e!==this._value||this._multiple&&Array.isArray(e)?(this.options&&this._setSelectionByValue(e),this._value=e,!0):!1}_skipPredicate=e=>this.panelOpen?!1:e.disabled;_getOverlayWidth(e){return this.panelWidth===`auto`?(e instanceof pv?e.elementRef:e||this._elementRef).nativeElement.getBoundingClientRect().width:this.panelWidth===null?``:this.panelWidth}_syncParentProperties(){if(this.options)for(let e of this.options)e._changeDetectorRef.markForCheck()}_initKeyManager(){this._keyManager=new Ov(this.options).withTypeAhead(this.typeaheadDebounceInterval).withVerticalOrientation().withHorizontalOrientation(this._isRtl()?`rtl`:`ltr`).withHomeAndEnd().withPageUpDown().withAllowedModifierKeys([`shiftKey`]).skipPredicate(this._skipPredicate),this._keyManager.tabOut.subscribe(()=>{this.panelOpen&&(!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction(),this.focus(),this.close())}),this._keyManager.change.subscribe(()=>{this._panelOpen&&this.panel?this._scrollOptionIntoView(this._keyManager.activeItemIndex||0):!this._panelOpen&&!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction()})}_resetOptions(){let e=Vh(this.options.changes,this._destroy);this.optionSelectionChanges.pipe(It$1(e)).subscribe(t=>{this._onSelect(t.source,t.isUserInput),t.isUserInput&&!this.multiple&&this._panelOpen&&(this.close(),this.focus())}),Vh(...this.options.map(t=>t._stateChanges)).pipe(It$1(e)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this.stateChanges.next()})}_onSelect(e,t){let i=this._selectionModel.isSelected(e);!this.canSelectNullableOptions&&e.value==null&&!this._multiple?(e.deselect(),this._selectionModel.clear(),this.value!=null&&this._propagateChanges(e.value)):(i!==e.selected&&(e.selected?this._selectionModel.select(e):this._selectionModel.deselect(e)),t&&this._keyManager.setActiveItem(e),this.multiple&&(this._sortValues(),t&&this.focus())),i!==this._selectionModel.isSelected(e)&&this._propagateChanges(),this.stateChanges.next()}_sortValues(){if(this.multiple){let e=this.options.toArray();this._selectionModel.sort((t,i)=>this.sortComparator?this.sortComparator(t,i,e):e.indexOf(t)-e.indexOf(i)),this.stateChanges.next()}}_propagateChanges(e){let t;this.multiple?t=this.selected.map(i=>i.value):t=this.selected?this.selected.value:e,this._value=t,this.valueChange.emit(t),this._onChange(t),this.selectionChange.emit(this._getChangeEvent(t)),this._changeDetectorRef.markForCheck()}_highlightCorrectOption(){if(this._keyManager)if(this.empty){let e=-1;for(let t=0;t<this.options.length;t++)if(!this.options.get(t).disabled){e=t;break}this._keyManager.setActiveItem(e)}else this._keyManager.setActiveItem(this._selectionModel.selected[0])}_canOpen(){return!this._panelOpen&&!this.disabled&&this.options?.length>0&&!!this._overlayDir}focus(e){this._elementRef.nativeElement.focus(e)}_getPanelAriaLabelledby(){if(this.ariaLabel)return null;let e=this._parentFormField?.getLabelId()||null,t=e?e+` `:``;return this.ariaLabelledby?t+this.ariaLabelledby:e}_getAriaActiveDescendant(){return this.panelOpen&&this._keyManager&&this._keyManager.activeItem?this._keyManager.activeItem.id:null}_getTriggerAriaLabelledby(){if(this.ariaLabel)return null;let e=this._parentFormField?.getLabelId()||``;return this.ariaLabelledby&&(e+=` `+this.ariaLabelledby),e||(e=this._valueId),e}get describedByIds(){return this._elementRef.nativeElement.getAttribute(`aria-describedby`)?.split(` `)||[]}setDescribedByIds(e){let t=this._elementRef.nativeElement;e.length?t.setAttribute(`aria-describedby`,e.join(` `)):t.removeAttribute(`aria-describedby`)}onContainerClick(e){let t=Rn(e);t&&(t.tagName===`MAT-OPTION`||t.classList.contains(`cdk-overlay-backdrop`)||t.closest(`.mat-mdc-select-panel`))||(this.focus(),this.open())}get shouldLabelFloat(){return this.panelOpen||!this.empty||this.focused&&!!this.placeholder}static ɵfac=function(t){return new(t||n)};static ɵcmp=(function(){let e=[`trigger`],t=[`panel`],i=[[[`mat-select-trigger`]],`*`],a=[`mat-select-trigger`,`*`];function d(M,R){if(M&1&&(Yi$1(0,`span`,4),nL(1),Us()),M&2){let u=MF();wg(),pE(u.placeholder)}}function m(M,R){M&1&&Gs(0)}function _(M,R){if(M&1&&(Yi$1(0,`span`,11),nL(1),Us()),M&2){let u=MF(2);wg(),pE(u.triggerValue)}}function L(M,R){if(M&1&&(Yi$1(0,`span`,5),pF(1,m,1,0)(2,_,2,1,`span`,11),Us()),M&2){let u=MF();wg(),gF(u.customTrigger?1:2)}}function C(M,R){if(M&1){let u=TF();Yi$1(0,`div`,12,1),Mn(`keydown`,function(U){Mb(u);let Dt=MF();return kb(Dt._handleKeydown(U))}),Gs(2,1),Us()}if(M&2){let u=MF();Qg(u.panelClass),kn(`mat-select-panel-animations-enabled`,!u._animationsDisabled)(`mat-primary`,u._parentFormField?.color===`primary`)(`mat-accent`,u._parentFormField?.color===`accent`)(`mat-warn`,u._parentFormField?.color===`warn`)(`mat-undefined`,!u._parentFormField?.color),St$1(`id`,u.id+`-panel`)(`aria-multiselectable`,u.multiple)(`aria-label`,u.ariaLabel||null)(`aria-labelledby`,u._getPanelAriaLabelledby())}}return lt({type:n,selectors:[[`mat-select`]],contentQueries:function(R,u,D){if(R&1&&Zg(D,ua,5)(D,Qe,5)(D,an,5),R&2){let U;Zi$1(U=Qi$1())&&(u.customTrigger=U.first),Zi$1(U=Qi$1())&&(u.options=U),Zi$1(U=Qi$1())&&(u.optionGroups=U)}},viewQuery:function(R,u){if(R&1&&Ki$1(e,5)(t,5)(IY,5),R&2){let D;Zi$1(D=Qi$1())&&(u.trigger=D.first),Zi$1(D=Qi$1())&&(u.panel=D.first),Zi$1(D=Qi$1())&&(u._overlayDir=D.first)}},hostAttrs:[`role`,`combobox`,`aria-haspopup`,`listbox`,1,`mat-mdc-select`],hostVars:21,hostBindings:function(R,u){R&1&&Mn(`keydown`,function(U){return u._handleKeydown(U)})(`focus`,function(){return u._onFocus()})(`blur`,function(){return u._onBlur()}),R&2&&(St$1(`id`,u.id)(`tabindex`,u.disabled?-1:u.tabIndex)(`aria-controls`,u.panelOpen?u.id+`-panel`:null)(`aria-expanded`,u.panelOpen)(`aria-label`,u.ariaLabel||null)(`aria-required`,u.required.toString())(`aria-disabled`,u.disabled.toString())(`aria-invalid`,u.errorState)(`aria-activedescendant`,u._getAriaActiveDescendant()),kn(`mat-mdc-select-disabled`,u.disabled)(`mat-mdc-select-invalid`,u.errorState)(`mat-mdc-select-required`,u.required)(`mat-mdc-select-empty`,u.empty)(`mat-mdc-select-multiple`,u.multiple)(`mat-select-open`,u.panelOpen))},inputs:{userAriaDescribedBy:[0,`aria-describedby`,`userAriaDescribedBy`],panelClass:`panelClass`,disabled:[2,`disabled`,`disabled`,ke],disableRipple:[2,`disableRipple`,`disableRipple`,ke],tabIndex:[2,`tabIndex`,`tabIndex`,M=>M==null?0:fy(M)],hideSingleSelectionIndicator:[2,`hideSingleSelectionIndicator`,`hideSingleSelectionIndicator`,ke],placeholder:`placeholder`,required:[2,`required`,`required`,ke],multiple:[2,`multiple`,`multiple`,ke],disableOptionCentering:[2,`disableOptionCentering`,`disableOptionCentering`,ke],compareWith:`compareWith`,value:`value`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],errorStateMatcher:`errorStateMatcher`,typeaheadDebounceInterval:[2,`typeaheadDebounceInterval`,`typeaheadDebounceInterval`,fy],sortComparator:`sortComparator`,id:`id`,panelWidth:`panelWidth`,canSelectNullableOptions:[2,`canSelectNullableOptions`,`canSelectNullableOptions`,ke]},outputs:{openedChange:`openedChange`,_openedStream:`opened`,_closedStream:`closed`,selectionChange:`selectionChange`,valueChange:`valueChange`},exportAs:[`matSelect`],features:[pt([{provide:Je,useExisting:n},{provide:nn,useExisting:n}]),Le],ngContentSelectors:a,decls:11,vars:10,consts:[[`fallbackOverlayOrigin`,`cdkOverlayOrigin`,`trigger`,``],[`panel`,``],[`cdk-overlay-origin`,``,1,`mat-mdc-select-trigger`,3,`click`],[1,`mat-mdc-select-value`],[1,`mat-mdc-select-placeholder`,`mat-mdc-select-min-line`],[1,`mat-mdc-select-value-text`],[1,`mat-mdc-select-arrow-wrapper`],[1,`mat-mdc-select-arrow`],[`viewBox`,`0 0 24 24`,`width`,`24px`,`height`,`24px`,`focusable`,`false`,`aria-hidden`,`true`],[`d`,`M7 10l5 5 5-5z`],[`cdk-connected-overlay`,``,`cdkConnectedOverlayHasBackdrop`,``,`cdkConnectedOverlayBackdropClass`,`cdk-overlay-transparent-backdrop`,3,`detach`,`backdropClick`,`overlayKeydown`,`cdkConnectedOverlayDisableClose`,`cdkConnectedOverlayPanelClass`,`cdkConnectedOverlayScrollStrategy`,`cdkConnectedOverlayOrigin`,`cdkConnectedOverlayPositions`,`cdkConnectedOverlayWidth`,`cdkConnectedOverlayFlexibleDimensions`,`cdkConnectedOverlayUsePopover`],[1,`mat-mdc-select-min-line`],[`role`,`listbox`,`tabindex`,`-1`,1,`mat-mdc-select-panel`,`mdc-menu-surface`,`mdc-menu-surface--open`,3,`keydown`]],template:function(R,u){if(R&1&&(Ws(i),Yi$1(0,`div`,2,0),Mn(`click`,function(){return u.open()}),Yi$1(3,`div`,3),pF(4,d,2,1,`span`,4)(5,L,3,1,`span`,5),Us(),Yi$1(6,`div`,6)(7,`div`,7),Hb(),Yi$1(8,`svg`,8),Zu(9,`path`,9),Us()()()(),Gi(10,C,3,16,`ng-template`,10),Mn(`detach`,function(){return u.close()})(`backdropClick`,function(){return u.close()})(`overlayKeydown`,function(U){return u._handleOverlayKeydown(U)})),R&2){let D=PF(1);wg(3),St$1(`id`,u._valueId),wg(),gF(u.empty?4:5),wg(6),Xw(`cdkConnectedOverlayDisableClose`,!0)(`cdkConnectedOverlayPanelClass`,u._overlayPanelClass)(`cdkConnectedOverlayScrollStrategy`,u._scrollStrategy)(`cdkConnectedOverlayOrigin`,u._preferredOverlayOrigin||D)(`cdkConnectedOverlayPositions`,u._positions)(`cdkConnectedOverlayWidth`,u._overlayWidth)(`cdkConnectedOverlayFlexibleDimensions`,!0)(`cdkConnectedOverlayUsePopover`,u._popoverLocation)}},dependencies:[pv,IY],styles:[`@keyframes _mat-select-enter {
  from {
    opacity: 0;
    transform: scaleY(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes _mat-select-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-mdc-select {
  display: inline-block;
  width: 100%;
  outline: none;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  color: var(--%NS%mat-select-enabled-trigger-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-select-trigger-text-font, var(--%NS%mat-sys-body-large-font));
  line-height: var(--%NS%mat-select-trigger-text-line-height, var(--%NS%mat-sys-body-large-line-height));
  font-size: var(--%NS%mat-select-trigger-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-select-trigger-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-select-trigger-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}

div.mat-mdc-select-panel {
  box-shadow: var(--%NS%mat-select-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));
}

.mat-mdc-select-disabled {
  color: var(--%NS%mat-select-disabled-trigger-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-select-disabled .mat-mdc-select-placeholder {
  color: var(--%NS%mat-select-disabled-trigger-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-select-trigger {
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  position: relative;
  box-sizing: border-box;
  width: 100%;
}
.mat-mdc-select-disabled .mat-mdc-select-trigger {
  -webkit-user-select: none;
  user-select: none;
  cursor: default;
}

.mat-mdc-select-value {
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mat-mdc-select-value-text {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.mat-mdc-select-arrow-wrapper {
  height: 24px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
}
.mat-form-field-appearance-fill .mdc-text-field--no-label .mat-mdc-select-arrow-wrapper {
  transform: none;
}

.mat-mdc-form-field .mat-mdc-select.mat-mdc-select-invalid .mat-mdc-select-arrow,
.mat-form-field-invalid:not(.mat-form-field-disabled) .mat-mdc-form-field-infix::after {
  color: var(--%NS%mat-select-invalid-arrow-color, var(--%NS%mat-sys-error));
}

.mat-mdc-select-arrow {
  width: 10px;
  height: 5px;
  position: relative;
  color: var(--%NS%mat-select-enabled-arrow-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-form-field.mat-focused .mat-mdc-select-arrow {
  color: var(--%NS%mat-select-focused-arrow-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-form-field .mat-mdc-select.mat-mdc-select-disabled .mat-mdc-select-arrow {
  color: var(--%NS%mat-select-disabled-arrow-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-select-open .mat-mdc-select-arrow {
  transform: rotate(180deg);
}
.mat-form-field-animations-enabled .mat-mdc-select-arrow {
  transition: transform 80ms linear;
}
.mat-mdc-select-arrow svg {
  fill: currentColor;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
@media (forced-colors: active) {
  .mat-mdc-select-arrow svg {
    fill: CanvasText;
  }
  .mat-mdc-select-disabled .mat-mdc-select-arrow svg {
    fill: GrayText;
  }
}

div.mat-mdc-select-panel {
  width: 100%;
  max-height: 275px;
  outline: 0;
  overflow: auto;
  padding: 8px 0;
  box-sizing: border-box;
  transform-origin: top center;
  border-radius: 0 0 4px 4px;
  position: relative;
  background-color: var(--%NS%mat-select-panel-background-color, var(--%NS%mat-sys-surface-container));
}
.mat-mdc-select-panel-above div.mat-mdc-select-panel {
  border-radius: 4px 4px 0 0;
  transform-origin: bottom center;
}
@media (forced-colors: active) {
  div.mat-mdc-select-panel {
    outline: solid 1px;
  }
}

.mat-select-panel-animations-enabled {
  animation: _mat-select-enter 120ms cubic-bezier(0, 0, 0.2, 1) forwards;
}
.mat-select-panel-animations-enabled.mat-select-panel-exit {
  animation: _mat-select-exit 100ms linear forwards;
}

.mat-mdc-select-placeholder {
  transition: color 400ms 133.3333333333ms cubic-bezier(0.25, 0.8, 0.25, 1);
  color: var(--%NS%mat-select-placeholder-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-form-field:not(.mat-form-field-animations-enabled) .mat-mdc-select-placeholder, ._mat-animation-noopable .mat-mdc-select-placeholder {
  transition: none;
}
.mat-form-field-hide-placeholder .mat-mdc-select-placeholder {
  color: transparent;
  -webkit-text-fill-color: transparent;
  transition: none;
  display: block;
}

.mat-mdc-form-field-type-mat-select:not(.mat-form-field-disabled) .mat-mdc-text-field-wrapper {
  cursor: pointer;
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-fill .mat-mdc-floating-label {
  max-width: calc(100% - 18px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-fill .mdc-floating-label--float-above {
  max-width: calc(100% / 0.75 - 24px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-outline .mdc-notched-outline__notch {
  max-width: calc(100% - 60px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-outline .mdc-text-field--label-floating .mdc-notched-outline__notch {
  max-width: calc(100% - 24px);
}

.mat-mdc-select-min-line:empty::before {
  content: " ";
  white-space: pre;
  width: 1px;
  display: inline-block;
  visibility: hidden;
}

.mat-form-field-appearance-fill .mat-mdc-select-arrow-wrapper {
  transform: var(--%NS%mat-select-arrow-transform, translateY(-8px));
}
`],encapsulation:2})})()}return n})();var ln=(()=>{class n{static ɵfac=function(t){return new(t||n)};static ɵmod=ee({type:n});static ɵinj=J({imports:[Sl,on,Ho,sv,Fe,on]})}return n})();var ga=[q2$1,Fe,Xt,en,ln];var hi=(()=>{class n{static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵmod=ee({type:n})}static{this.ɵinj=J({imports:[ga,q2$1,Fe,Xt,en,ln]})}}return n})();var bi=(function(n){return n.Default=`default`,n.Faster=`faster`,n})(bi||{});var Ft=(()=>{class n{constructor(){this.splitorIcon=J1,this.animating=!0,this.color=`#000`,this.speed=bi.Default}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵcmp=lt({type:n,selectors:[[`lcd-splitor`]],hostAttrs:[1,`lcd-splitor`],hostVars:6,hostBindings:function(t,i){t&2&&(Xu(`color`,i.color),kn(`lcd-splitor--animate-faster`,i.speed===`faster`)(`lcd-splitor--animating`,i.animating))},inputs:{animating:`animating`,color:`color`,speed:`speed`},standalone:!1,decls:5,vars:5,consts:[[3,`icon`]],template:function(t,i){t&1&&Zu(0,`fa-icon`,0)(1,`fa-icon`,0)(2,`fa-icon`,0)(3,`fa-icon`,0)(4,`fa-icon`,0),t&2&&(Xw(`icon`,i.splitorIcon),wg(),Xw(`icon`,i.splitorIcon),wg(),Xw(`icon`,i.splitorIcon),wg(),Xw(`icon`,i.splitorIcon),wg(),Xw(`icon`,i.splitorIcon))},dependencies:[Ese],styles:[`.lcd-splitor{display:flex;flex-direction:row}.lcd-splitor--animating>:nth-child(1){animation:1.5s .25s infinite splitor-animation}.lcd-splitor--animating>:nth-child(2){animation:1.5s .5s infinite splitor-animation}.lcd-splitor--animating>:nth-child(3){animation:1.5s .75s infinite splitor-animation}.lcd-splitor--animating>:nth-child(4){animation:1.5s 1s infinite splitor-animation}.lcd-splitor--animating>:nth-child(5){animation:1.5s 1.25s infinite splitor-animation}.lcd-splitor--animate-faster>:nth-child(n){animation-duration:.85s}@keyframes splitor-animation{0%{opacity:0}to{opacity:1}}
`],encapsulation:2})}}return n})();var h;(function(n){n.NotInService=`not-in-service`,n.OnTheWay=`on-the-way`,n.ArrivingSoon=`arriving-soon`,n.Arrived=`arrived`,n.Past=`past`})(h||(h={}));var be=(()=>{class n{constructor(){this.running=new xe(null),this.playlist$=this.runningState$.pipe(ue(e=>e!=null),X(e=>{let{current:t,next:i}=e,a;switch(t.status!==h.Past?a=t:a=i,a.status){case h.ArrivingSoon:case h.Arrived:return a.voices?.[a.status]??{};default:return{}}}),X(e=>{if(Object.keys(e).length===0)return[];let{ch:t,en:i}=e,a=[];for(let d=0;d<t.length;d++){let m=t[d],_=i[d];m&&a.push(g({lang:`ch`},m)),_&&a.push(g({lang:`en`},_))}return i.length>t.length&&a.push(...i.slice(t.length).filter(d=>d?.voiceUrl?.length>0)),a}),kc(1))}get runningState$(){return this.running.asObservable()}init(e,t){let i=g({},e);if(i.stations=e.stations.map(a=>P(g({},a),{status:h.OnTheWay,disabled:t?.disabledStations?.includes?.(a.id)})),e.direction===`down`&&(i.stations=i.stations.reverse()),i.from=i.stations[0],t.from){let a=i.stations.findIndex(d=>d.id===t.from);a!==-1&&(i.stations.slice(0,a).forEach(d=>d.status=h.NotInService),i.from=i.stations[a])}if(i.to=i.stations.at(-1),t.to){let a=i.stations.findIndex(d=>d.id===t.to);a&&(i.stations.slice(a+1).forEach(d=>d.status=h.NotInService),i.to=i.stations[a])}return this.runningLine=i,this.setStartStation(),this.runningLine}getNextStation(e){let{stations:t}=this.runningLine,i=e+1;if(i===t.length)return null;let a=t[i];return a.disabled?this.getNextStation(i):{index:i,station:a}}setStartStation(){let{from:e,stations:t}=this.runningLine;for(let i=0;i<t.length;i++)if(e===t[i]){e.status=h.ArrivingSoon;let d=this.getNextStation(i);this.running.next({current:Object.assign(e),next:d?Object.assign(d):null});break}}next(){let{stations:e}=this.runningLine,t=e.findIndex(m=>m.status===h.ArrivingSoon||m.status===h.Arrived);if(t===-1)return;let i=e[t],{index:a,station:d}=this.getNextStation(t)??{};switch(i.status){case h.ArrivingSoon:i.status=h.Arrived;break;case h.Arrived:if(i.id===this.runningLine.to.id)return;if(i.status=h.Past,d){if(typeof a==`number`&&a>t+1)for(let m=t+1;m<a;m++)e[m].status=h.Past;d.status=h.ArrivingSoon}}this.running.next({current:Object.assign(i),next:d?Object.assign(d):null})}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵprov=k({token:n,factory:n.ɵfac})}}return n})();function It(n){if(!n||!n.main)return``;let{prefix:o,main:e,suffix:t}=n;return[o,e,t].filter(i=>i).join(``)}var Ot=(()=>{class n{constructor(){this.transform=It}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵpipe=Fr({name:`lineName`,type:n,pure:!0,standalone:!1})}}return n})();function ba(n,o){if(n&1&&(Yi$1(0,`div`,15)(1,`span`,16),nL(2,`下一站`),Us(),Yi$1(3,`span`,17),nL(4,`Next`),Us()(),Yi$1(5,`div`,18)(6,`span`,16),nL(7),Us(),Yi$1(8,`span`,17),nL(9),pL(10,`stripNewLine`),Us()()),n&2){let e=MF();wg(7),pE(e.nameCh),wg(2),Xg(` `,gL(10,2,e.nameEn),` `)}}function _a(n,o){if(n&1&&(Yi$1(0,`div`,15)(1,`span`,16),nL(2,`到达站`),Us(),Yi$1(3,`span`,17),nL(4,`Arrived`),Us()(),Yi$1(5,`div`,18)(6,`span`,16),nL(7),Us(),Yi$1(8,`span`,17),nL(9),pL(10,`stripNewLine`),Us()()),n&2){let e=MF();wg(7),pE(e.nameCh),wg(2),Xg(` `,gL(10,2,e.nameEn),` `)}}function va(n,o){if(n&1&&pF(0,ba,11,4)(1,_a,11,4),n&2){let e=o;gF(e.status===`arriving-soon`?0:e.status===`arrived`?1:-1)}}var xi=(()=>{class n{constructor(e){this.runningLineService=e,this.splitorIcon=J1,this.running$=e.runningState$.pipe(ue(t=>t!=null),X(t=>{let{current:i}=t;return i.status!==h.Past?i:t.next}))}static{this.ɵfac=function(t){return new(t||n)(L(be))}}static{this.ɵcmp=lt({type:n,selectors:[[`lcd-header`]],inputs:{line:`line`},standalone:!1,decls:28,vars:12,consts:[[1,`lcd-header`,`lcd-header--grid`],[1,`lcd-header__logo-container`],[`src`,`assets/logo.png`,`alt`,`Jinan Metro Logo`,1,`lcd-header__logo`],[1,`lcd-header__line-number`],[1,`lcd-header__line-number__text`],[1,`lcd-header__line-number__text__ch`],[1,`lcd-header__line-number__text__en`],[1,`lcd-header__station`],[1,`lcd-header__dest`],[1,`lcd-header__dest__a`],[1,`lcd-header__dest__cn`],[1,`lcd-header__dest__en`],[1,`lcd-header__dest__splitor`],[`color`,`var(--foreground-color)`],[1,`lcd-header__dest__b`],[1,`lcd-header__station__prefix`],[1,`lcd-header__station__cn`],[1,`lcd-header__station__en`],[1,`lcd-header__station__station-name`]],template:function(t,i){if(t&1&&(Yi$1(0,`div`,0)(1,`div`,1),Zu(2,`img`,2),Us(),Yi$1(3,`div`,3)(4,`span`),nL(5),Us(),Yi$1(6,`div`,4)(7,`span`,5),nL(8),Us(),Yi$1(9,`span`,6),nL(10),pL(11,`lineName`),Us()()(),Yi$1(12,`div`,7),pF(13,va,2,1),pL(14,`async`),Us(),Yi$1(15,`div`,8)(16,`div`,9)(17,`span`,10),nL(18),Us(),Yi$1(19,`span`,11),nL(20),Us()(),Yi$1(21,`div`,12),Zu(22,`lcd-splitor`,13),Us(),Yi$1(23,`div`,14)(24,`span`,10),nL(25),Us(),Yi$1(26,`span`,11),nL(27),Us()()()()),t&2){let a;wg(5),pE(i.line.nameCh.main),wg(3),Xg(` `,i.line.nameCh.suffix,` `),wg(2),Xg(` `,gL(11,8,i.line.nameEn),` `),wg(3),gF((a=gL(14,10,i.running$))?13:-1,a),wg(5),pE(i.line.from.nameCh),wg(2),pE(i.line.from.nameEn),wg(5),pE(i.line.to.nameCh),wg(2),pE(i.line.to.nameEn)}},dependencies:[Ft,I1,ble,Ot],styles:[`.lcd-header[_ngcontent-%COMP%]{padding:8px 64px 8px 72px;height:96px;display:flex;flex-direction:row;background-color:var(--%NS%line-color)}.lcd-header__logo-container[_ngcontent-%COMP%]{flex:0 0;display:flex;flex-direction:column;justify-content:center;padding:8px;background-color:#fff;border-radius:8px}.lcd-header__logo[_ngcontent-%COMP%]{height:100%}.lcd-header__line-number[_ngcontent-%COMP%]{flex:0 0;margin-left:32px;display:flex;flex-direction:row;word-break:keep-all;white-space:nowrap;align-items:center;color:var(--%NS%foreground-color)}.lcd-header__line-number[_ngcontent-%COMP%] > span[_ngcontent-%COMP%]{font-weight:700;font-size:98px;line-height:96px}.lcd-header__line-number__text[_ngcontent-%COMP%]{margin-left:8px;display:flex;flex-direction:column;justify-content:center}.lcd-header__line-number__text__ch[_ngcontent-%COMP%]{font-size:48px;line-height:1.2}.lcd-header__line-number__text__en[_ngcontent-%COMP%]{font-size:28px}.lcd-header__station[_ngcontent-%COMP%]{flex:1 1;margin:-8px 40px;min-width:34.5834%;display:flex;flex-direction:row;align-items:center;justify-content:space-evenly;border-radius:0 0 8px 8px;background-color:#fff;box-shadow:2px 2px 5px #000000a6}.lcd-header__station__prefix[_ngcontent-%COMP%], .lcd-header__station__station-name[_ngcontent-%COMP%]{padding:0 40px;display:flex;flex-direction:column;word-break:keep-all;white-space:nowrap;text-align:center}.lcd-header__station__cn[_ngcontent-%COMP%]{font-weight:700;font-size:48px;line-height:1.2}.lcd-header__station__en[_ngcontent-%COMP%]{font-size:28px}.lcd-header__dest[_ngcontent-%COMP%]{flex:1 0;display:flex;flex-direction:row;align-items:center;justify-content:flex-end;color:var(--%NS%foreground-color)}.lcd-header__dest__splitor[_ngcontent-%COMP%]{margin:0 24px;font-size:48px}.lcd-header__dest__cn[_ngcontent-%COMP%]{font-size:48px;line-height:1.2}.lcd-header__dest__en[_ngcontent-%COMP%]{font-size:28px}.lcd-header__dest__a[_ngcontent-%COMP%], .lcd-header__dest__b[_ngcontent-%COMP%]{display:flex;flex-direction:column;word-break:keep-all;white-space:nowrap;text-align:center}.lcd-header--grid[_ngcontent-%COMP%]{display:grid;grid-template-rows:100%;grid-template-columns:repeat(2,1fr) repeat(2,3fr);column-gap:32px}.lcd-header--grid[_ngcontent-%COMP%]   .lcd-header__line-number[_ngcontent-%COMP%]{margin-left:0}.lcd-header--grid[_ngcontent-%COMP%]   .lcd-header__station[_ngcontent-%COMP%]{justify-self:stretch;margin-right:0;margin-left:0}`],changeDetection:1})}}return n})();var _e=(()=>{class n{get config$(){return this.configSubject.asObservable()}get config(){return this.configSubject.getValue()}constructor(){this.configSubject=new xe({nextOnAudioEnded:!0,nextGap:1e3,disabledStations:[]})}update(e){this.configSubject.next(Object.assign({},this.configSubject.value,e))}reset(e={}){this.configSubject.next(g({nextOnAudioEnded:!0,nextGap:1e3,disabledStations:[]},e))}toggleStationDisabled(e){let{disabledStations:t}=this.config,i;t.includes(e)?i=t.filter(a=>a!==e):i=[...t,e],this.update({disabledStations:i})}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵprov=k({token:n,factory:n.ɵfac})}}return n})();var yi=(()=>{class n{static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵcmp=lt({type:n,selectors:[[`lcd-transfer-icon`]],hostVars:4,hostBindings:function(t,i){t&2&&Xu(`--%NS%primary-color`,i.mainColor)(`--%NS%secondary-color`,i.transferColor||i.mainColor)},inputs:{mainColor:`mainColor`,transferColor:`transferColor`},standalone:!1,decls:3,vars:0,consts:[[`xmlns`,`http://www.w3.org/2000/svg`,`viewBox`,`0 0 512 512`,1,`svg-inline--fa`],[`d`,`M16 312v7.6 .7V440c0 9.7 5.8 18.5 14.8 22.2s19.3 1.7 26.2-5.2l41.6-41.6c87.6 86.5 228.7 86.2 315.8-1c24.4-24.4 42.1-53.1 52.9-83.7c5.9-16.7-2.9-34.9-19.5-40.8s-34.9 2.9-40.8 19.5c-7.7 21.8-20.2 42.3-37.8 59.8c-62.2 62.2-162.7 62.5-225.3 1L185 329c6.9-6.9 8.9-17.2 5.2-26.2s-12.5-14.8-22.2-14.8H48.4h-.7H40c-13.3 0-24 10.7-24 24z`,2,`fill`,`var(--primary-color)`],[`d`,`M142.9 142.9c62.2-62.2 162.7-62.5 225.3-1L327 183c-6.9 6.9-8.9 17.2-5.2 26.2s12.5 14.8 22.2 14.8H463.5c0 0 0 0 0 0H472c13.3 0 24-10.7 24-24V72c0-9.7-5.8-18.5-14.8-22.2s-19.3-1.7-26.2 5.2L413.4 96.6c-87.6-86.5-228.7-86.2-315.8 1C73.2 122 55.6 150.7 44.8 181.4c-5.9 16.7 2.9 34.9 19.5 40.8s34.9-2.9 40.8-19.5c7.7-21.8 20.2-42.3 37.8-59.8z`,2,`fill`,`var(--secondary-color)`]],template:function(t,i){t&1&&(Hb(),Yi$1(0,`svg`,0),Zu(1,`path`,1)(2,`path`,2),Us())},encapsulation:2})}}return n})();var wi=(()=>{class n{constructor(e){this.containerConfigService=e}setFrom(){this.containerConfigService.update({from:this.station.id})}toggleEnabled(){this.containerConfigService.toggleStationDisabled(this.station.id)}setTo(){if(this.line){let{from:e,stations:t}=this.line,i=t.findIndex(d=>d.id===e.id),a=t.findIndex(d=>d.id===this.station.id);if(a===i){alert(`起始站和终点站不能为同一站`);return}else if(a<i){alert(`终点站不能在起始站前`);return}}this.containerConfigService.update({to:this.station.id})}static{this.ɵfac=function(t){return new(t||n)(L(_e))}}static{this.ɵcmp=lt({type:n,selectors:[[`lcd-station-toolbar`]],hostAttrs:[1,`lcd-station__toolbar`],inputs:{line:`line`,station:`station`},standalone:!1,decls:6,vars:1,consts:[[1,`lcd-station__toolbar-item`,3,`click`]],template:function(t,i){t&1&&(Yi$1(0,`div`,0),Mn(`click`,function(){return i.setFrom()}),nL(1,` \u8D77
`),Us(),Yi$1(2,`div`,0),Mn(`click`,function(){return i.toggleEnabled()}),nL(3),Us(),Yi$1(4,`div`,0),Mn(`click`,function(){return i.setTo()}),nL(5,` \u7EC8
`),Us()),t&2&&(wg(3),Xg(` `,i.station.disabled?`启`:`禁`,`
`))},styles:[`.lcd-station__toolbar{position:absolute;top:48px;right:0;display:flex;flex-direction:row;padding:4px 0;background-color:#fff;border-radius:4px;box-shadow:0 2px 10px #0006;transform:translate(calc(50% - 20px));display:none}.lcd-station--showing-editing-bar .lcd-station__toolbar{display:flex}.lcd-station__toolbar-item{margin:0 4px;display:flex;flex-direction:column;align-items:center;width:24px;height:24px;border:1px solid rgba(0,0,0,.4);border-radius:50%;cursor:pointer}.lcd-station__toolbar-item:hover{box-shadow:2px 2px 7px -3px #0006}
`],encapsulation:2})}}return n})();var Sa=(n,o)=>o.id;function Ca(n,o){if(n&1&&Zu(0,`lcd-transfer-icon`,4),n&2){let e=MF();Xw(`transferColor`,e.station.transfers==null||e.station.transfers[0]==null?null:e.station.transfers[0].color)}}function ka(n,o){if(n&1){let e=TF();Yi$1(0,`fa-icon`,12),Mn(`click`,function(){Mb(e);let i=MF();return kb(i.toggleEditingBar())}),Us()}if(n&2){let e=MF();Xw(`icon`,e.settingIcon)}}function Na(n,o){n&1&&(Yi$1(0,`span`,9),nL(1,`(暂缓开通)`),Us())}function Ma(n,o){if(n&1&&(Yi$1(0,`div`,14)(1,`span`,15),nL(2),pL(3,`lineName`),Us(),Yi$1(4,`span`,16),nL(5),pL(6,`lineName`),Us()()),n&2){let e=o.$implicit;Xu(`--%NS%transfer-line-color`,e.color),kn(`lcd-station__transfer--disabled`,e.disabled),wg(2),pE(gL(3,6,e.nameCh)),wg(3),pE(gL(6,8,e.nameEn))}}function Fa(n,o){if(n&1&&(Yi$1(0,`div`,10),_F(1,Ma,7,10,`div`,13,Sa),Us()),n&2){let e=MF();wg(),DF(e.station.transfers)}}function Ea(n,o){if(n&1&&Zu(0,`lcd-station-toolbar`,11),n&2){let e=MF();Xw(`line`,e.line)(`station`,e.station)}}var Si=(()=>{class n{get transferrable(){return this.station?.transfers?.some(e=>!e.disabled)??!1}get config(){return this.containerConfigService.config}constructor(e){this.containerConfigService=e,this.settingIcon=e4,this.StationStatus=h,this.showEditingBar=!1}toggleEditingBar(){this.showEditingBar=!this.showEditingBar}clickOutside(){this.showEditingBar=!1}static{this.ɵfac=function(t){return new(t||n)(L(_e))}}static{this.ɵcmp=lt({type:n,selectors:[[`lcd-station`]],inputs:{line:`line`,station:`station`},standalone:!1,decls:13,vars:19,consts:[[1,`lcd-station`,3,`clickOutside`,`attachOutsideOnClick`],[1,`lcd-station__line`],[`speed`,`faster`,3,`animating`,`color`],[1,`lcd-station__point`],[`mainColor`,`var(--line-color)`,3,`transferColor`],[1,`lcd-station__setting-icon`,3,`icon`],[1,`lcd-station__info`],[1,`lcd-station__name__ch`],[1,`lcd-station__name__en`,3,`innerHTML`],[1,`lcd-station__disabled`],[1,`lcd-station__transfers`],[3,`line`,`station`],[1,`lcd-station__setting-icon`,3,`click`,`icon`],[1,`lcd-station__transfer`,3,`lcd-station__transfer--disabled`,`--%NS%transfer-line-color`],[1,`lcd-station__transfer`],[1,`lcd-station__transfer__line__ch`],[1,`lcd-station__transfer__line__en`]],template:function(t,i){t&1&&(Yi$1(0,`div`,0),Mn(`clickOutside`,function(){return i.clickOutside()}),Yi$1(1,`div`,1),Zu(2,`lcd-splitor`,2),Us(),Yi$1(3,`div`,3),pF(4,Ca,1,1,`lcd-transfer-icon`,4)(5,ka,1,1,`fa-icon`,5),Us(),Yi$1(6,`div`,6)(7,`span`,7),nL(8),Us(),Zu(9,`span`,8),pF(10,Na,2,0,`span`,9),pF(11,Fa,3,0,`div`,10),Us(),pF(12,Ea,1,2,`lcd-station-toolbar`,11),Us()),t&2&&(kn(`lcd-station--transferrable`,i.transferrable)(`lcd-station--disabled`,i.station.disabled)(`lcd-station--arriving-soon`,i.station.status===i.StationStatus.ArrivingSoon)(`lcd-station--past`,i.station.status===i.StationStatus.Past||i.station.status===i.StationStatus.NotInService)(`lcd-station--showing-editing-bar`,i.showEditingBar),Xw(`attachOutsideOnClick`,!0),wg(2),Xw(`animating`,i.station.status===`arriving-soon`)(`color`,i.station.status===`arriving-soon`?`red`:`white`),wg(2),gF(i.transferrable?4:i.config.editing?5:-1),wg(4),pE(i.station.nameCh),wg(),Xw(`innerHTML`,i.station.nameEn,tg),wg(),gF(i.station.disabled?10:-1),wg(),gF(i.station.transfers?11:-1),wg(),gF(i.config.editing?12:-1))},dependencies:[Ese,_le,Ft,yi,wi,Ot],styles:[`.lcd-station{position:relative;display:flex;flex-direction:row;align-items:center}.lcd-station--disabled{color:#e9e9e9}.lcd-station--%NS%disabled :not(.lcd-station__line){filter:grayscale(100%)}.lcd-station--past{color:#e9e9e9}.lcd-station--%NS%past:not(.just-priority){filter:grayscale(100%)}.lcd-station__point{position:relative;width:40px;height:40px;border:4px solid var(--%NS%line-color);border-radius:50%;background-color:#fff;text-align:center;font-size:24px;line-height:32px;z-index:30}.lcd-station__setting-icon{display:none}.lcd-station--%NS%transferrable:not(.lcd-station--disabled) .lcd-station__point{animation:1.75s ease-in infinite transferrable-station}.lcd-station--arriving-soon .lcd-station__point{background-color:var(--%NS%line-color)}.lcd-station__line{flex-grow:1;margin-inline:-4px;height:24px;background-color:var(--%NS%line-color);z-index:-1;text-align:center}.lcd-station__line lcd-splitor{display:inline;font-size:24px;line-height:24px;z-index:20}.lcd-station__line lcd-splitor :nth-child(n+4){display:none}.lcd-station__info{position:absolute;top:48px;right:0;display:flex;flex-direction:column;word-break:keep-all;white-space:nowrap;transform:translate(calc(50% - 20px));text-align:center}.lcd-station:not(.lcd-station--past,.lcd-station--disabled) .lcd-station__name__ch,.lcd-station:not(.lcd-station--past,.lcd-station--disabled) .lcd-station__name__en{text-shadow:1px 0 1px rgba(0,0,0,.5)}.lcd-station__transfers{align-self:center}.lcd-station__transfer{margin:4px 0;padding:4px 16px;display:flex;flex-direction:column;word-break:keep-all;white-space:nowrap;border-radius:8px;color:#fff;background-color:var(--%NS%transfer-line-color)}.lcd-station__transfer--disabled,.lcd-station--disabled .lcd-station__transfer{background-color:#e9e9e9}.lcd-station:hover .lcd-station__setting-icon,.lcd-station--showing-editing-bar .lcd-station__setting-icon{display:initial}lcd-station:first-child .lcd-station__line{display:none}lcd-station:nth-child(2n) .lcd-station__info{transform:translate(calc(50% - 20px),calc(-56px - 100%))}lcd-station:nth-child(2n) .lcd-station__info .lcd-station__transfers{order:-1}@keyframes transferrable-station{0%{transform:rotate(0)}to{transform:rotate(360deg)}}
`],encapsulation:2,changeDetection:1})}}return n})();var Oa=(n,o)=>o.id;function Ta(n,o){if(n&1&&Zu(0,`lcd-station`,2),n&2){let e=o.$implicit,t=MF();Xw(`line`,t.line)(`station`,e)}}var Ci=(()=>{class n{get stations(){return this.line?.stations??[]}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵcmp=lt({type:n,selectors:[[`lcd-route`]],hostAttrs:[1,`lcd-route`],hostVars:2,hostBindings:function(t,i){t&2&&Xu(`--%NS%rest-station-count`,i.stations.length-1)},inputs:{line:`line`},standalone:!1,decls:4,vars:0,consts:[[1,`lcd-route__station-container`],[1,`lcd-route__stations`],[3,`line`,`station`]],template:function(t,i){t&1&&(Yi$1(0,`div`,0)(1,`div`,1),_F(2,Ta,1,2,`lcd-station`,2,Oa),Us()()),t&2&&(wg(2),DF(i.stations))},dependencies:[Si],styles:[`.lcd-route__station-container[_ngcontent-%COMP%]{padding-top:128px;padding-bottom:128px}.lcd-route__stations[_ngcontent-%COMP%]{display:grid;grid-template-columns:40px repeat(var(--%NS%rest-station-count),1fr);align-items:start}`],changeDetection:1})}}return n})();function La(n,o){if(n&1&&(Yi$1(0,`div`),nL(1),Us()),n&2){let e=o.$implicit;wg(),pE(e)}}var ki=(()=>{class n{constructor(e){this.runningLineService=e,this.subtitle$=this.runningLineService.playlist$.pipe(X(t=>{let i=[];for(let a=0;a<t.length;a++){let d=t[a];if(a===0){i.push([d.subtitle]);continue}let m=t[a-1];d.lang===m.lang?i.at(-1)?.push(d.subtitle):i.push([d.subtitle])}return i.map(a=>a.join(``))}))}static{this.ɵfac=function(t){return new(t||n)(L(be))}}static{this.ɵcmp=lt({type:n,selectors:[[`lcd-subtitle`]],standalone:!1,decls:3,vars:2,template:function(t,i){t&1&&(_F(0,La,2,1,`div`,null,yF),pL(2,`async`)),t&2&&DF(gL(2,0,i.subtitle$))},dependencies:[I1],styles:[`[_nghost-%COMP%]{font-size:24px;font-weight:500;line-height:1.5}`],changeDetection:1})}}return n})();var Ni=(()=>{class n{get line(){return this._line}set line(e){this._line=e,this.lineSubject.next(e)}get lineColor(){return this.runningLine.color}get config(){return this.containerConfigService.config}constructor(e,t){this.runningLineService=e,this.containerConfigService=t,this.lineSubject=new E,this.lineSubject.pipe(ut(i=>{this.containerConfigService.reset({disabledStations:i.stations.filter(a=>a.disabled).map(a=>a.id)})}),fA(this.containerConfigService.config$)).subscribe(([i,a])=>{this.runningLine=this.runningLineService.init(i,a)})}static{this.ɵfac=function(t){return new(t||n)(L(be),L(_e))}}static{this.ɵcmp=lt({type:n,selectors:[[`lcd-container`]],hostVars:4,hostBindings:function(t,i){t&2&&Xu(`--%NS%foreground-color`,i.line.ui.foregroundColor||`#000`)(`--%NS%line-color`,i.lineColor)},inputs:{line:`line`},standalone:!1,decls:4,vars:2,consts:[[3,`line`],[1,`lcd-wrapper`]],template:function(t,i){t&1&&(Zu(0,`lcd-header`,0),Yi$1(1,`div`,1),Zu(2,`lcd-route`,0)(3,`lcd-subtitle`),Us()),t&2&&(Xw(`line`,i.runningLine),wg(2),Xw(`line`,i.runningLine))},dependencies:[xi,Ci,ki],styles:[`[_nghost-%COMP%]{display:block;min-width:1920px;font-family:PingFang SC,Hei}.lcd-wrapper[_ngcontent-%COMP%]{padding-right:64px;padding-left:64px}`],changeDetection:1})}}return n})();var Pa=[`audio`];var Ba=n=>({$implicit:n});function Va(n,o){n&1&&eE(0)}function Ha(n,o){if(n&1){let e=TF();Yi$1(0,`button`,4),Mn(`click`,function(){let i=Mb(e).$implicit;return kb(i.play())}),nL(1,`Play`),Us(),Yi$1(2,`button`,4),Mn(`click`,function(){let i=Mb(e).$implicit;return kb(i.pause())}),nL(3,`Pause`),Us(),Yi$1(4,`button`,4),Mn(`click`,function(){let i=Mb(e).$implicit;return kb(i.next())}),nL(5,`Next`),Us()}if(n&2){let e=MF();Xw(`disabled`,e.disabled),wg(2),Xw(`disabled`,e.disabled),wg(2),Xw(`disabled`,e.disabled)}}var Mi=(()=>{class n{constructor(){this.disabled=!1,this.ended=new Z,this.autoplay=!1,this.playingIndex=-1}set playlist(e){this._playlist=[...e],this.playingIndex=-1,this.next()}get playing(){return this._playlist?.[this.playingIndex]}get context(){return{play:this.play.bind(this),pause:this.pause.bind(this),next:this.next.bind(this)}}ngAfterViewInit(){this.playing&&this.playingIndex!==0&&this.audio.nativeElement.play()}play(){this.autoplay=!0,this.audio?.nativeElement?.play?.()}pause(){this.autoplay=!1,this.audio?.nativeElement?.pause?.()}next(){let e=this.playingIndex+1;return e===this._playlist?.length?!1:(this.playingIndex=e,setTimeout(()=>this.audio?.nativeElement?.load?.()),!0)}audioLoaded(e){let t=e.target;(this.autoplay||this.playingIndex!==0)&&t.play()}audioEnded(){this.next()||this.ended.emit()}static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵcmp=lt({type:n,selectors:[[`lcd-player`]],viewQuery:function(t,i){if(t&1&&Ki$1(Pa,5),t&2){let a;Zi$1(a=Qi$1())&&(i.audio=a.first)}},inputs:{controls:`controls`,disabled:`disabled`,playlist:`playlist`},outputs:{ended:`ended`},standalone:!1,decls:5,vars:5,consts:[[`audio`,``],[`defaultControls`,``],[3,`canplaythrough`,`ended`,`src`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`],[`mat-stroked-button`,``,3,`click`,`disabled`]],template:function(t,i){if(t&1&&(Yi$1(0,`audio`,2,0),Mn(`canplaythrough`,function(d){return i.audioLoaded(d)})(`ended`,function(){return i.audioEnded()}),Us(),Gi(2,Va,1,0,`ng-container`,3)(3,Ha,6,3,`ng-template`,null,1,vL)),t&2){let a=PF(4);Xw(`src`,i.playing),wg(2),Xw(`ngTemplateOutlet`,i.controls||a)(`ngTemplateOutletContext`,uL(3,Ba,i.context))}},dependencies:[w1,O2],encapsulation:2,changeDetection:1})}}return n})();var ja=()=>[];var qa=()=>[`/dashboard`];var Wa=n=>({$implicit:n});function Ga(n,o){n&1&&eE(0)}function Ua(n,o){if(n&1&&Gi(0,Ga,1,0,`ng-container`,21),n&2){let e=MF();Xw(`ngTemplateOutlet`,e.customOperation)(`ngTemplateOutletContext`,uL(2,Wa,e.config))}}var Fi=(()=>{class n{get config(){return this.containerConfigService.config}constructor(e,t,i){this.runningLineService=e,this.containerConfigService=t,this.changelogService=i,this.collapseIcon=a4,this.collapsed=!1,this.playlist$=this.runningLineService.playlist$.pipe(X(a=>a.map(d=>d?.voiceUrl)),kc(1))}togglePanel(){this.collapsed=!this.collapsed}moveNext(){this.runningLineService.next()}onPlayerEnded(){this.config.nextOnAudioEnded&&setTimeout(()=>this.moveNext(),this.config.nextGap)}_updateConfig(e,t){this.containerConfigService.update({[e]:t})}updateConfig(e,t){this._updateConfig(e,t.target.value)}updateBooleanConfig(e,t){this._updateConfig(e,t.checked)}showChangelog(){this.changelogService.show()}static{this.ɵfac=function(t){return new(t||n)(L(be),L(_e),L(f4))}}static{this.ɵcmp=lt({type:n,selectors:[[`lcd-operation-panel`]],hostAttrs:[1,`lcd-operation-panel`],hostVars:2,hostBindings:function(t,i){t&2&&kn(`lcd-operation-panel--collapsed`,i.collapsed)},inputs:{customOperation:`customOperation`},standalone:!1,decls:52,vars:13,consts:[[1,`lcd-operation-panel__header`],[1,`lcd-operation-panel__footer`],[`href`,`https://space.bilibili.com/4946860`,`target`,`_blank`,`referrerpolicy`,`no-referrer`,2,`text-decoration`,`none`],[`href`,`https://github.com/RVC-Boss/GPT-SoVITS`,`target`,`_blank`,`referrerpolicy`,`no-referrer`],[`href`,`https://angular.io`,`target`,`_blank`,`referrerpolicy`,`no-referrer`],[`href`,`https://fontawesome.com`,`target`,`_blank`,`referrerpolicy`,`no-referrer`],[1,`lcd-operation-panel__toggle`,3,`click`],[3,`icon`],[1,`lcd-operation-panel__content`],[1,`lcd-operation-panel__category`],[1,`lcd-operation-panel__category__title`],[1,`lcd-operation-panel__operation-item`],[`mat-stroked-button`,``,3,`click`,`disabled`],[3,`change`,`checked`],[`subscriptSizing`,`dynamic`],[`matInput`,``,`type`,`number`,`min`,`0`,`step`,`100`,2,`width`,`80px`,3,`change`,`value`],[`type`,`checkbox`,3,`change`,`checked`],[3,`ended`,`playlist`,`disabled`],[1,`lcd-operation-panel__category`,`lcd-operation-panel__category--post`],[`mat-stroked-button`,``,3,`routerLink`],[`mat-stroked-button`,``,3,`click`],[4,`ngTemplateOutlet`,`ngTemplateOutletContext`]],template:function(t,i){t&1&&(Yi$1(0,`div`,0)(1,`div`,1),nL(2,` 作者：【bilibili】`),Yi$1(3,`a`,2),nL(4,`轱辘是神棍`),Us(),nL(5,`\xA0\xA0Powered by `),Yi$1(6,`a`,3),nL(7,`GPT-SoVITS`),Us(),nL(8,`, `),Yi$1(9,`a`,4),nL(10,`Angular`),Us(),nL(11,`, `),Yi$1(12,`a`,5),nL(13,`FontAwesome`),Us(),nL(14,`\xA0\xA0请勿转载 `),Us(),Yi$1(15,`div`,6),Mn(`click`,function(){return i.togglePanel()}),Zu(16,`fa-icon`,7),Us()(),Yi$1(17,`div`,8),pF(18,Ua,1,4,`ng-container`),Yi$1(19,`div`,9)(20,`div`,10),nL(21,`LCD Control`),Us(),Yi$1(22,`span`,11)(23,`button`,12),Mn(`click`,function(){return i.moveNext()}),nL(24,`Next`),Us()(),Zu(25,`br`),Yi$1(26,`span`,11)(27,`mat-slide-toggle`,13),Mn(`change`,function(d){return i.updateBooleanConfig(`nextOnAudioEnded`,d)}),nL(28,`Move Next When Audio Ended`),Us()(),Yi$1(29,`span`,11)(30,`mat-form-field`,14)(31,`mat-label`),nL(32,`Move Gap Time(ms):`),Us(),Yi$1(33,`input`,15),Mn(`change`,function(d){return i.updateConfig(`nextGap`,d)}),Us()()(),Zu(34,`br`),Yi$1(35,`span`,11)(36,`mat-slide-toggle`,16),Mn(`change`,function(d){return i.updateBooleanConfig(`editing`,d)}),nL(37,`Edit Station Mode (⚠Will Lose Current Running Status)`),Us()()(),Yi$1(38,`div`,9)(39,`div`,10),nL(40,`Voice Control`),Us(),Yi$1(41,`div`,11)(42,`lcd-player`,17),pL(43,`async`),Mn(`ended`,function(){return i.onPlayerEnded()}),Us()()(),Yi$1(44,`div`,18)(45,`div`,10),nL(46,`About`),Us(),Yi$1(47,`div`,11)(48,`a`,19),nL(49,`Dashboard`),Us(),Yi$1(50,`button`,20),Mn(`click`,function(){return i.showChangelog()}),nL(51,`Changelog`),Us()()()()),t&2&&(wg(16),Xw(`icon`,i.collapseIcon),wg(2),gF(i.customOperation?18:-1),wg(5),Xw(`disabled`,i.config.editing),wg(4),Xw(`checked`,i.config.nextOnAudioEnded),wg(6),Xw(`value`,i.config.nextGap),wg(3),Xw(`checked`,i.config.editing),wg(6),Xw(`playlist`,gL(43,9,i.playlist$)||cL(11,ja))(`disabled`,i.config.editing),wg(6),Xw(`routerLink`,cL(12,qa)))},dependencies:[w1,Ese,O2,Ge,Ie,ri,Jt,d0,Mi,I1],styles:[`.lcd-operation-panel{position:fixed;right:0;bottom:0;left:0;display:flex;flex-direction:column;padding:0 32px 32px;height:256px;transition:height .25s ease-in-out;box-shadow:0 0 10px #0006}.lcd-operation-panel--collapsed{padding:0;min-height:initial;height:50.4px}.lcd-operation-panel--collapsed .lcd-operation-panel__toggle{transform:rotate(-180deg)}.lcd-operation-panel--collapsed .lcd-operation-panel__footer{padding-top:16.2px;padding-bottom:16.2px}.lcd-operation-panel--collapsed>:not(.lcd-operation-panel__header){display:none}.lcd-operation-panel__content{display:flex;flex-direction:row;column-gap:32px;padding:16px 0}.lcd-operation-panel__category{font-weight:500}.lcd-operation-panel__category__title{margin-bottom:8px}.lcd-operation-panel__category--post{margin-left:auto}.lcd-operation-panel__footer{padding:7px 0;color:#e9e9e9;line-height:18px;text-align:center}.lcd-operation-panel__footer a:active,.lcd-operation-panel__footer a:visited{color:inherit}.lcd-operation-panel__footer a:hover{color:var(--%NS%line-color)}.lcd-operation-panel__toggle{position:absolute;top:0;right:0;padding:16px;cursor:pointer;transition:transform .25s ease-in}.lcd-operation-panel .mdc-button+.mdc-button,.lcd-operation-panel__operation-item+.lcd-operation-panel__operation-item{margin-left:8px}
`],encapsulation:2,changeDetection:1})}}return n})();var sn={};t$(sn,{Line2:()=>Li});var nt={voiceUrl:`common/TrainRunning.wav`,subtitle:`列车运行请站稳扶好，不要看手机，注意脚下安全。`};var At={voiceUrl:`common/HeartSeat.wav`,subtitle:`请把爱心专座留给有需要的乘客。`};var it;(function(n){n.Left=`left`,n.Right=`right`,n.Both=`both`})(it||(it={}));var Lt={[it.Left]:{ch:`左边`,en:`the left`},[it.Right]:{ch:`右边`,en:`the right`},[it.Both]:{ch:`双侧`,en:`both sides`}};function Ei(n,o){return Array.isArray(n)?o===`ch`?`\u53EF\u6362\u4E58${n.map(e=>It(e.nameCh).toLowerCase()).join(`，`)}\uFF0C\u8BF7\u6CE8\u610F\u6362\u4E58\u5217\u8F66\u7684\u9996\u672B\u73ED\u8F66\u65F6\u95F4\u3002`:`You can transfer to ${n.map(e=>It(e.nameEn).toLowerCase()).join(`, `)}. `:``}var Ii={[h.ArrivingSoon]:{ch:(n,{side:o=`left`,terminal:e,transfer:t}={})=>t?Ei(n.transfers,`ch`):`\u4E0B\u4E00\u7AD9${e?`终点站`:``}${n.nameCh}\uFF0C\u5F00${Lt[o].ch}\u95E8\u3002`,en:(n,{side:o=`left`,terminal:e}={})=>`Next station ${e?`is the terminal station `:``}${n.nameEn.replace(`<br>`,` `)}. ${Ei(n.transfers,`en`)}Doors will open on ${Lt[o].en}.`},[h.Arrived]:{ch:(n,{side:o=`left`,terminal:e}={})=>`${e?`终点站`:``}${n.nameCh}\u5230\u4E86\uFF0C\u5F00${Lt[o].ch}\u95E8\u3002`,en:(n,{side:o=`left`,terminal:e}={})=>`We are now at ${e?`the terminal station `:``}${n.nameEn.replace(`<br>`,` `)}. Doors will open on ${Lt[o].en}.`}};function Oi(n,o){return n&&Object.fromEntries(Object.entries(n).map(([e,t])=>[e,Object.fromEntries(Object.entries(t).map(([i,a])=>[i,a.map((d,m)=>o({voice:d,status:e,lang:i,index:m}))]))]))}function Ti(n){return P(g({},n),{stations:n.stations.map(o=>o.voices?P(g({},o),{voices:Oi(o.voices,({voice:e$1,status:t,lang:i})=>{let a;if(e$1)typeof e$1==`string`?a={voiceUrl:e$1}:a=g({},e$1);else return e$1;return a=a,i&&i in e.VoicesPrefix&&(a.voiceUrl=e.VoicesPrefix[i]+a.voiceUrl),a.subtitle||(a.subtitle=Ii[t]?.[i]?.(o,a.subtitleConfig??{})),a})}):o)})}var f=`02/`;var W={voiceUrl:`${f}19-PengJiaZhuang-T.wav`,subtitle:`本次列车终点站彭家庄。`};var q=[{voiceUrl:`${f}Common-0201.wav`,subtitle:`上下车当心缝隙，请注意脚下安全。门灯闪烁时，请勿上下车。`}];var Ai={ui:{get title(){return`Jinan Metro Line 2`}},id:`02`,nameCh:{main:`2`,suffix:`号线`},nameEn:{prefix:`Line `,main:`2`},color:`#FEDD00`,direction:`up`,stations:[{id:`0201`,nameCh:`王府庄`,nameEn:`Wang Fu Zhuang`,transfers:[{id:`01`,nameCh:{main:`1`,suffix:`号线`},nameEn:{prefix:`Line `,main:`1`},color:`#A55FC8`}],voices:{[h.ArrivingSoon]:{ch:[{voiceUrl:`${f}01-WangFuZhuang-T.wav`,subtitle:`本次列车终点站王府庄。`},{voiceUrl:`${f}01-WangFuZhuang-01.wav`,subtitleConfig:{terminal:!0}},{voiceUrl:`${f}01-WangFuZhuang-0101.wav`,subtitleConfig:{transfer:!0}}],en:[,,{voiceUrl:`${f}01-WangFuZhuang-01.wav`,subtitleConfig:{terminal:!0}}]},[h.Arrived]:{ch:[{voiceUrl:`${f}01-WangFuZhuang-02.wav`,subtitleConfig:{terminal:!0}},...q],en:[,{voiceUrl:`${f}01-WangFuZhuang-02.wav`,subtitleConfig:{terminal:!0}}]}}},{id:`0202`,nameCh:`腊山南`,nameEn:`La Shan Nan`,voices:{[h.ArrivingSoon]:{ch:[W,`${f}02-LaShanNan-01.wav`,nt],en:[,`${f}02-LaShanNan-01.wav`]},[h.Arrived]:{ch:[`${f}02-LaShanNan-02.wav`,...q],en:[,`${f}02-LaShanNan-02.wav`]}}},{id:`0203`,nameCh:`腊山`,nameEn:`La Shan`,voices:{[h.ArrivingSoon]:{ch:[W,`${f}03-LaShan-01.wav`],en:[,`${f}03-LaShan-01.wav`]},[h.Arrived]:{ch:[`${f}03-LaShan-02.wav`,...q],en:[,`${f}03-LaShan-02.wav`]}}},{id:`0204`,nameCh:`二环西路`,nameEn:`Er Huan Xi Lu`,voices:{[h.ArrivingSoon]:{ch:[W,`${f}04-ErHuanXiLu-01.wav`,At],en:[,`${f}04-ErHuanXiLu-01.wav`]},[h.Arrived]:{ch:[`${f}04-ErHuanXiLu-02.wav`,...q],en:[,`${f}04-ErHuanXiLu-02.wav`]}}},{id:`0205`,nameCh:`老屯`,nameEn:`Lao Tun`,voices:{[h.ArrivingSoon]:{ch:[W,`${f}05-LaoTun-01.wav`],en:[,`${f}05-LaoTun-01.wav`]},[h.Arrived]:{ch:[`${f}05-LaoTun-02.wav`,...q],en:[,`${f}05-LaoTun-02.wav`]}}},{id:`0206`,nameCh:`八里桥`,nameEn:`Ba Li Qiao`,voices:{[h.ArrivingSoon]:{ch:[W,`${f}06-BaLiQiao-01.wav`],en:[,`${f}06-BaLiQiao-01.wav`]},[h.Arrived]:{ch:[`${f}06-BaLiQiao-02.wav`,...q],en:[,`${f}06-BaLiQiao-02.wav`]}}},{id:`0207`,nameCh:`益康路`,nameEn:`Yi Kang Lu`,voices:{[h.ArrivingSoon]:{ch:[W,`${f}07-YiKangLu-01.wav`,nt],en:[,`${f}07-YiKangLu-01.wav`]},[h.Arrived]:{ch:[`${f}07-YiKangLu-02.wav`,...q],en:[,`${f}07-YiKangLu-02.wav`]}}},{id:`0208`,nameCh:`济南站北`,nameEn:`Jinan Railway<br/>Station North`,voices:{[h.ArrivingSoon]:{ch:[W,`${f}08-JinanRailwayStationNorth-01.wav`],en:[,`${f}08-JinanRailwayStationNorth-01.wav`]},[h.Arrived]:{ch:[`${f}08-JinanRailwayStationNorth-02.wav`,...q],en:[,`${f}08-JinanRailwayStationNorth-02.wav`]}}},{id:`0209`,nameCh:`济泺路`,nameEn:`Ji Luo Lu`,voices:{[h.ArrivingSoon]:{ch:[W,`${f}09-JiLuoLu-01.wav`],en:[,`${f}09-JiLuoLu-01.wav`]},[h.Arrived]:{ch:[`${f}09-JiLuoLu-02.wav`,...q],en:[,`${f}09-JiLuoLu-02.wav`]}}},{id:`0210`,nameCh:`生产路`,nameEn:`Sheng Chan Lu`,voices:{[h.ArrivingSoon]:{ch:[W,`${f}10-ShengChanLu-01.wav`,At],en:[,`${f}10-ShengChanLu-01.wav`]},[h.Arrived]:{ch:[`${f}10-ShengChanLu-02.wav`,...q],en:[,`${f}10-ShengChanLu-02.wav`]}}},{id:`0211`,nameCh:`北园`,nameEn:`Bei Yuan`,voices:{[h.ArrivingSoon]:{ch:[W,`${f}11-BeiYuan-01.wav`],en:[,`${f}11-BeiYuan-01.wav`]},[h.Arrived]:{ch:[`${f}11-BeiYuan-02.wav`,...q],en:[,`${f}11-BeiYuan-02.wav`]}}},{id:`0212`,nameCh:`历山路`,nameEn:`Li Shan Lu`,voices:{[h.ArrivingSoon]:{ch:[W,`${f}12-LiShanLu-01.wav`],en:[,`${f}12-LiShanLu-01.wav`]},[h.Arrived]:{ch:[`${f}12-LiShanLu-02.wav`,...q],en:[,`${f}12-LiShanLu-02.wav`]}}},{id:`0213`,nameCh:`七里堡`,nameEn:`Qi Li Pu`,voices:{[h.ArrivingSoon]:{ch:[W,`${f}13-QiLiPu-01.wav`,nt],en:[,`${f}13-QiLiPu-01.wav`]},[h.Arrived]:{ch:[`${f}13-QiLiPu-02.wav`,...q],en:[,`${f}13-QiLiPu-02.wav`]}}},{id:`0214`,nameCh:`祝甸`,nameEn:`Zhu Dian`,voices:{[h.ArrivingSoon]:{ch:[W,`${f}14-ZhuDian-01.wav`],en:[,`${f}14-ZhuDian-01.wav`]},[h.Arrived]:{ch:[`${f}14-ZhuDian-02.wav`,...q],en:[,`${f}14-ZhuDian-02.wav`]}}},{id:`0215`,nameCh:`八涧堡`,nameEn:`Ba Jian Pu`,voices:{[h.ArrivingSoon]:{ch:[W,`${f}15-BaJianPu-01.wav`,{voiceUrl:`${f}15-BaJianPu-0101.wav`,subtitleConfig:{transfer:!0}}],en:[,,`${f}15-BaJianPu-01.wav`]},[h.Arrived]:{ch:[`${f}15-BaJianPu-02.wav`,...q],en:[,`${f}15-BaJianPu-02.wav`]}},transfers:[{id:`03`,nameCh:{main:`3`,suffix:`号线`},nameEn:{prefix:`Line `,main:`3`},color:`#004B87`}]},{id:`0216`,nameCh:`姜家庄`,nameEn:`Jiang Jia Zhuang`,voices:{[h.ArrivingSoon]:{ch:[W,`${f}16-JiangJiaZhuang-01.wav`,At],en:[,`${f}16-JiangJiaZhuang-01.wav`]},[h.Arrived]:{ch:[`${f}16-JiangJiaZhuang-02.wav`,...q],en:[,`${f}16-JiangJiaZhuang-02.wav`]}}},{id:`0217`,nameCh:`凤凰路`,nameEn:`Feng Huang Lu`,voices:{[h.ArrivingSoon]:{ch:[W,`${f}17-FengHuangLu-01.wav`],en:[,`${f}17-FengHuangLu-01.wav`]},[h.Arrived]:{ch:[`${f}17-FengHuangLu-02.wav`,...q],en:[,`${f}17-FengHuangLu-02.wav`]}}},{id:`0218`,nameCh:`鲍山`,nameEn:`Bao Shan`,voices:{[h.ArrivingSoon]:{ch:[W,`${f}18-BaoShan-01.wav`,nt],en:[,`${f}18-BaoShan-01.wav`]},[h.Arrived]:{ch:[`${f}18-BaoShan-02.wav`,...q],en:[,`${f}18-BaoShan-02.wav`]}}},{id:`0219`,nameCh:`彭家庄`,nameEn:`Peng Jia Zhuang`,voices:{[h.ArrivingSoon]:{ch:[W,{voiceUrl:`${f}19-PengJiaZhuang-01.wav`,subtitleConfig:{terminal:!0}}],en:[,{voiceUrl:`${f}19-PengJiaZhuang-01.wav`,subtitleConfig:{terminal:!0}}]},[h.Arrived]:{ch:[{voiceUrl:`${f}19-PengJiaZhuang-02.wav`,subtitleConfig:{terminal:!0}},...q],en:[,{voiceUrl:`${f}19-PengJiaZhuang-02.wav`,subtitleConfig:{terminal:!0}}]}}}]};var Ya=[`Wangfuzhuang`,`South Lashan`,`Lashan`,`West Erhuan Road`,`Laotun`,`Baliqiao`,`Yikang Road`,`North Jinan<br>Railway Station`,`Jiluo Road`,`Shengchan Road`,`Beiyuan`,`Lishan Road`,`Qilipu`,`Zhudian`,`Bajianpu`,`Jiangjiazhuang`,`Fenghuang Road`,`Baoshan`,`Pengjiazhuang`];var Li=Ti(P(g({},Ai),{stations:Ai.stations.map((n,o)=>P(g({},n),{nameEn:Ya[o]??n.nameEn}))}));var Ka=(n,o)=>o.id;function Xa(n,o){if(n&1&&(Yi$1(0,`mat-option`,6),nL(1),Us()),n&2){let e=o.$implicit;Xw(`value`,e),wg(),pE(e.ui.title)}}function Ja(n,o){if(n&1){let e=TF();Yi$1(0,`div`,3)(1,`span`,4)(2,`mat-form-field`)(3,`mat-label`),nL(4,`Line`),Us(),Yi$1(5,`mat-select`,5),Mn(`valueChange`,function(i){Mb(e);let a=MF();return kb(a.onLineChange(i))}),_F(6,Xa,2,2,`mat-option`,6,Ka),Us()()()()}if(n&2){let e=o.$implicit,t=MF();wg(5),Xw(`value`,t.line)(`disabled`,e.editing),wg(),DF(t.lines)}}var eo=[{path:``,component:(()=>{class n{constructor(e){this.title=e,this.lines=Object.values(sn),this.onLineChange(this.lines[0])}onLineChange(e){this.title.setTitle(e.ui.title||`Metro LCD`),this.line=e}static{this.ɵfac=function(t){return new(t||n)(L(HT))}}static{this.ɵcmp=lt({type:n,selectors:[[`lcd-outlet`]],standalone:!1,features:[pt([be,_e])],decls:4,vars:2,consts:[[`customOperation`,``],[3,`line`],[3,`customOperation`],[1,`lcd-operation-panel__category`],[1,`lcd-operation-panel__operation-item`],[3,`valueChange`,`value`,`disabled`],[3,`value`]],template:function(t,i){if(t&1&&(Zu(0,`lcd-container`,1)(1,`lcd-operation-panel`,2),Gi(2,Ja,8,2,`ng-template`,null,0,vL)),t&2){let a=PF(3);Xw(`line`,i.line),wg(),Xw(`customOperation`,a)}},dependencies:[Ge,Ie,ui,Qe,Ni,Fi],encapsulation:2,changeDetection:1})}}return n})()}];var Ri=(()=>{class n{static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵmod=ee({type:n})}static{this.ɵinj=J({imports:[q2.forChild(eo),q2]})}}return n})();var _s=(()=>{class n{static{this.ɵfac=function(t){return new(t||n)}}static{this.ɵmod=ee({type:n})}static{this.ɵinj=J({imports:[Ale,hi,Ri]})}}return n})();export{_s as LcdModule};