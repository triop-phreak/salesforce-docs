---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4311fb050bba92c0ff81eda9f6bd85c28cdc4ad73fd6992a1298418e48a41103
title: TMFOpenAPIQuoteService
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF648/apex/TMFOpenAPIQuoteService.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/TMFOpenAPIQuoteService.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab669d1d3a73441a53de6b27ce85d538452dcfe11aae0f1ac81f744d12b5dd99
products:
  - Communications
---
# TMFOpenAPIQuoteService

This service class is used for the GET and POST methods of the TMF648 API.

## Namespace

```
vlocity_cmt
```

The namespace in which the Vlocity managed package is installed on your Salesforce org.

## Methods

The out-of-box methods used for TMFOpenAPIQuoteService are:

### GET method

You can replace the remote action element of the VIP TMFTMForumQuote with your own implementation to override the out-of-box implementation.

**Signature of the OOB Remote Method**

```
Vlocity_cmt.TMFOpenAPIQuoteService.getQuote(Map<String, Object> inputs, Map<String, Object> output, Map<String, Object> options, String queryType)
```

### POST method

You can replace the remote action element of the VIP TMFTMForumCreateQuote with your own implementation to override the out-of-box implementation.

**Signature of the OOB Remote Method**

```
Vlocity_cmt.TMFOpenAPIQuoteService.postQuote(Map<String, Object> inputs, Map<String, Object> output, Map<String, Object> options, String queryType)
```
