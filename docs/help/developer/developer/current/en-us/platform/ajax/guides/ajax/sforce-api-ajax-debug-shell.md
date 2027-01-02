---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ef8207d924f109944c649a6eb05d03ee5620765db65c0c3ec6d0ecbb1b9df15
title: Debugging with the AJAX Toolkit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/ajax/guides/ajax/sforce-api-ajax-debug-shell.md
canonical_url: https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-debug-shell.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df2a76f483dc790622ac113e408d534360cb189f265df1f0909a7fdfb8e4a946
products:
  - Salesforce Platform
---

# Debugging with the AJAX Toolkit

The AJAX Toolkit provides a debugging window that pops up when certain errors are encountered.

You can invoke logging explicitly using the `log` method. For example, if you wanted to display the debugging window with the value of a variable at a certain point in your client application, you could add this line at the appropriate place:

```javascript
sforce.debug.log(myVar);
```

You can open the debugging window at any point by using this command:

```javascript
sforce.debug.open();
```

