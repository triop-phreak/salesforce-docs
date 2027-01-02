---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2cf328f96cfbe9798c92e9df9d22636f8fc06a17a162baee59b772d7d821107
title: TMFOpenApiPostProductSpecInterface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/comms/guides/TMF620/apex/TMFOpenApiPostProductSpecInterface.md
canonical_url: https://developer.salesforce.com/docs/industries/communications/guide/TMFOpenApiPostProductSpecInterface.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d71b38d8ebd91f9abb85cacd9c5ec51a46f5dfd8c56dfe41712de0eb0e847b16
products:
  - Communications
---
# TMFOpenApiPostProductSpecInterface

This is the OOB interface class available for the customization.

## Namespace

```
vlocity_cmt
```

The namespace in which the Vlocity managed package is installed on your Salesforce org.

## Method

```
vlocity_cmt.TMFOpenAPIProductService.postProductSpecification( Map<String, Object>input, Map<String,Object> output)
```

The signature of the OOB remote method.

## Signature of the Interface

```
global interface TMFOpenApiPostProductSpecInterface {
Object postProductSpecification( Map<String, Object>input, Map<String,Object> output);
}
```
