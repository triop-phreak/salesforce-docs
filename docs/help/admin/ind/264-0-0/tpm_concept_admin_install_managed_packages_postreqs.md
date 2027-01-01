---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c68f5f77085b24c4100887969f614f5a662254e3f65e5c86c5e0e508a82801d3
title: Post Installation Steps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_admin_install_managed_packages_postreqs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_admin_install_managed_packages_postreqs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1ac4da1313f2cd41af70797467becde0855c6898d0ab89af80b4b3fbf1932e8
description: After you install the managed package, assign permission sets and then upload files to Salesforce.
products:
  - Consumer Goods
release: "264"
---
# Post Installation Steps

After you install the managed package, assign permission sets and then upload files to Salesforce.

- **[Import Additional Metadata](https://help.salesforce.com/s/articleView?id=ind.tpm_task_deploying_adtnl_metadata_workbench.htm&release=264.0.0&type=5)**  
    Additional metadata contains permission sets and approval processes.
- **[Verify and Configure Metadata](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_verify_and_configure_metadata.htm&release=264.0.0&type=5)**  
    After deploying the metadata, verify and configure the required metadata in your org. The configuration defines the behavior of your org.
- **[Permission Sets for TPM Users](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_permission_sets_users.htm&release=264.0.0&type=5)**  
    Use permissions sets to give users access to specific features and functions without altering the existing profiles of the users.
- **[Change the Page Layout Assignment](https://help.salesforce.com/s/articleView?id=ind.tpm_task_admin_user_page_layout.htm&release=264.0.0&type=5)**  
    Assign the user custom layout to the system administrator profile.
- **[Assign a Sales Org to a User](https://help.salesforce.com/s/articleView?id=ind.tpm_task_admin_map_sales_org_user.htm&release=264.0.0&type=5)**  
    Perform these steps to assign a sales org to a user.
- **[Pair CG Cloud Processing Services with Your Org](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_tenant_pairing.htm&release=264.0.0&type=5)**  
    When you pair your org with the CG Cloud Processing Services, tenants are created in the CG Cloud Processing Services
- **[Enable GCP](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_gcp_pair_cg_services.htm&release=264.0.0&type=5)**  
    CG Cloud Processing Services now extends its support beyond Hyperforce to include hosting data on Google Cloud Platform (GCP). You must have the required Google Cloud Platform feature permissions to enable the GCP substrate.
- **[Page Layout Changes for Product and Assortment](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_admin_page_layout_changes.htm&release=264.0.0&type=5)**  
    You can access advanced product and assortment by changing the page layouts for Product, Assortment, Assortment Product, and Store Assortment objects.
- **[Configure Add-Ons](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_admin_addons.htm&release=264.0.0&type=5)**  
    Configure the add-ons available for Consumer Goods Trade Promotion Management: Dashboards, Reports, and Batches.
- **[Enable the TPM Promotions Lightning Page](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_enable_tpm_promotions_flexipage.htm&release=264.0.0&type=5)**  
    Follow these steps to set up and enable the Promotions Lightning page.
- **[Configure Trade Promotion Management](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_configure_trade_promotion_management.htm&release=264.0.0&type=5)**  
    Configure these settings for Trade Promotion Management.
- **[Schedule Server Processes](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_schedule_server_process.htm&release=264.0.0&type=5)**  
    Run Apex batch classes from the Developer Console to process large-volume data changes, such as clearing unused attachments, transferring KPI sets, or running the TPM calculation chain.
- **[Schedule an Apex Class](https://help.salesforce.com/s/articleView?id=ind.tpm_task_schedule_server_process.htm&release=264.0.0&type=5)**  
    Run batch processes to perform various actions. Before you run the processes, ensure that you load the master data.
- **[Assign Custom Logo to the App](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_assign_logo_to_the_app.htm&release=264.0.0&type=5)**  
    After uploading your custom logo, assign the logo to the app.
- **[Existing Retail Customer Upgrading to Trade Promotion Management](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_existing_retail_customer_upgrading_to_tpm.htm&release=264.0.0&type=5)**  
    If you have an existing Retail Execution license and are moving to Trade Promotion Management, perform these steps.
- **[Update Metadata Wizard](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_update_metadata_wizard.htm&release=264.0.0&type=5)**  
    To ensure that the Brand field in the New Promotion page shows the picklist items, update the JSON structure of the NewPromotion metadata wizard record.
- **[Supported Languages](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_admin_supported_languages.htm&release=264.0.0&type=5)**  
    Trade Promotion Management uses two-character language codes instead of Salesforce's five-character locale codes. Use the mapping to find the correct locale file to upload from Static Resources.
- **[Learn About Migrating from Workflows to Flows](https://help.salesforce.com/s/articleView?id=ind.cg_tpm_migrate_workflows_to_flows.htm&release=264.0.0&type=5)**  
    If a workflow is active, check for its corresponding flow, deactivate the workflow, activate the equivalent flow, and test its behavior.
- **[Learn About Migrating from Process Builder to Flows](https://help.salesforce.com/s/articleView?id=ind.cg_tpm_process_builder_to_flow_migration.htm&release=264.0.0&type=5)**  
    Process builders are no longer included in the additional metadata static resource folder, instead they’re included in the managed package as flows.
- **[Enable Downloads](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_download_cbp.htm&release=264.0.0&type=5)**  
    Let your KAMs download data from your account plan P&L and customer business plan scenarios and share valuable insights across product hierarchy levels.
- **[Increase Manual Inputs for Account Plans](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_increase_manual_input.htm&release=264.0.0&type=5)**  
    By default, you can enter up to 5000 Manual Inputs for an account plan. However, if this limit isn’t sufficient, increase the limit for the manual input for account plans to 1,00,000.
- **[Change Process Orchestration For Push Promotions](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_change_process_orchestration.htm&release=264.0.0&type=5)**  
    Processes run during different times of the day. Change the process orchestration from batch processing to orchestration for the Push Promotion Process to ensure that the process, which is typically initiated during the day, gets completed faster.
- **[Error Messages and Validation Checks for 254](https://help.salesforce.com/s/articleView?id=ind.cg_tpm_error_messages_254.htm&release=264.0.0&type=5)**  
    Validation checks are triggered when users interact with the TPM application and when operations are performed via API integrations. Users can then take corrective actions in either the TPM application or the API.