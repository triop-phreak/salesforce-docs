---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58d3ded1cbf109e2ac3ac4121ba9a1acebaa1d61a093f075ae94c57ccaaa9c58
title: Tips for Referencing Record Types in Formulas
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/referencing_record_types_in_formulas.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.referencing_record_types_in_formulas.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e23a31111eee7118a3f5f082e1018f3e40fdf1ed0870374c0575eb717ac18c35
description: Get tips for applying different workflow rules, validation rules, or lookup filters to different record types. Learn when to use record type names or IDs in formulas to apply logic based on a record’s classification. Plus, find guidance on limiting the use of the record type global variable to default value formulas, and deployment considerations for sandbox and production environments.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Tips for Referencing Record Types in Formulas

Get tips for applying different workflow rules, validation rules, or lookup filters to different record types. Learn when to use record type names or IDs in formulas to apply logic based on a record’s classification. Plus, find guidance on limiting the use of the record type global variable to default value formulas, and deployment considerations for sandbox and production environments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Record types available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

For example, you can:

- Create a workflow rule on accounts that emails different teams based on the account record type the user selects when creating the account.
- Create a validation rule on opportunities that allows only members of the North American sales team to save opportunities with the Domestic record type.

When possible, use `RecordTypeId` instead of `RecordType.Name` to reference a specific record type. While `RecordType.Name` makes a formula more readable, you must update the formula if the name of the record type changes, whereas the ID of a record type never changes. Also, `RecordType.Name` requires a cross-object reference to the record type, while `RecordTypeId` doesn’t. However, if you are deploying formulas across organizations (for example, between sandbox and production), use `RecordType.Name` because IDs are not the same across organizations.

Avoid using $RecordType in formulas, except in default value formulas. Instead, use the RecordType merge field (for example, Account.RecordType.Name) or the RecordTypeId field on the object.

#### See Also

- [Tips for Building Formulas](https://help.salesforce.com/s/articleView?id=platform.tips_on_building_formulas.htm&release=264.0.0&type=5 "Extend your Salesforce data with powerful formula logic. Access a collection of tips for using specific data types in your formulas, including dates, numbers, text, picklists, and record types.")