---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f82916bda1a379e075e27dd4e75d485bd7d656c99026d300c489433050b0ee82
title: Standard Person Account Duplicate Rule
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/duplicate_rules_standard_person_account_rule.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.duplicate_rules_standard_person_account_rule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d928a5a4e627c7a32c198e88b677ad9a133b927a4ceb0d3d3e7e302848b0dee
description: The standard person account duplicate rule defines what happens when a user views a person account with duplicates or starts to create a duplicate person account. To use this rule, enable person accounts, and then activate the standard person account matching and duplicate rules in Setup.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Standard Person Account Duplicate Rule

The standard person account duplicate rule defines what happens when a user views a person account with duplicates or starts to create a duplicate person account. To use this rule, enable person accounts, and then activate the standard person account matching and duplicate rules in Setup.

## Duplicate Rule

 
| Setting | Value |
| --- | --- |
| Rule Name | Standard Person Account Duplicate Rule |
| Description | Handle person accounts that duplicate other person accounts. |
| Object | Person Account |
| Default Record-Level Security Setting | Enforce Sharing Rules |

## Actions

Action options specify what happens when a user starts creating a duplicate record.

 
| Setting | Value |
| --- | --- |
| Default Action On Create | Allow: The user is alerted but allowed to create the record. |
| Default Action On Edit | Allow: You can generate a report of duplicates created when this rule runs. |
| Customizable Alert Text | Use one of these records? |

## Matching Rules

This duplicate rule is based on the following matching rule.

 
| Setting | Value |
| --- | --- |
| Matching Rule | Standard Person Account Matching Rule |
| Default Field Mapping | Mapping Selected |

#### See Also

- [Enable Person Accounts](https://help.salesforce.com/s/articleView?id=sales.account_person_enable.htm&type=5&language=en_US)