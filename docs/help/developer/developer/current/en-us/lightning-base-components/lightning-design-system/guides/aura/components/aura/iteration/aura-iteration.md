---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 47880b740adadf2040f652dc7e701533875df76e64ac96240b8916d407016358
title: Iteration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/aura/iteration/aura-iteration.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-iteration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c56bbcc7a16a5b342e75c686394757ea98f5d5185509ed334f0c242b6be19483
products:
  - Salesforce Platform
---
# Iteration

** `aura:iteration`**

Render a view of a collection of item. Supports iterations containing components that can be created exclusively on the client-side.

**For Use In**

Lightning Experience, Experience Builder Sites, Salesforce Mobile App, Lightning Out (Beta), Standalone Lightning App


**Develop**


`aura:iteration` iterates over a collection of items and renders the body of the tag for each item. Data changes in the collection are rerendered automatically on the page. It also supports iterations containing components that are created exclusively on the client-side or components that have server-side dependencies.

```xml
<aura:component>
	 <aura:iteration items="1,2,3,4,5" var="item">
        <meter value="{!item / 5}"/><br/>
    </aura:iteration>
</aura:component>
```



**Specifications**

Markdown content for specifications

