---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 86203c341ebd758b27d2f1b976f7cfc767bfb01993e7f711c389af1174492716
title: JavaScript Remoting Limits and Considerations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/javascript/pages-js-remoting-limits.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-js-remoting-limits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de93bfc39d6ed0ce2509d56a8931cdbbc1ef189295d0c7f121e09d4cfe48456d
products:
  - Salesforce Platform
---

# JavaScript Remoting Limits and Considerations

Although JavaScript remoting isn’t subject to some resource limits, it has other limits.

JavaScript remoting doesn’t avoid Salesforce service limits. JavaScript remoting calls aren’t subject to API limits, but Visualforce pages that use JavaScript remoting are subject to all standard Visualforce limits.

By default, the remote call response must return within 30 seconds, and after that the call times out. If your request takes longer to complete, configure a longer timeout, up to 120 seconds.

The request, including headers, has a maximum size of 4 MB.

The remote call response maximum size is 15 MB. If your JavaScript remoting code exceeds this limit, you have several options.

-   Reduce the size of the response for each request. Return only the data that’s required.
-   Break up large data retrieval into requests that return smaller chunks.
-   To reduce batch size, make more frequent batched requests.
-   Use nonbatched requests. Set `{ buffer: false }` in your remoting request configuration block.

Salesforce logs error messages from some JavaScript remoting calls. You can prevent personal information from being logged by not including customer data in error messages. Instead, catch exceptions and log the full message. Then return a user-friendly message to your Visualforce page.

When a JavaScript remoting request is made, an access timeout value is created using the org-wide timeout value in the Session Settings Setup page. The timeout isn’t refreshed on subsequent requests. If the timeout is undesirable, you can employ User Profile access or Permission Set access.

JavaScript remoting doesn’t work when the referrer-policy HTTP header is set to `no-referrer`. For information about setting HTTP Referrer Policy values, see [Protect Sensitive Information in Your URLs](https://help.salesforce.com/s/articleView?id=xcloud.security_settings_referrer_policy.htm&type=5).

