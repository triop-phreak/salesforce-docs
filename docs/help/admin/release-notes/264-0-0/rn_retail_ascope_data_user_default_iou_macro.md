---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb0acd17980c477898bf5280e4e780a150a9c6ab9fbcd928eacb028678701547
title: Scope Data by User Organization Unit Fields Using the $UserDefaultIOU.<field> Macro
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_retail_ascope_data_user_default_iou_macro.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_retail_ascope_data_user_default_iou_macro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa506786eb6c9c90b77d8610bd90f3192a921402122f3fc7d8c313c16f909f4d
description: Use the $UserDefaultIOU.<field> macro in sync queries to dynamically resolve values such as $UserDefaultIOU.Id, $UserDefaultIOU.OrganizationName, or any other field. This macro scopes data to each user's default Internal Organization Unit (IOU) automatically, without hardcoding values, maintaining individual user configurations, or relying on legacy $User fields that don't support platform data model orgs.
products:
  - Cross Cloud
release: "264"
---
# Scope Data by User Organization Unit Fields Using the $UserDefaultIOU.<field> Macro

Use the `$UserDefaultIOU.<field>` macro in sync queries to dynamically resolve values such as `$UserDefaultIOU.Id`, `$UserDefaultIOU.OrganizationName`, or any other field. This macro scopes data to each user's default Internal Organization Unit (IOU) automatically, without hardcoding values, maintaining individual user configurations, or relying on legacy `$User` fields that don't support platform data model orgs.

**Where:** This change applies to Lightning Experience in Unlimited, Enterprise, and Agentforce 1 editions with Consumer Goods Cloud (on-platform) enabled.

**How:** In your Named Queries, Named Fetch Trees, or Tracked Objects, reference any required IOU field using the macro.

For example, in a Named Query (NQ):

```
SELECT AccountId FROM AccountInternalOrgUnit WHERE InternalOrganizationUnitId = $UserDefaultIOU
```