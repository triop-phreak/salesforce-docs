---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25dbd7923eddac1d3aa124a47b5eb36c677d23bdbdc8b9cb53a78cec473ee2e8
title: Asynchronous Processing
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/soap_tech_articles_asynch.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/soap_tech_articles_asynch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f57a94037236da43b8badaeee1381f3bc90be0a855f1549ea48e626a3d1050cc
products:
  - Marketing Cloud Engagement
---
# Asynchronous Processing

Asynchronous processing works by queueing SOAP API calls in an async server before they’re processed. Asynchronous processing improves the responsiveness and processing speed of SOAP API calls. API calls aren’t dropped, even if the system is temporarily unavailable. Queued calls can be processed in the order they’re received, scheduled for processing at a specific time, or processed according to their priority.

## Get Started

- [Endpoints, Methods, and Objects for Asynchronous Processing](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/asynchronous_processing_support.md) — Make sure that the endpoints, methods, and objects you use support asynchronous processing.
- [Understand the Options Base Object](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/asynchronous_processing_options_object.md) — To make existing calls asynchronous, include the `Options` base object parameters and specify that you want to use asynchronous processing.
- [Callback Handling for Asynchronous Calls](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/asynchronous_processing_callback.md) — We recommend that you use an HTTP POST callback to return the results of asynchronous API requests.
- [Asynchronous Processing Syntax Guide](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/asynchronous_processing_syntax_guide.md) — View code examples for common asynchronous processing scenarios.

## Limitations of Synchronous Processing

With synchronous call processing, the system processes API calls as soon as they’re received. If the system is temporarily unavailable, synchronous API calls can’t be received and aren’t processed. If calls aren’t processed, it’s difficult to identify when a call is dropped. For example, you can send some calls again with no significant impact to the system or your customers. For processing-heavy actions, such as an email send, duplicating the call isn’t recommended.
