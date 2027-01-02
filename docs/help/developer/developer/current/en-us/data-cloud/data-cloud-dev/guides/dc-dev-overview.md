---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 01bd3261ae34313f2d5250c62a00406215600eb5327aab5242e303bacd7035b9
title: Data 360 Development Cycle
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dev/guides/dc-dev-overview.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dev/guide/dc-dev-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 681fde5e216f5c2d665202cfc1be7953e711007b08fb5acd621bb31270b3fb12
products:
  - Data 360
---
# Data 360 Development Cycle

Use APIs and SDKs to integrate data, query data, and manipulate calculated insights and profiles.

For reference information about APIs, SDKs, and data model objects (DMOs), see [Data 360 Reference Guide](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360a_api_intro_cdpapis.htm).

This diagram shows the API and object integration points within Data 360 and the Salesforce Platform. The diagram separates the components that relate to a Data 360 tenant from the components within the Salesforce Platform.

![API and object integration points within Data 360](https://developer.salesforce.com/docs/media/data-cloud-dev/DataCloud_IntegrationPointsFlowChart.png)

Here’s what the diagram covers in detail.

1. After the data is ingested from data sources, it’s represented as a set of data lake objects (DLOs). Using the Customer 360 data model, an administrator maps the DLO fields to a data model object (DMO). Next, an administrator unifies the data by using identity resolution rules, which results in a Unified DMO.
2. The Data 360 API is part of the Data 360 tenant, and the API calls access the tenant-specific endpoint in the tenant. The Data 360 API includes REST resources for running queries, accessing profiles, calculated insights, identity resolution rulesets, data source records, and metadata.
3. The Connect API is part of the Salesforce Platform. Like the Data 360 API, Connect API includes REST resources for running queries, accessing profiles, calculated insights, identity resolution rulesets, data source records, and metadata. Connect API also provides Apex classes through the `ConnectApi` namespace so that you can perform a subset of these operations.
4. Using data actions, calculated insights and engagement data can trigger automation in the Salesforce Platform using Platform Events, in Marketing Cloud, or in an external system using a webhook.

**See Also**

- [_Data Cloud Reference Guide_](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360a_api_intro_cdpapis.htm)
- [_Data Cloud Connect REST API_](https://developer.salesforce.com/docs/data/connectapi/overview)
- _Salesforce Help:_ [Data Cloud Features](https://help.salesforce.com/s/articleView?id=customer360_a.htm&type=5)
- [Custom App Development](https://developer.salesforce.com/docs/data/data-cloud-dev/guide/custom-app-dev.md)
- [Integration with External Systems Using Data Actions](https://developer.salesforce.com/docs/data/data-cloud-dev/guide/custom-app-dev.md#integration-with-external-systems-using-data-actions)
