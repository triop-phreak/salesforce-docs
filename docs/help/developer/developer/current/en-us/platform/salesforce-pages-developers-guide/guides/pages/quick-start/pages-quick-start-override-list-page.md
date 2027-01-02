---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a2b2598ec22e5d672e0eab717aff218e9b0a9bc273743041fcacd268591b39f
title: Redirecting to a Standard Object List Page
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/quick-start/pages-quick-start-override-list-page.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-quick-start-override-list-page.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 560e92959b9263345412e62f70ce7407d7419e2e1943469c3193dca4980337b0
products:
  - Salesforce Platform
---

# Redirecting to a Standard Object List Page

For buttons or links that navigate a user to a standard tab, you can redirect the content to present a list of standard objects.

Create a Visualforce page with the following markup:

```visualforce
<apex:page action="{!URLFOR($Action.Account.List, $ObjectType.Account)}"/>
```

The user will see a page that resembles the following:

![An Account detail page](https://developer.salesforce.com/media/salesforce-pages-developers-guide/vf_account_list.png "Overriding the Account Detail Page")

The Visualforce page can also refer to other standard objects, such as contacts, by changing the reference to the standard object. For example:

```visualforce
<apex:page action="{!URLFOR($Action.Contact.List, $ObjectType.Contact)}"/>
```

