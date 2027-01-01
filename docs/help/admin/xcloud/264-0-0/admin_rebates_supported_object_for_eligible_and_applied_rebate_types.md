---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 801db830fd2936a774e7959d6fba6204575ccb531070e08b7eaff6210512f3f1
title: Supported Objects for the Program Rebate Types Panel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_supported_object_for_eligible_and_applied_rebate_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_supported_object_for_eligible_and_applied_rebate_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c434e1ad5f735af9399b4dfd0ed03e1a7e2da8bd0b92d76d97c37d68e4e642a
description: Use the Program Rebate Types panel to integrate incentive data into your standard sales and Configure, Price, and Quote (CPQ) processes. The panel provides visibility into eligible rebates, projected amounts, and benefit tier progress.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Supported Objects for the Program Rebate Types Panel

Use the Program Rebate Types panel to integrate incentive data into your standard sales and Configure, Price, and Quote (CPQ) processes. The panel provides visibility into eligible rebates, projected amounts, and benefit tier progress.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management enabled.</td></tr></tbody></table>

Account managers can view rebate details for any standard or custom object. Common objects used with this panel include:

- Sales Agreements
- Contracts
- Opportunities
- Quotes and CPQ Quotes
- B2B Commerce Carts
- Service Orders and Entitlements
- Custom Objects

To enable the panel for these objects, you must first create field mappings using the `ObjectRelationshipHierarchy` metadata API. These mappings must connect:

- The target object (standard or custom) to the **Transaction Journal**.
- The **Transaction Journal** to a relevant **Aggregate Object**.

#### See Also

- [Eligible and Applied Rebate Types on a Transactional Object](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_eligible_and_applied_rebate_types.htm&release=264.0.0&type=5 "Account managers can view rebate types that are eligible for or applied to a target record, such as a Sales Agreement, Contract, or Quote, directly within the sales process. The Program Rebate Types panel provides real-time visibility into incentives, helping users drive larger deals by understanding potential and confirmed payouts.")
- [Create Field Mappings](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_create_mappings_for_eligible_and_applied_types.htm&release=264.0.0&type=5 "Admins define mappings by retrieving, editing, and deploying XML component files through the metadata API.")
- [ObjectHierarchyRelationship](https://developer.salesforce.com/docs/atlas.en-us.rebates_api_devguide.meta/rebates_api_devguide/rebate_objecthierarchyrelationshipsettings_metadata_api.htm)