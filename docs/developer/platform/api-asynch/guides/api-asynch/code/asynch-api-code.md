---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4008b6b20c6cef432547a481eedc5e62aed0acafca43d1f7539ae1c73fdfaca9
title: Sample Client Application Using Java
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/code/asynch-api-code.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-code.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dcc345ba18c356176888f5a997eba6cdad0970b9c154cfc1a56c2d3642745515
products:
  - Salesforce Platform
---

# Sample Client Application Using Java

Use this code sample to create a test client application that inserts a number of account records using the REST-based Bulk API.

In addition to the step-by-step instructions that follow, the end of this section provides the complete code to make copying and pasting easier for you.

**note:** Before you begin building an integration or other client application:

-   Install your development platform according to its product documentation.
-   Read through all the steps before creating the test client application. You may also wish to review the rest of this document to familiarize yourself with terms and concepts.

1.  [Set Up Your Client Application](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-code-set-up-client.md)  


    The Bulk API uses HTTP GET and HTTP POST methods to send and receive XML or JSON content, so it’s simple to build clients in the language of your choice. This task uses a Java sample and the Salesforce Web Service Connector (WSC) toolkit provided by Salesforce to simplify development. WSC is a high-performing web service client stack implemented using a streaming parser. The toolkit has built-in support for the basic operations and objects used in the Bulk API.

2.  [Walk Through the Sample Code](https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-code-walkthrough.md)  


    After you set up your client, you can build client applications that use the Bulk API. Use the sample to create a client application. Each section steps through part of the code. The complete sample is included at the end.


