---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 467eae45d4f2709ff8f6dfc5a812f90770245d8dfd1f23f2b5f38329fbe63ec1
title: Uncover More Relationships by Choosing Which CRM Objects to Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_airr_crm_search_enhancements.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_airr_crm_search_enhancements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0e25267e46f7d18eb3fa63d32248960e7fa070114e5e4ca7c6509532b9fe6e2
description: Configure your AI Relationship Research templates to search custom CRM objects in addition to standard objects such as Interaction Summary, Task, Email Message, and Case. By including the custom objects where your business data resides, AI Relationship Research uncovers relationships hidden in unstructured data that standard-object searches don't detect.
products:
  - Cross Cloud
release: "264"
---
# Uncover More Relationships by Choosing Which CRM Objects to Search

Configure your AI Relationship Research templates to search custom CRM objects in addition to standard objects such as Interaction Summary, Task, Email Message, and Case. By including the custom objects where your business data resides, AI Relationship Research uncovers relationships hidden in unstructured data that standard-object searches don't detect.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.

**Who:** To use AI Relationship Research, your org requires an AI Relationship Research license, a provisioned Data 360 org, and Einstein Generative AI enabled. Assign the AI Relationship Research Admin permission set to admins who set up and configure the feature, and the AI Relationship Research User permission set to end users who generate and view relationship insights.

**How:** From Setup, go to AI Relationship Research and create a configuration. Select an anchor object, such as Account, and then select the CRM data source to view a grid of source objects. The grid shows each object's searched fields, relationship to the anchor object, and current record count in your org. Use the record counts to determine whether an object contains enough data to affect performance, and select or deselect objects to control what gets searched. To include a custom object, add it to the configuration, select the fields to search, and define its relationship path to the anchor object by entering the relationship name instead of the field label.

#### See Also

- [_Salesforce Help for AI Relationship Research_: AI Relationship Research Source Objects](https://help.salesforce.com/s/articleView?id=xcloud.airr_source_objects.htm&language=en_US)