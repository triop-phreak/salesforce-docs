---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56aa3438c3fce04e9da56fa52727e8e9aff3d17d27f69fb39a50ff0f22a1b456
title: Handle Validation Rules for Consumer Goods Cloud Static Resource Uploads
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_handle_validation_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_handle_validation_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88c4e24d71d58c0f5ff699941b0b605db4275707c4dcdb578afa240ecdbedb83
description: Deactivate validation rules before you upload static resource for an object. Ensure to activate the rules after the upload.
products:
  - Consumer Goods
release: "264"
---
# Handle Validation Rules for Consumer Goods Cloud Static Resource Uploads

Deactivate validation rules before you upload static resource for an object. Ensure to activate the rules after the upload.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

The validation rules that must be deactivated are mentioned in the table:

 
| Object | Validation Rule |
| --- | --- |
| Promotion Template | Hierarchies\_With\_Copy\_Usage |
| Search Strategy | Check\_if\_has\_steps\_before\_activating |
| System Number | Segment\_Type\_Validation |

1. From Setup, go to Object Manager, and then find and select an object.
2. Click **Validation Rules**.
3. Click a validation rule, and then click **Edit**.
4. Clear **Active**.
5. Save your changes.