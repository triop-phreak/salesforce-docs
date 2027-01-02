---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce54417f43629229470050660c9d915f11b9fd13bc54e35254435dd79ff501a6
title: Synchronous and Asynchronous Calls with the AJAX Toolkit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/ajax/guides/ajax/sforce-api-ajax-synch-asynch.md
canonical_url: https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-synch-asynch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 71acec5ec8df6987912c0b0465d3803c07f997c75304aa6bb4746e31abc3b825
products:
  - Salesforce Platform
---

# Synchronous and Asynchronous Calls with the AJAX Toolkit

The AJAX Toolkit supports both synchronous and asynchronous calls.

Asynchronous calls allow the client side process to continue while waiting for a call back from the server. To issue an asynchronous call, you must include an additional parameter with the API call, referred to as a callback function. Once the result is ready, the server invokes the callback method with the result.

-   **[API Call Syntax in the AJAX Toolkit](https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-call-syntax.md)**  


    SOAP API calls use slightly different syntax in AJAX Toolkit, depending on whether the call is synchronous or asynchronous.


