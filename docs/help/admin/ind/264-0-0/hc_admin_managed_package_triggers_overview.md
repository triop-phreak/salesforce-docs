---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 404aef40072ea0baafba2d6029881bfadad079a2bc8e68295bf08847ef060b24
title: Health Cloud Managed Package Triggers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_managed_package_triggers_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_managed_package_triggers_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1aa3715f75728f3046b98b05dac1f76adae50fdf7d68e33a32f55c1980c2632d
description: Apex triggers are a powerful feature in Salesforce that help you to invoke custom actions before or after specific Data Manipulation Language (DML) events, such as insertions, updates, deletions, merges, upserts, and undeletes.
products:
  - Health
release: "264"
---
# Health Cloud Managed Package Triggers

Apex triggers are a powerful feature in Salesforce that help you to invoke custom actions before or after specific Data Manipulation Language (DML) events, such as insertions, updates, deletions, merges, upserts, and undeletes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</td></tr></tbody></table>

Starting with the Summer ’24 release, Health Cloud doesn’t require customers to install the Health Cloud managed package as all relevant features have counterparts in the core Salesforce platform. Therefore, new customers onboarding into Health Cloud starting with the Summer ’24 release no longer have access to the Health Cloud managed package. Customers who onboarded before the Summer ’24 release can continue to use the managed package, but we recommend evaluating the relevant features in the core Salesforce platform.

Triggers are written in Apex and can be defined for standard objects (like Contacts or Accounts), some standard child objects (like CaseComments), and custom objects. For example, a trigger can run before inserting records into the database or after deleting records. Triggers can modify other records of the same type as the records that initially invoked the trigger. For instance, if a trigger is invoked after updating contact A, it can also modify contacts B, C, and D.

The Health Cloud managed package has many triggers for handling different operations and functions. These include checking if users have the right access to perform actions on an object, creating a new record, and updating existing records. Here's a high-level categorization of the package triggers to make it easier for customers who already have access to the package and for those who are moving from the package to the core Salesforce platform.

- **[Learn About Health Cloud Managed Package Triggers](https://help.salesforce.com/s/articleView?id=ind.hc_admin_managed_package_triggers.htm&release=264.0.0&type=5)**  
    The Health Cloud managed package offers triggers for handling various operations. The functionality of some of these triggers is available on the core Salesforce platform, making it easy for customers who migrate from the package to the core Salesforce platform.