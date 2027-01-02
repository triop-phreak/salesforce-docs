---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 932efe590b8a8194b265c3b02580df084a960f9e9a5cc3e45987de200b5f3360
title: Understanding the Salesforce Mobile App Container
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/mobile/pages-mobile-salesforce1-container.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-mobile-salesforce1-container.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41b05e0870cd772f31b1699954c3a6a374980a4658567831a0f43c20310bfb97
products:
  - Salesforce Platform
---

# Understanding the Salesforce Mobile App Container

In Salesforce Classic, Visualforce “owns” the page, the request, and the environment. Visualforce is the application container. But in the Salesforce mobile app and Lightning Experience, Visualforce runs inside an iframe that’s inside the larger /lightning container.

**note:** Are the Salesforce mobile app and Lightning Experience containers the same? Yes and no. Both the Salesforce mobile app and Lightning Experience containers are offshoots of the /lightning container and code written for one container works in the other. But the behind-the-scenes workings of the containers are a bit different. the Salesforce mobile app runs on a mobile device in a mobile browser, while the Lightning Experience app runs on a desktop machine in a standard desktop browser. We optimize the version of /lightning that’s sent to each context, and the browser environment in which it runs is also different enough to notice. In short, treat them as different containers with mostly similar capabilities.

## The Outer Container and Inner iframe

The outer Salesforce app container is a single-page application accessed at the /lightning URL. The /lightning page loads, its code starts up, and that application code takes over the environment.

The Visualforce page runs inside an HTML iframe, which essentially creates a separate browser window from the main /lightning browsing content.

Salesforce app is the parent context, and the Visualforce page is the child context. That means that the Visualforce page works under the constraints of the /lightning outer container, while still being isolated to the context of the iframe.

## Visualforce for Salesforce App Code Considerations

When possible, create Visualforce pages that behave correctly no matter the user interface context. Usually, your Visualforce code written for Salesforce Classic “just works” in the Salesforce mobile app. However, for certain situations, there are a few changes to make in your Visualforce pages for mobile because of the container.

## Security Considerations

Possible security elements affected include:

-   Session maintenance and renewal
-   Authentication
-   Cross-domain requests
-   Embedding restrictions

In particular, take note of session maintenance, or managing the tokens your browser uses in place of entering a username and password for every request. You often need to access the current session using the global variable `$Api.Session_ID`. `$Api.Session_ID` returns different values depending on the domain of the request, and the Salesforce mobile app and Visualforce pages are served from different domains. Because the session ID inside the Visualforce iframe is different than the session ID outside, in the Salesforce mobile app container, this may change how you manage session IDs.

## Scope Considerations

The following scope elements may require adjustments:

-   DOM access and modification
-   JavaScript scope, visibility, and access
-   JavaScript global variables such as `window.location`

Simply put, the JavaScript code in your Visualforce page can affect only elements in the iframe’s browser context, not the parent context.

## Features to Avoid in the Salesforce Mobile App Container

The Salesforce mobile app container prevents a select number of Visualforce components from functioning as expected in the Salesforce mobile app.

-   Avoid using `<apex:iframe>` on a Visualforce page within the Salesforce mobile app container. Only use this tag if you really understand iframes and how they affect the DOM and JavaScript.
-   Avoid using elements like `contentWindow` or `window.parent` to access the parent browser context, because Visualforce and the Salesforce mobile app are served from different domains.
-   Avoid setting `window.location` directly, because the Visualforce iframe doesn’t have direct access to the `window.location`.
-   Avoid using hard-coded URLs to Salesforce resources built with a static pattern like link = '/' + accountId + '/e'. Instead, in Visualforce markup, use `{!URLFOR($Action.Contact.Edit, recordId)}` and in JavaScript, use `navigateToSObject(recordId)`.

