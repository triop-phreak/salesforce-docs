---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b55d8f7a95902a1ed0479f7df37ee36379d4eadd4c3dc9b7516977458df35157
title: Debugging Streaming API Applications
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/using/debuggingstreamingapiapplications.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/debuggingstreamingapiapplications.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c72de9dbb0f8ff67a830be763e12b490cea0f1d9e480b4499b2939c5c0b2648
products:
  - Salesforce Platform
---

# Debugging Streaming API Applications

You must be able to see all of the requests and responses to debug Streaming API applications. Because Streaming API applications are stateful, you need to use a proxy tool to debug your application. Use a tool that can report the contents of all requests and results, such as [Burp Proxy](http://portswigger.net/burp/proxy.html), [Fiddler](http://www.fiddler2.com/fiddler2/), or [Firebug](http://getfirebug.com/).

The most common errors include:

-   Browser and JavaScript issues
-   Sending requests out of sequence
-   Malformed requests that don't follow the Bayeux protocol
-   Authorization issues
-   Network or firewall issues with long-lived connections

Using these tools, you can look at the requests, headers, body of the post, as well as the results. If you must contact us for help, be sure to copy and save these elements to assist in troubleshooting.

