---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3611ee347fc807ea27f080b72003884091218fe79b3802b0fbaaf9b5a9e03db8
title: Running EPC Jobs for a New Installation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_running_vlocity_epc_jobs_for_a_new_installation_100824.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_running_vlocity_epc_jobs_for_a_new_installation_100824.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a270266daf6ab0bc4515ee8c26e6bdde0c417daee6e383ae1cb6c6bec388748
description: The EPC jobs set up the Enterprise Product Catalog Product Console object classes, default layouts, pricing variables, pricing plans, and bindings. The EPC jobs are available using the Vlocity CMT Administration tab.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Running EPC Jobs for a New Installation

The EPC jobs set up the Enterprise Product Catalog Product Console object classes, default layouts, pricing variables, pricing plans, and bindings. The EPC jobs are available using the Vlocity CMT Administration tab.

For more information about the individual jobs [Administration Jobs Reference for CME](https://help.salesforce.com/s/articleView?id=ind.comms_administration_jobs_for_industries_communications_media_and_energy.htm&language=en_US).

To run the EPC jobs:

1. Click the **All Tabs** button ![All Tabs button in Salesforce Classic.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_alltabsbutton.jpg) or the App Launcher ![App Launcher button in Lightning Experience.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_applauncher.jpg).
2. Click **Vlocity CMT Administration**.
3. Click **EPC Jobs**.
    
    You must run the jobs in the sequence in which they appear in the list.
4. Next to Install Default Vlocity Objects and Layouts job, click **Install**.
    
    The Install Default Objects and Layouts job uses a DataPack to install default Vlocity objects and layouts. A DataPack import begins. Click **Next** to import all Object Class, Object Layout, UI Facet, and UI Section objects.
    
    You can run this job at any time to import the newest data.
    
    Any Vlocity Product Console configurations will be overwritten.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    If you receive the error `Import Error: No Configuration Found: Object Class Migration` and you are using an org that uses deployed code, see [Resolving Import Errors](https://help.salesforce.com/s/articleView?id=ind.comms_resolving_import_errors.htm&language=en_US).
5. Next to Create Default Pricing Variables and Bindings job, click **Start**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    In Winter '18, when loyalty pricing is enabled, the Create Default Pricing Variables and Bindings job updates the loyalty pricing variable. If loyalty pricing is disabled, the Create Default Pricing Variables and Bindings job does not update the loyalty pricing variable.
6. Next to Install Default Pricing Plan Data, click **Install**.
    
    The Install Default Pricing Plan Data job uses a DataPack to install the default data for pricing plans and steps. Click **Next** to import the Default Pricing Plan and pricing plan steps.