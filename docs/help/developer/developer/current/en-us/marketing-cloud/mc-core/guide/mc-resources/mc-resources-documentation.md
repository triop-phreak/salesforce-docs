---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2df714242ca1cfb5c8e5af92bfc4b32019275fffa5d55acf948465898ef38a65
title: Marketing Cloud Next Documentation Resources
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mc-core/guide/mc-resources/mc-resources-documentation.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-growth/guide/mc-resources-documentation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae5105c8d03837689062e52278331759e74220db27665f46e1c4acdceed0fd3b
products:
  - Marketing Cloud Next
---
# Marketing Cloud Next Documentation Resources

There are several documentation resources that are relevant to Marketing Cloud Next users and developers.

## Help Documentation

The [help documentation](https://help.salesforce.com/s/articleView?id=mktg.mktg_main.htm) provides information about setting up and using Marketing Cloud.

## Data 360

Data 360 is a Salesforce application that you can use to ingest, store, harmonize, segment, and query all of your data. Marketing Cloud Next tightly integrates with Data 360 to manage customer profiles, consent, marketing assets, campaign metrics, and more.

- The [Data 360 Developer Guide](https://developer.salesforce.com/docs/platform/data-cloud-dev/guide/get-started.html) provides context into the APIs and SDKs that you can use to create custom applications using Data 360.
- The [Data 360 Reference Guide](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360a_api_intro_cdpapis.htm) contains reference information related to Data 360 Direct APIs. It also provides detailed information about the standard data model objects (DMOs) used in Data 360.
- The [Data 360 Resources section of the Connect REST API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_customer_360_audiences_resources.htm) describes the Connect REST API resources that apply to Data 360. Use Connect API to query data and metadata. You can also use it to manage segment publication, identity resolution rulesets, and calculated insights. Connect API has relaxed authentication requirements relative to the Direct API.

## Salesforce Platform APIs

The Salesforce Platform APIs are helpful for querying and managing your Salesforce data.

- [REST API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/intro_what_is_rest_api.htm) contains guidance and reference content for the Salesforce REST API, which uses HTTP-based APIs.
- [Bulk API 2.0 Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_asynch.meta/api_asynch/bulk_api_2_0.htm) provides information about the Bulk API 2.0. Use this REST-based API when you want to asynchronously create, modify, delete, or query a large volume of data.
- [SOAP API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_quickstart_intro.htm) describes the usage and operations of SOAP API.
- [Tooling API Reference](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling) contains reference content for Tooling API, which you use to build and modify Lightning components such as flows.
- [Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.220.0.api_meta.meta/api_meta/meta_intro.htm) describes how you can use Metadata API to retrieve, deploy, create, update, or delete customization information. In Marketing Cloud, you can use Metadata to programmatically manage flows.

## Object Reference

The [Object Reference for the Salesforce Platform](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_concepts.htm) contains information about the standard objects and fields that exist in every Salesforce org.

## SOQL and SOSL Reference

The [SOQL and SOSL Reference](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/) contains information about the syntax, limits, and performance considerations for Salesforce Object Query Language (SOQL) and Salesforce Object Search Language (SOSL). SOQL is a SQL-like query language that you can use to search for data in specific objects. SOSL is a programmatic way of searching for data across all objects and fields. You can execute SOQL queries in Bulk API 2.0, and both SOQL and SOSL queries in REST API.

## Connect API

Use [Connect API](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/) to upload files to your CMS workspace.
