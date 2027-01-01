---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fddd4280d56aeebd4e2db4bb42031bb350fd736703d3601bb3c73154954bb126
title: Considerations for Cloning Opportunities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/opp_clone.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.opp_clone.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 962124673e4b9e47415c58e669825ef9e783afb73f1717ff094db08ae5d51236
description: Review considerations for cloning an opportunity with or without its related contact roles, products, and product (line item) schedules.
products:
  - Sales Cloud
release: "264"
---
# Considerations for Cloning Opportunities

Review considerations for cloning an opportunity with or without its related contact roles, products, and product (line item) schedules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Clone action available in Lightning Experience, Salesforce Classic, and the Salesforce mobile app in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Clone with Related action available in Lightning Experience in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Fields You Can’t Access

- If the record you’re cloning or a related record contains a field you don’t have access to, the field in the new record is blank.

## Fields with Read-Only Access

- If the record you’re cloning contains a field you have read-only access to, the field in the new record is blank. However, if a related record contains a field you have read-only access to, the field value is copied into the new record.

## Custom Fields with Unique Values

- If a related record includes a custom field configured to contain a unique value, you must delete the value before cloning the opportunity.

## Related Records Limit

- Related contact role, product, and product (line item) schedule records can’t total more than 999.

## Validation Rules, Apex Triggers, and Workflow

- Related records are cloned in batches of up to 200. For example, if you clone an opportunity with 500 related records, it’s cloned in three batches. Validation rules, Apex triggers, and workflow are applied separately to each batch.