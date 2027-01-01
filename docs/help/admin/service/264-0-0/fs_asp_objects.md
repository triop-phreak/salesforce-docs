---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce2eca2fc442e18e35c9b8c8d2203d1398f1f898f6db98fe198616e5dc60fc47
title: Enable Field-Level Security for the Data Cloud Salesforce Connector Permission Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_asp_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_asp_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a88cc56b33519c59d013462d87e9a40dcff1fee8ebfa9ce10f2e2e6d95ba22c3
description: To properly configure Asset Service Prediction, ensure that the Data Cloud Salesforce Connector permission set has the necessary access to specific fields across several key objects.
products:
  - Field Service
release: "264"
---
# Enable Field-Level Security for the Data Cloud Salesforce Connector Permission Set

To properly configure Asset Service Prediction, ensure that the Data Cloud Salesforce Connector permission set has the necessary access to specific fields across several key objects.

Grant field-level permissions on the following core objects:

- **Asset**: This object holds critical information about the assets themselves, including their history, specifications, and current status.
- **Product**: Details about the products associated with the assets are essential for understanding their design and common failure points.
- **Work Order**: This object provides insights into past service events, including the nature of the work performed, resolutions, and any recurring issues.
- **Work Type**: Understanding different categories of work helps in classifying service needs and predicting future service requirements.

Enable Read access for all related objects containing supplementary information for service prediction to ensure the Asset Service Prediction engine can access all relevant data.

Also, enable Read access for all fields needed to create an Asset Service Action, as these define actions based on service predictions. For detailed user permission guidance in external Salesforce organizations, see [Enable User Permissions in External Salesforce Org](https://help.salesforce.com/s/articleView?id=data.c360_a_enable_user_permissions_external_salesforce_org.htm&language=en_US).