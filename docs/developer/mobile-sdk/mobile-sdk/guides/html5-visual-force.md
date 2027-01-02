---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 428dd4b92af64a2349eeb1db9ea8ec00d049b3f17153c7bbfec45db33e524cb6
title: Delivering HTML5 Content With Visualforce
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/html5-visual-force.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/html5-visual-force.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ba75feb3094ee2059ef77f29885d686e995d49d720ea94e50c17a7beed87ae4
products:
  - Mobile App
---
# Delivering HTML5 Content With Visualforce

Traditionally, you use Visualforce to create custom websites for the desktop environment. When combined with HTML5, however, Visualforce becomes a viable delivery mechanism for mobile Web apps. These apps can leverage third-party UI widget libraries such as Sencha, or templating frameworks such as AngularJS and Backbone.js, that bind to data inside Salesforce.

To set up an HTML5 Apex page, change the `docType` attribute to “html-5.0”, and use other settings similar to these:

```visualforce
<apex:page docType="html-5.0" sidebar="false" showHeader="false" standardStylesheets="false" cache="true" >

</apex:page>
```

This code sets up an Apex page that can contain HTML5 content, but, of course, it produces an empty page. With the use of static resources and third-party libraries, you can add HTML and JavaScript code to build a fully interactive mobile app.
