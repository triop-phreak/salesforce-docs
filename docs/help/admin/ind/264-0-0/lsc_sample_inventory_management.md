---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6a834b1fb9882b0297e40887bd722949a35f34e28b1786f9c4a00aef2e85475
title: Sample Inventory Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_sample_inventory_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: acb5e18fb9804e3be2f85f48d46ac112b517b6a60791e52ff7450cdb9ac49246
description: Help users request and manage samples in one place. Define product batches and unique identifiers to simplify the tracking of the inventory operations. Configure inventory operations, counts, and other options in the sample inventory dashboard.
products:
  - Life Sciences
release: "264"
---
# Sample Inventory Management

Help users request and manage samples in one place. Define product batches and unique identifiers to simplify the tracking of the inventory operations. Configure inventory operations, counts, and other options in the sample inventory dashboard.

- **[Prerequisites for Sample Inventory Management](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_prerequisites.htm&release=264.0.0&type=5)**  
    Before setting up Sample Inventory Management, review and complete the prerequisite tasks.
- **[Enable the Sample Inventory Management Dashboard](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_custom_tab.htm&release=264.0.0&type=5)**  
    Give a user profile access to the Sample Inventory Management dashboard, where users can manage inventory operations and request samples.
- **[Configure Org-Wide Settings for Sample Inventory Management](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_configure_org_wide_settings.htm&release=264.0.0&type=5)**  
    Configure the admin console settings that apply universally in your Salesforce org.
- **[Configure Profile Settings for Sample Inventory Management](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_configure_general_settings.htm&release=264.0.0&type=5)**  
    Configure the sample inventory settings. You can apply the settings to a specific profile or the entire org.
- **[Select Custom Fields to Use for Sample Inventory Management](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_customize_field_sets.htm&release=264.0.0&type=5)**  
    Use field sets to define and manage your custom fields based on your specific business needs. First, create custom fields. Then, add them to field sets to show them in the inventory count assessment types, inventory operation types, product requests, and disbursement windows.
- **[Add a Quick Action Button for Resolving Disbursements](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_action_button_resolve_disbursement.htm&release=264.0.0&type=5)**  
    Add a button to make it easy to resolve disbursements. In Sample Inventory Management, you can get samples disbursements first, and address the unresolved disbursement records later. This scenario arises when a user hasn't acknowledged the samples they're received, and so they’re in possession of the quantity required to make a disbursement, but the system count shows otherwise. Sample Inventory Management enables users to perform the disbursement, but the Product Disbursement record is created with a warning and the system temporarily pauses the update of the Product Batch Item’s Remaining Quantity and Product Item’s Quantity On Hand fields. The user must acknowledge the received inventory and resolve the disbursement.
- **[Customize Actions for Inventory Processes](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_customize_actions_count_operations.htm&release=264.0.0&type=5)**  
    Create custom actions to override buttons in the Inventory Count Assessment records and in the Inventory Operations records.
- **[Set Up Data for Sample Inventory Management](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_data_setup.htm&release=264.0.0&type=5)**  
    Configure location types that serve as the sales representative’s inventory on hand,and define addresses for the inventory’s storage locations. To easily track product samples in the sample inventory workflow, configure production batches that store external identifiers, such as unique identification numbers, and internal identifiers, such as the production batch name. View the sample product quantity in a sales rep’s possession by configuring product batch items.

#### See Also

- [Create Inventory Count Assessments](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_perform_submit_inventory_counts.htm&release=264.0.0&type=5 "Maintain inventory levels, and verify inventory availability before every sample drop from the Sample Inventory Management dashboard. Configure periodic inventory counts, and conduct self-audits.")
- [Transfer Sample Inventory Between Users and Locations](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_create_transfer_out.htm&release=264.0.0&type=5 "Transfer samples from one user to another user, between locations, or from the central warehouse from the Sample Inventory Management dashboard.")
- [Return Sample Inventory to the Warehouse](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_create_return_type.htm&release=264.0.0&type=5 "Send damaged, obsolete, or unwanted inventory back to the warehouse from the Sample Inventory Management dashboard.")
- [Manually Adjust a Sample Inventory Count Discrepancy](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_create_adjustment.htm&release=264.0.0&type=5 "To rectify an inventory count error, you can manually adjust the count in the Sample Inventory Management dashboard.")
- [Submit a Request to Replenish Sample Inventory](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_create_product_request.htm&release=264.0.0&type=5 "When inventory runs low and you require replenishment, you can request samples in the Sample Inventory Management dashboard.")
- [Acknowledge Received Samples from Transfers and Shipments](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_acknowledge_received_samples.htm&release=264.0.0&type=5 "In the Sample Inventory Management dashboard, confirm the receipt of samples transferred to you from a sales rep or when your inventory is replenished. After you acknowledge receipt, your sample inventory count is updated.")