---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 807f79235d7b256dc972e023a6e838f6850679a63151ce8152c8fa76105d4581
title: industriesserviceprocess Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/service-process-studio/apex/apex-namespace-industriesserviceprocess.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-namespace-industriesserviceprocess.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a463e1e096610134080df01c1624aa7478a31591e99b6359ae2cc78a4df5b39
products:
  - Industry Solutions
---

# industriesserviceprocess Namespace

The `industriesserviceprocess` namespace provides an interface for a preprocessor class that transforms and validates data for custom attributes in the Service Catalog Connect REST API.

| Required Editions                                                                                                                                      |
| ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Available in: Lightning Experience                                                                                                                     |
| Available when admin settings for Service Process Studio are enabled. The Salesforce org must have the CRM Plus license and the product’s CRM license. |

The following are the interface and its supporting class in the `industriesserviceprocess` namespace.

- **[ServiceProcessRequestPreProcessor Interface](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-interface-industriesserviceprocess-serviceprocessrequestpreprocessor.md#serviceprocessrequestpreprocessor-interface)**

  Implement the ServiceProcessRequestPreProcessor interface to create a preprocessor class that transforms and validates data for custom attributes in the Service Catalog Connect REST API. Using a preprocessor is optional.

- **[ServiceProcessPreProcessorResponse Class](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-class-industriesserviceprocess-serviceprocesspreprocessorresponse.md#serviceprocesspreprocessorresponse-class)**

  The ServiceProcessPreProcessorResponse class defines the response type of the processServiceProcessRequest method in the ServiceProcessRequestPreProcessor interface.
