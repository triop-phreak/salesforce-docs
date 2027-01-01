---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9bb6da9a669ae4d9b28574394f77c4a5e25535bda97b12e7a8d373ccb7574b24
title: Data Space Aware Objects and Features
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_space_aware_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_space_aware_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4363783abeb7567c8fa678473ad3b6e64f493d738323eb59a9c291f3fc0a2f1f
description: User access to data space-aware objects and features is controlled by setting the object permissions and feature permissions in the user's permission sets. Not all objects and features are data space aware.
products:
  - Data 360
release: "264"
---
# Data Space Aware Objects and Features

User access to data space-aware objects and features is controlled by setting the object permissions and feature permissions in the user's permission sets. Not all objects and features are data space aware.

These objects are data space aware.

- Data lake objects (DLOs)
- Data model objects (DMOs)
- Calculated insight objects (CIOs)
- Data graphs

These Data Cloud features are data space aware.

- Data shares
- Data graphs
- Identity resolution
- Calculated insights
- Einstein Studio AI models
- Data actions
- Segmentation
- Activation
- Data semantic search
- Search Index

If you have View All Records and Modify All Records permissions on the primary object for a feature, you can view the object metadata regardless of the data space scope access.

## System-Level Permissions and Data Space Access

System-level permissions such as View All Records (VAR) and Modify All Records (MAR) don't automatically associate a user with a Data Space. However, users who have these permissions can query data-space-aware objects according to the permissions granted by those system-level permissions. Data Space assignments continue to control access to Data Space-scoped features and administrative operations.

To access Data Space-scoped features and resources, users must be explicitly assigned through Data Cloud Data Space Management. Users with system-level permissions such as VAR or MAR may still be able to query data-space-aware objects based on their granted permissions.

This behavior ensures that Data Space access control remains enforced in compliance-sensitive and multi-tenant environments.

## Billing Considerations for Data Space-Aware Features

For most billing purposes, all records in a source object are counted even if a downstream process uses a filtered version of the object associated with a specific data space. This is because the data space-specific version of the object is a virtual view of its source object. Queries to a data space-specific object return a filtered view of the source object’s data that is created from all records stored in the object.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Identity resolution bills based on the count of records processed after filtering, not the total number of records in objects it uses. If a source object is used across multiple data spaces, identity resolution is billed based on each data space's filtered record count. For more details, see the [Billing Considerations for Identity Resolution](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_identity_resolution.htm&type=5&language=en_US)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

Suppose a data lake object (DLO) with 100 records is associated with two different data spaces. In one data space, the filtered view of the DLO contains 75 records. In the second data space, the filtered view of the DLO contains 50 records. However, the number of records counted for billing purposes is 100 records.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

Suppose a data lake object (DLO) that contains 50 records is created within a specific data space. It isn’t associated with any other data spaces. The number of records counted for billing purposes is 50.