---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7988d2103a971e86be807faa2aed0ecb27c63e214d2f07cbdc2e0d850ddb2460
title: Object-Specific Requirements for Data Replication
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/guidelines/object-specific-requirements-for-data-replication.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/object-specific-requirements-for-data-replication.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 83e098cbe021c5ae8367d35f94ebef05d3e8931b813c82178c6413026db2c6a4
products:
  - Salesforce Platform
---

# Object-Specific Requirements for Data Replication

The API objects have the following requirements for data replication:

- The [`getUpdated()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-getupdated.md) and [`getDeleted()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-getdeleted.md) calls filter the results so that the client application receives IDs for only those created or updated objects to which the logged-in user has access. For information on IDs, see [ID Field Type](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/field_types.htm#i1435616).
- Your client application can replicate any objects to which it has sufficient permissions. For example, to replicate all data for your organization, your client application must be logged in with the “View All Data” permission. For more information, see [Factors that Affect Data Access](https://developer.salesforce.com/docs/platform/api/calls/calls.md).
- The logged-in user must have read access to the object. For more information, see “Set Your Internal Organization-Wide Sharing Defaults” in Salesforce Help.
- The object must be configured to be replicateable (`replicateable` is `true`). To determine whether a given object can be replicated, your application can invoke the [`describeSObject()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-describesobject.md) call on the object and inspect the `replicateable` property in the [describeSObjectResult](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-describesobject-result.md).
