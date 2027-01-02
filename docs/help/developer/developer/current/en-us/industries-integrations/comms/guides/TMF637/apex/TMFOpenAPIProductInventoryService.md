---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1bb09affa33624699efd164c11c0a349b26f3c1d907ba5e549657fcdde40515c
title: TMFOpenAPIProductInventoryService
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF637/apex/TMFOpenAPIProductInventoryService.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/TMFOpenAPIProductInventoryService.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a3af1a29b5cfec2481444cf53d66e9e87460e78a3c10bb891bb6dc0b102129f
products:
  - Communications
---
# TMFOpenAPIProductInventoryService

This service class is used for the GET method of the TMF637 API.

## Namespace

```
vlocity_cmt
```

The namespace in which the Vlocity managed package is installed on your Salesforce org.

## Methods

Following method is available for TMFOpenAPIProductInventoryService:

### GET method

You can replace the remote action element of the VIP `TMFTMForumProduct` with your own implementation to override the OOB implementation.  
**Signature of the OOB Remote Method**

```
vlocity_cmt.TMFOpenAPIProductInventoryService.getAssets(Map<String, Object> inputs, Map<String, Object> output, Map<String, Object> options, String queryType)
```
