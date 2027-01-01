---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a825795d9fd8bbd2e422a5ba141f79a1df6c8a67ae0be6482642653904bfa505
title: Running EPC Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_running_epc_jobs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_running_epc_jobs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: badc89c1ffd7a60ae3f3b4b88acd8026bd638de4e3d3cb4ecfdd1e747f0e6d41
description: The Vlocity EPC jobs set up the Vlocity Product Console object classes, default layouts, pricing variables, pricing plans, and bindings.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Running EPC Jobs

The Vlocity EPC jobs set up the Vlocity Product Console object classes, default layouts, pricing variables, pricing plans, and bindings.

Run the Vlocity EPC jobs when upgrading from one version of Salesforce Industries Communications, Media, and Energy to another.

The Vlocity EPC jobs are available from the Vlocity CMT Administration tab.

To go to Vlocity CMT Administration EPC jobs:

1. Click the **All Tabs** button ![All Tabs button in Salesforce Classic.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_alltabsbutton.jpg), or click the App Launcher ![App Launcher button in Lightning Experience.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_applauncher.jpg) and then click the **Vlocity CME Admin** app.
2. Click **Vlocity CMT Administration**.
3. Under Admin Console, click **EPC Jobs**.
4. Next to the EPC job that you want to run, click **Start**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    The Create Object Classes and Create Default Layouts batch jobs have been deprecated. Do not run them.

- **[CME EPC Jobs Fresh Install vs. Upgrade](https://help.salesforce.com/s/articleView?id=ind.comms_cme_epc_jobs_fresh_install_vs__upgrade.htm&release=264.0.0&type=5)**  
    The EPC jobs set up the shared catalog Product Console object classes, default layouts, pricing variables, pricing plans, and bindings. The EPC jobs are available using the Vlocity CMT Administration tab.
- **[Create Default Contextual Adjustment Data](https://help.salesforce.com/s/articleView?id=ind.comms_create_default_contextual_adjustment_data.htm&release=264.0.0&type=5)**  
    This job creates default contextual adjustment data, and should only be run if the user wants to control manual adjustments using virtual context rules. Virtual context rules mean there is no physical representation of adjustment data. It is virtual.
- **[Create Default Contextual Adjustment Data — Steps](https://help.salesforce.com/s/articleView?id=ind.comms_create_default_contextual_adjustment_data___steps.htm&release=264.0.0&type=5)**  
    This job creates default contextual adjustment data, and should only be run if the user wants to control manual adjustments using virtual context rules. Virtual context rules mean there is no physical representation of adjustment data. It is virtual.
- **[Create Default Pricing Variables and Bindings](https://help.salesforce.com/s/articleView?id=ind.comms_create_default_pricing_variables_and_bindings.htm&release=264.0.0&type=5)**  
    This job creates default pricing variables and bindings in a fresh installation or an upgraded org.
- **[Delete Default Objects and Layouts](https://help.salesforce.com/s/articleView?id=ind.comms_delete_default_objects_and_layouts.htm&release=264.0.0&type=5)**  
    This job deletes the layouts that the Install Default Vlocity Objects and Layouts job creates.
- **[Create Default Time Policy](https://help.salesforce.com/s/articleView?id=ind.comms_create_default_time_policy.htm&release=264.0.0&type=5)**  
    This job will create a default time policy with start policy as purchase date and end policy as end of plan duration.
- **[Generate Global Keys](https://help.salesforce.com/s/articleView?id=ind.comms_generate_global_keys.htm&release=264.0.0&type=5)**  
    This job creates any missing global keys and assigns them to the correct records.
- **[Install DataPack for Product Report](https://help.salesforce.com/s/articleView?id=ind.comms_install_datapack_for_product_report.htm&release=264.0.0&type=5)**  
    This section applies to customers who are using OmniStudio for Vlocity from the CME package or OmniStudio Standard with Managed package runtime turned on and Omnistudio Metadata API turned off.
- **[Install Default Pricing Plan Data](https://help.salesforce.com/s/articleView?id=ind.comms_install_default_pricing_plan_data.htm&release=264.0.0&type=5)**  
    This job installs the Vlocity default Pricing Plan DataPack.
- **[Install Default Vlocity Objects and Layouts](https://help.salesforce.com/s/articleView?id=ind.comms_install_default_vlocity_objects_and_layouts.htm&release=264.0.0&type=5)**  
    This job installs or restores the default Vlocity objects and layout for object classes, including:
- **[Attribute Override Batch Job](https://help.salesforce.com/s/articleView?id=ind.comms_attribute_override_batch_job.htm&release=264.0.0&type=5)**  
    This job populates OverrideContext field values when you override the AttributeAssignment Salesforce object. This job also helps the IDX migration tool identify matching records from a source org to a destination org when you migrate datapacks.
- **[Generate Compile Matrix Data](https://help.salesforce.com/s/articleView?id=ind.comms_epc_generate_compile_matrix_data.htm&release=264.0.0&type=5)**  
    Generate Compile Matrix Data job is an asynchronous batch job that populates compiled matrix data for the core attribute-based pricing setup.
- **[Generate Compile Data](https://help.salesforce.com/s/articleView?id=ind.comms_epc_generate_compile_data.htm&release=264.0.0&type=5)**  
    ​The Generate EPC Compile Data job caches the product information, such as product structure, cardinality, rules, attributes, and pricing. Compiled Data is a snapshot of the cacheable definitions as of when the job was invoked.