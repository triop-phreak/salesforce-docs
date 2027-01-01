---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 08fab0a9693f25ceb25fc9e9f5c151014abbec451c5b65706547d738d6afe2e2
title: Store Information That’s Unique to Your Organization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/dev_object_def.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.dev_object_def.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 86167e9a5a004b7e50abdb880808f3e439c759eb9d577f067cc330d8b1345109
description: Create custom objects to store information that’s unique to your organization. Choose whether your custom objects are searchable, support sharing, or include access to the Bulk API and Streaming API.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Store Information That’s Unique to Your Organization

Create custom objects to store information that’s unique to your organization. Choose whether your custom objects are searchable, support sharing, or include access to the Bulk API and Streaming API.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_tip.png)

Tip Setup with Agentforce can help you work with custom objects more efficiently. For more information, see [Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_overview.htm&language=en_US) and [Data Model Management in Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_data_model.htm&language=en_US).

Every custom object is classified as either an Enterprise Application object or a Light Application object. The difference between these two categories is that Light Application objects don’t support sharing, access to the Bulk API, or access to the Streaming API.

By default, all custom objects are Enterprise Application objects. To make your custom object a Light Application object, disable **Allow Sharing**, **Allow Bulk API Access**, and **Allow Streaming API Access** on the object’s detail page.

- **[Manage Custom Objects](https://help.salesforce.com/s/articleView?id=platform.dev_objectedit.htm&release=264.0.0&type=5)**  
    Create, customize, edit, delete, or truncate custom objects to extend the functionality that standard objects, like accounts and contacts, provide.
- **[Manage Big Objects](https://help.salesforce.com/s/articleView?id=platform.custom_index.htm&release=264.0.0&type=5)**  
    A big object stores and manages massive amounts of data on the Salesforce platform. You can archive data from other objects or bring datasets from outside systems into a big object to get a full view of your customers. From Setup, you can create a custom big object and define its fields and index.
- **[Object Relationships Overview](https://help.salesforce.com/s/articleView?id=platform.overview_of_custom_object_relationships.htm&release=264.0.0&type=5)**  
    Create relationships to link objects with each other, so that when your users view records, they can also see related data. For example, link a custom object called Bugs to cases to track product defects that are associated with customer cases.
- **[Custom Object Security](https://help.salesforce.com/s/articleView?id=platform.dev_security.htm&release=264.0.0&type=5)**  
    Learn how security settings work together so you can control access to your custom objects with great flexibility.
- **[Notes on Enabling Activities for Custom Objects](https://help.salesforce.com/s/articleView?id=platform.tracking_activities_for_custom_objects.htm&release=264.0.0&type=5)**  
    Learn about things to consider when enabling activities for custom objects.