---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 22e28504b42b7b2770f2c28cc243f1fa820f96bc69e7ac21e82c6d9fcac1bb82
title: AJAX Proxy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/ajax/guides/ajax/sforce-api-ajax-proxy.md
canonical_url: https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-proxy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 77b86629fbfd009ecb0aa6adbc92c5172a43dfcf57d031f598d5f949feccefb6
products:
  - Salesforce Platform
---

# AJAX Proxy

Some browsers don't allow JavaScript code to connect to external servers directly. Therefore, you may need to send requests through the AJAX proxy.

**note:** To use the AJAX proxy, you must register all external services in the Salesforce user interface. From Setup, enter `Remote Site Settings` in the `Quick Find` box, then select **Remote Site Settings**.

For security reasons, Salesforce restricts the outbound ports you may specify to one of the following:

-   80: This port only accepts HTTP connections.
-   443: This port only accepts HTTPS connections.
-   1024–66535 (inclusive): These ports accept HTTP or HTTPS connections.

The AJAX proxy is part of the AJAX Toolkit. Access it using `remoteFunction` defined in `connection.js`. You can specify any HTTP method in `remoteFunction`, for example HTTP GET or POST, and it will be forwarded to the external service.

The following examples illustrate typical approaches for GET and POST:

GET Example:

```javascript
           sforce.connection.remoteFunction({
                   url : "http://www.myExternalServer.com",
                   onSuccess : function(response) {
                          alert("result" + response);
                      }
               });

```

POST Example:

```javascript
            var envelope = ""; //request envelope, empty for this example
            sforce.connection.remoteFunction({
                   url : "http://services.xmethods.net:80/soap",
                   requestHeaders: {"Content-Type":"text/xml",
                          "SOAPAction": "\"\""
                      },
                   requestData: envelope,
                   method: "POST",
                   onSuccess : function(response) {
                          sforce.debug.log(response);
                      },
                   onFailure : function(response) {
                          alert("Failed" + response)
                      }
               });

```

-   **[remote Function Syntax and Parameters](https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-remotefunction-syntax.md)**  


    AJAX proxy uses `remoteFunction` to proxy calls.

-   **[Download the Salesforce Client Certificate](https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-client-cert-for-om.md)**  


    Your application (endpoint) server’s SSL/TLS can be configured to require client certificates (two-way SSL/TLS) to validate the identity of the Salesforce server when it takes the role of client to your server. If so, you can download the Salesforce client certificate from the Salesforce API page.


