---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 917bd03f7e606ad84cdaa010dca29b55a4960c73aab2160dffaed8c20e7fbc1b
title: Creating DataRaptor Bundles for Asynchronous Integration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_creating_dataraptor_bundles_for_asynchronous_integration_236521.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_creating_dataraptor_bundles_for_asynchronous_integration_236521.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c17f7194fad407fd71f4e6602670f33fd2b2b44e9f469fb10f131ba40fcbb72
description: The asynchronous integration leverages DataRaptor-based integration to create a JSON payload for a downstream system.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Creating DataRaptor Bundles for Asynchronous Integration

The asynchronous integration leverages DataRaptor-based integration to create a JSON payload for a downstream system.

For information on the JSON files used for the integration, refer to [Creating and Importing DataRaptor BundlesCreating and Importing DataRaptor Bundles](https://help.salesforce.com/s/articleView?id=ind.comms_t_creating_and_importing_dataraptor_bundles_236731.htm&release=264.0.0&type=5 "There are five DataRaptor bundles that you can specify for a Callout orchestration item. These bundles parse attributes to form corresponding JSON formats to request and receive data in a modular fashion.").

In addition to the JSON payload and content that you define, the XOMAsyncSystemInterface interface implementation automatically adds the mandatory `callbackUrl` parameter to the JSON.

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

example

JSON Request Example

```
{
"ROOT" : {
"Operation" : "Reserve",
...
},
"callbackUri" : "/services/apexrest/telecom/asyncCallback/a256A000000hKjGQAU"
}
```

The downstream system uses this parameter to communicate the response back to Order Management.

The callbackUrl includes the following properties:

- `orgNamespace`: Name of your Vlocity organization
- `orchItemId`: ID of the orchestration item

For example: /services/apexrest/{orgNamespace}/asyncCallback/{orchItemId}