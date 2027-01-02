---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fe9896e3a3ae765e01ca826f5ed11a24e897ea3d5eaf05e0d42ac8fbcb226d9d
title: TMFOpenApiPostProdOfferingInterface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF620/apex/TMFOpenApiPostProdOfferingInterface.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/TMFOpenApiPostProdOfferingInterface.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1888f49f255586b4e9a4237ce89beb24d9c03912b245891d2b90a2a9810b637e
products:
  - Communications
---
# TMFOpenApiPostProdOfferingInterface

his is the OOB interface class available for the customization.

## Namespace

```
vlocity_cmt
```

The namespace in which the Vlocity managed package is installed on your Salesforce org.

## Method

```
vlocity_cmt.TMFOpenAPIProductService.postProductOffering( Map<String, Object>input, Map<String,Object> output)
```

The signature of the OOB remote method.

## Signature of the Interface

global interface TMFOpenAPIPostProdOfferingInterface {
Object postProductOffering( Map<String, Object>input, Map<String,Object> output);
}
