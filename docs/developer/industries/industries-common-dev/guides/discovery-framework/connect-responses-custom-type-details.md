---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 250cb5cccad6cc2958c76f997bda787b1ff844c287af8f7b16a3f1243486c6ca
title: Custom Type Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/discovery-framework/connect-responses-custom-type-details.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-custom-type-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6510cc7b81fc9c69281cf1f4e824b4df46f42efde60a39399094da51fcac82d
products:
  - Industry Solutions
---

# Custom Type Details

Output representation of the custom type details of the Omniscript elements.

## JSON Example



```nolang
          "customTypeDetails" : {
            "discoveryFramework": {
                "questionText": "Can you provide more details about the transaction"
            }
          }
```

## Properties

| Property Name         | Type                                                                                           | Description                                                             | Filter Group and Version | Available Version |
| --------------------- | ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- | ------------------------ | ----------------- |
| `discovery​Framework` | [OS Element Discovery Framework](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-os-element-discovery-framework-output.md)[] | Custom type details for the Omniscript element for Discovery framework. | Small, 60.0              | 60.0              |
