---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ebe78ccd6d02aa985a0a41cc433dd586f4323d6f0071b6d1ff33e6f1e9d453b1
title: Considerations When Using Account Relationships and Data Sharing Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/networks_account_relationship_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.networks_account_relationship_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a05d9b927dc8722f93b4c0ff9b2ed4d96038c170b65723126f429decea1448e7
description: There are a few things to keep in mind when you use account relationships or Account Relationship Data Sharing rules.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Considerations When Using Account Relationships and Data Sharing Rules

There are a few things to keep in mind when you use account relationships or Account Relationship Data Sharing rules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

- Sharing rules follow our standard sharing rule procedures and aren’t the same as Account Relationship Data Sharing rules. Sharing rules allow you to provide visibility to objects. Account Relationship Data Sharing rules share specific object records with an external account if an Account Relationship is created. Deferred Sharing rules don’t affect Account Relationship Data Sharing rules.
- Account Relationship Types are dynamic picklist values. If the value you need isn’t available, go to **Setup**, open the Object Manager tab, and enter Account Relationship in the quick find box. Click **Account Relationship** | **Fields & Relationships** | **Account Relationship Type** and select **New** under AccountRelationshipType Picklist Values. You can also customize an existing value. You can’t replace, delete, or deactivate an Account Relationship Type picklist value used in an account relationship or Account Relationship Data Sharing rule.
- After an account relationship is saved, only its name can be updated. To make further changes, delete the account relationship and create a new one.
- Only one sharing rule can contain the same Account Relationship Type and Object Type field values. For example, you can only have one sharing rule that combines the Lead.OwnerId Object Type field value and “Distributor” Account Relationship Type field value.
- An account that is part of an account relationship can’t be deleted or merged.
- If sharing isn’t enabled for orders, then you can’t create Account Relationship Data Sharing rules for them.
- Unmanaged packages with Namespace enabled can’t contain Account Relationship Data Sharing rules that include custom objects.
- Account Relationships don’t share data owned by a queue.
- Account relationships can’t share data with accounts that use account role optimization.
- Account relationships don’t share data from High Volume Portal Users.
- If the organization-wide default sharing setting an object is set to Controlled by Parent, the object’s record data can’t be shared via an Account Relationship Data Sharing rules.