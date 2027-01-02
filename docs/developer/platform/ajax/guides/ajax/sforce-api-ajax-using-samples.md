---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af550d53c1723a9d1f1a98dc01b132202207cd61e0b9ae7a8a7e7d1834e1c2ab
title: Example Calls Using the Ajax Toolkit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/ajax/guides/ajax/sforce-api-ajax-using-samples.md
canonical_url: https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-using-samples.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9375224191d649f830a3e589918c6a50088c2a654e36dc901a40dcce8398320e
products:
  - Salesforce Platform
---

# Example Calls Using the Ajax Toolkit

The next two sections contain examples of synchrononous and asynchronous calls.

The AJAX Toolkit provides a debugging window that pops up when certain errors are encountered.

You can invoke logging explicitly using the `log()` method. For example, if you wanted to display the debugging window with the value of a variable at a certain point in your client application, you could add this line at the appropriate place:

```javascript
sforce.debug.log(myVar);
```

The AJAX Toolkit samples in the following sections use `log()`. To use the samples in the following sections, add this simple version of the `log` code before the first use of `log`:

```javascript
function log(message) {
  alert(message);
}

```

You can make `log()` as sophisticated as you wish.

-   **[Examples of Synchronous Calls](https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-more-samples.md)**  

-   **[Examples of Asynchronous Calls](https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-more-samples-asynch.md)**  


