---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7babb6d121caaf6ebbc03e2a7da5cf0b21025ad60c169fb6b368dd8c6a8b6424
title: Custom App Development
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dev/guides/custom-app-dev.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dev/guide/custom-app-dev.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad267b4f99438f3619d63c50994cd7102138af613db8bb4b4b69aa5fc164b288
products:
  - Data 360
---
# Custom App Development

Learn about the various APIs available for custom app development.

## Accessing Unified Data and Calculated Insights in Data 360

After you set up Data 360 with data, and use the Customer 360 model and identity resolution rules to create unified profiles, you can use APIs to access and manage profiles and calculated insights.

## APIs at a Glance

Check out this comparison table to understand the capabilities of each API available in Data 360. To learn more about each API, check out the section corresponding to each API.

| API Name                                | When to Use & Features                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | REST Resources                                                                                                                                                                                 | Link to Section                                                                     |
| --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Connect REST API                        | <ul><li>Use Connect REST API to get and manipulate Data 360 data through ANSI SQL queries and REST calls to resources, and to get metadata.</li><li>Connect REST API provides access to Data 360 resources.</li><li>Connect REST API is integrated with the Salesforce Platform, so use it when building platform apps and using platform features.</li></ul>                                                                                                                                                                                                                                                                                                                          | <ul><li>Query</li><li>Calculated Insights</li><li>Profile</li><li>Identity Resolution Rulesets</li><li>Segments</li><li>Universal ID Lookup</li><li>Metadata of Data Cloud Resources</li></ul> | [Connect REST API](#connect-rest-api)                                               |
| Connect API in Apex                     | <ul><li>Use Connect API in Apex when using Apex to write a custom app in Salesforce.</li><li>Connect API in Apex provides access to a subset of Data 360 resources. It doesn't provide access to profiles or universal ID lookups.</li><li>Use Connect API in Apex to get and manipulate Data 360 data through ANSI SQL queries and REST calls to resources, and to get metadata.</li></ul>                                                                                                                                                                                                                                                                                            | <ul><li>Query</li><li>Calculated Insights</li><li>Identity Resolution Rulesets</li><li>Segments</li><li>Metadata of Data Cloud Resources</li></ul>                                             | [Connect API in Apex](#connect-api-in-apex)                                         |
| Data 360 API (also known as Direct API) | <ul><li>Use Connect REST API to get Data 360 data through ANSI SQL queries or through REST calls to resources, and to get metadata.</li><li>Data 360 API provides direct access to resources in the Data 360 tenant. As a result, it has optimized performance. Use Data 360 API if you don't need to also access Salesforce Platform features and you want fast performance.</li><li>Data 360 API provides access to a subset of Data 360 resources. It doesn't provide access to segments and identity resolution rulesets.</li><li>Authorization with OAuth is a two-step process that involves the exchange of the Salesforce access token with a Data 360 access token.</li></ul> | <ul><li>Query</li><li>Calculated Insights</li><li>Profile</li><li>Universal ID Lookup</li><li>Metadata of Data 360 Resources</li></ul>                                                         | [Data Cloud API (also known as Direct API)](#data-360-api-also-known-as-direct-api) |
| SOQL Queries                            | <ul><li>Use the REST API query call or Apex to execute SOQL queries against the Unified Profile, Data Source objects, or Data Model objects. SOQL is Salesforce's query language that's integrated with the Salesforce Platform. Use SOQL as an alternative to using query API calls with ANSI SQL in Connect API and Data 360 API.</li></ul>                                                                                                                                                                                                                                                                                                                                          | Query                                                                                                                                                                                          | [SOQL Queries](#soql-queries)                                                       |
| Salesforce Metadata API                 | <ul><li>Use the Salesforce Metadata API to retrieve or deploy metadata as part of developing your app.</li></ul>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | See the [Metadata API](#metadata-api) section.                                                                                                                                                 | [Metadata API](#metadata-api)                                                       |

### Connect REST API

Use Connect REST API in your custom app to run queries, and access profiles, calculated insights, identity resolution rulesets, data source records, and metadata.

These are the actions you can perform on the Data 360 resources using Connect REST API.

- Query Library: Query data across data model, lake, unified, and linked objects.
- Calculated Insights: Get metadata for calculated insights. Metadata includes dimensions and measures. Create and manipulate calculated insights metadata. Query calculated insight objects. Trigger a run for a calculated insight.
- Profile: Get metadata for data model objects in the profile category, including Individual, Contact Point Email, Unified Individual, and Contact Point Address objects. Metadata includes the objects, their fields, and category. Also, query a Profile data model object.
- Identity Resolution Rulesets: Get, create, and manipulate identity resolution rulesets. Also, run an identity resolution ruleset job on demand.
- Segments: Get, create, manipulate, and publish market segment definitions.
- Universal ID Lookup: Look up objects by source ID.
- Metadata: Get all metadata in your Data 360 instance, including profiles, calculated insights, segments, and other objects, as well as their relationships to other objects.

For more information, see [Data Cloud Resources](https://developer.salesforce.com/docs/data/connectapi/references/about-sample-api/about-connect-api.html) in the _Data Cloud Connect REST API Guide_.

#### Connect API Postman Collection

Make calls and queries to the Connect REST API by using the Data 360 Connect API Postman Collection. The Postman collection provides a handy template of API calls with prefilled URIs. For more information, see [Salesforce Data Cloud Connect APIs](https://www.postman.com/salesforce-developers/workspace/salesforce-developers/collection/12721794-fa94cb66-3cb1-41e1-ad4b-7c0ec34bb430). To view a video that walks you through the steps of calling Data Cloud Connect REST APIs with Postman, see [Data Cloud Connect APIs and Postman Quick Start Video](https://salesforce.vidyard.com/watch/cTet8JYsu9zd6QsqxFkkwN).

### Connect API in Apex

Use Apex, Salesforce’s cloud-based programming language that runs on the Salesforce Platform, to query, create, and manipulate Data 360 components and to query components. The components you can access in Apex are a subset of the ones you can access with Connect REST API.

The Apex classes in the `ConnectApi` namespace enable you to access and manipulate Data 360 components.

- [ConnectApi.CdpQuery Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CdpQuery_static_methods.htm): Get Data 360 metadata and query data.
- [ConnectApi.CdpCalculatedInsight Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CdpCalculatedInsight_static_methods.htm): Create, delete, get, run, and update Data 360 calculated insights.
- [ConnectApi.CdpIdentityResolution Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CdpIdentityResolution_static_methods.htm): Create, delete, get, run, and update Data 360 identity resolution rulesets.
- [ConnectApi.CdpSegment Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CdpSegment_static_methods.htm): Create, delete, get, publish, and update Data 360 segments. Get segment members.

For more information about Apex, see the _[Apex Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.246.0.apexcode.meta/apexcode/apex_dev_guide.htm)_.

### Data 360 API (also known as Direct API)

The Data 360 API provides similar capabilities as the Connect API but it is optimized for use when making calls only to the Data 360 tenant and when not accessing Salesforce Platform features. Use the Data 360 API in your app to query data, and to retrieve and manipulate profiles and calculated insights. If your app integrates with the Salesforce Platform features, we recommend you use the Connect REST API or Connect API in Apex.

For more information, see these resources in the _Data Cloud Query Guide_.

- [Query Data using Query API](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/data-cloud-query-api-reference/c360a-api-queryservices-overview.html)
- [Query Services Status Codes](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/data-cloud-query-api-reference/c360a-api-queryservices-statuscodes.html)
- [Query Source Record IDs](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360a_api_universal_id_lookup.htm)
- [Query Calculated Insights](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360a_api_ci_call_overview.htm)
- [Query Customer Profile Information with Profile API](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360a_api_profile_call_overview.htm)
- [Retrieve Metadata](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360a_api_metadata_api.htm)

#### Data 360 API Postman Collection

Make calls and queries to the Data 360 API by using the Salesforce Data Cloud APIs Postman Collection. The Postman collection provides a handy template of API calls with prefilled URIs. For more information, see the [Direct APIs](https://www.postman.com/salesforce-developers/workspace/salesforce-developers/folder/14448118-7e0dca4e-ecc8-4f55-bf5b-e6c773408751). For Connect API, see [Salesforce Data Cloud Connect APIs](https://www.postman.com/salesforce-developers/workspace/salesforce-developers/collection/12721794-fa94cb66-3cb1-41e1-ad4b-7c0ec34bb430).

#### Authorization for Data 360 API for the Data Cloud Tenant

Because the Data 360 API is within a Data 360 tenant, the OAuth authorization to the Data 360 API involves a two-step process to exchange the Salesforce access token with a Data 360 access token.

To use the Data 360 API, an API user must first authenticate to Salesforce using OAuth, which returns an access token. The user can then post that token to an API endpoint, which is accessed via the Salesforce org’s MyDomain. The endpoint returns a Data 360 API access token as well as the tenant-specific endpoint. Next, the user can make Data 360 API calls from the tenant-specific endpoint. For more information about the steps to obtain the access tokens, see [Getting Started](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360a_getting_started_with_cdp.htm) in the _Data Cloud Reference Guide_.

In comparison, when using a Salesforce API, such as the Connect REST API, an API user can authenticate to Salesforce using OAuth, and then make API calls via the Salesforce org's My Domain login URL.

### SOQL Queries

Use the REST API query call or Apex to execute SOQL queries against the Unified Profile, Data Source objects, or Data Model objects. SOQL is Salesforce's query language that's integrated with the Salesforce Platform. Use SOQL as an alternative to using query API calls with ANSI SQL in Connect API and Data 360 API.

For more information about what SOQL keywords are supported for Data 360 queries, see [Data Cloud Query Profile Parameters](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_cdp_query.htm) in the _REST API Developer Guide_.

### Metadata API

Use the Salesforce Metadata API to migrate metadata, which are definitions of configurations and components of Data 360 from one Data 360 org to another. Metadata API currently provides partial support for Data 360 metadata.

Metadata API is used in these parts of Data 360:

- AWS Data Streams
- Ingestion API Data Streams
- Mobile and Web Data Streams
- Data Lake
- Data Model

To get a list of all the metadata types available for Data 360, see [Data 360 Metadata Types](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_data_cloud_types.htm) in the [_Metadata API Developer Guide_](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm). For more information, see [Using the Metadata API in Data 360](https://help.salesforce.com/s/articleView?language=en_US&id=sf.c360_a_metadata_and_packaging.htm&type=5) in _Salesforce Help._

A subset of Data 360 components can be packaged. To find out which components are available in packaging, see [Metadata Components for Data 360 Cheat Sheet](https://developer.salesforce.com/docs/data/data-cloud-dev/guide/component-cheatsheet.md)) in the _Data 360 Partner Guide_. Also, check out the [Metadata Coverage Report](https://developer.salesforce.com/docs/metadata-coverage/).

As an alternative to Metadata API, you can use unmanaged packages to deploy metadata by installing the packaged components in another org. See [Packages and Data Kits](https://developer.salesforce.com/docs/data/data-cloud-dev/guide/packages-data-kits.md).

## Data Privacy: Consent API

Use Consent API to opt in or opt out of data-related actions, such as exporting or processing of data, and storage of personally identifiable information.

For more information, see:

- [_REST API Developer Guide:_ Use the Consent API with Data 360](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_consent_cdp_params.htm)
- [_Trailhead_: Learn Privacy and Data Protection Law](https://trailhead.salesforce.com/en/content/learn/trails/learn-privacy-and-data-protection-law)
- [_Trailhead_: Data 360 and the Ethical Use of Data](https://sfdc.co/C360AData)

## Integration with External Systems Using Data Actions

Send an alert or an event to a target based on streaming insights and engagement data to trigger an automation or data integration. The supported targets are Salesforce Platform Event, webhook, and Marketing Cloud.

When a data change occurs in Data 360 in Data Model Object (DMO) records or calculated insights, the data action sends the DataObjectDataChgEvent platform event. The platform event can be received by a subscriber, such as a flow, which performs an action based on this change. For more information, see [Webhook Data Action Targets in Data 360](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360a_api_webhook_data_action_targets_in_customer_data_platform.htm) in the _Data Cloud Reference Guide_.

For more information about using a webhook as a data action target, see the [Unleashing the Power of Data Actions Using a Webhook as a Target](https://developer.salesforce.com/blogs/2024/01/unleashing-the-power-of-data-actions-using-a-webhook-as-a-target) blog post in _Salesforce Developers_.

For more information about using actions with Flow, see the [Integrating Data 360 Data Actions with Flow](https://help.salesforce.com/s/articleView?id=data.c360_a_integrate_salesforce_cdp_data_actions_with_salesforce_flow.htm&type=5) topic.

For more information about data actions in general, see [Data Actions in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_actions_CDP.htm&type=5) in _Salesforce Help_.
