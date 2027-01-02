---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac0ade34215c3945d2c96c0530330e0351bbf2936080ed75819006322b4ec19b
title: Insufficient Escaping in Lightning Components
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/secure-code-violation-escaping-in-components.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/secure-code-violation-escaping-in-components.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f34de5199567d6bff4d8e330ef9d0701939f2c3cab156177dce0e51db444ee51
products:
  - AppExchange
---

# Insufficient Escaping in Lightning Components

Each component in a bundle is responsible for sanitizing the input provided to it by parent components, apps, or in URL parameters.

The security boundary of an individual component is the component bundle. Each component in a bundle is responsible for sanitizing the input provided to it by parent components, apps, or in URL parameters. Public or global component attributes are assumed to contain attacker-controlled inputs unless sanitized by the component in an `onInit` handler.

Failure to sanitize inputs can lead to cross-site scripting (XSS) or URL redirection attacks.

## Aura Example

In this Aura code, a component reads data from a global attribute and then renders it to the document object model (DOM) without sufficient escaping. One parameter has the tag `unescapedHTML`, which is open to exploitation. A hacker or malware can inject HTML or JavaScript into the view and trigger a cross-site scripting (XSS) attack.

```xml
<aura:component controller="name_NewsController" access="global" extends="c:name_Name" implements="force:appHostable,flexipage:availableForAllPageTypes,forceCommunity:availableForAllPageTypes">
   <aura:handler name="baseReady" event="c:name_Name" action="{!c.doInit}"/>
   ...
   <aura:attribute name="newsDetails" type="String" default="" access="global"/>
   ...
   <div class="slds-col_padded slds-size_1-of-1 textDetail">
      <div class="slds-text-longform">
         <aura:unescapedHtml aura:Id="newsDetail" value="{!v.newsDetails}"/>
       </div>
   </div>
   ...
</aura:component>
```

This Aura component code is secure because it doesn’t use the `unescapedHTML`.

```xml
<aura:component controller="name_NewsController" access="global" extends="c:name_Name" implements="force:appHostable,flexipage:availableForAllPageTypes,forceCommunity:availableForAllPageTypes">
   <aura:handler name="baseReady" event="c:name_Name" action="{!c.doInit}"/>
   ...
   <aura:attribute name="newsDetails" type="String" default="" access="global"/>
   ...
   <div class="slds-col_padded slds-size_1-of-1 textDetail">
      <div class="slds-text-longform">
         <aura:Id="newsDetail" value="{!v.newsDetails}"/>
       </div>
   </div>
   ...
</aura:component>
```

For more info, refer to [Lightning Security](https://developer.salesforce.com/page/Lightning_Security) in the Secure Coding Guide.

