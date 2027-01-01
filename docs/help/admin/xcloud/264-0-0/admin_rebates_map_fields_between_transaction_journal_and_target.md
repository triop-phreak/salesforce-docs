---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a26eac249f23189182ece2083173c49337d733ef9955a70c6a9c9a9961dc55b
title: Map Fields for Eligible and Applied Rebate Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_map_fields_between_transaction_journal_and_target.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_map_fields_between_transaction_journal_and_target.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16549ebeb618f3f3d8fa63d5f1d71f5be3e3a19617d502d161ff8d341b7fc7b1
description: To view eligible and applied rebate types on a record, you must map the fields of your target object with fields in the Transaction Journal using the ObjectHierarchyRelationship metadata API. If these mappings are not defined, the Eligible tab shows all integratable rebate types regardless of criteria, and the Applied tab remains empty.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Map Fields for Eligible and Applied Rebate Types

To view eligible and applied rebate types on a record, you must map the fields of your target object with fields in the Transaction Journal using the ObjectHierarchyRelationship metadata API. If these mappings are not defined, the Eligible tab shows all integratable rebate types regardless of criteria, and the Applied tab remains empty.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management enabled.</td></tr></tbody></table>

- Ensure the target object (e.g., **Sales Agreement**, **Quote**, or **Contract**) is enabled in your org.
- Identify the specific fields used for eligibility, such as Product, Account, and Territory.

- **[Create Field Mappings](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_create_mappings_for_eligible_and_applied_types.htm&release=264.0.0&type=5)**  
    Admins define mappings by retrieving, editing, and deploying XML component files through the metadata API.