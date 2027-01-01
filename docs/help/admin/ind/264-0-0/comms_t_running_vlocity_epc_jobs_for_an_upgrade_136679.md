---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2b0070f96cc2d3feaa6b86c41183704079b352753f99a1e6b0ec76c01d99063
title: Running Vlocity EPC Jobs for an Upgrade
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_running_vlocity_epc_jobs_for_an_upgrade_136679.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_running_vlocity_epc_jobs_for_an_upgrade_136679.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e87cb02a643d871814c04f4bc9b01e2f61cf3fed0097b15800d984f7af7a3ca3
description: The Vlocity EPC jobs set up the Vlocity Product Console object classes, default layouts, pricing variables, pricing plans, and bindings.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Running Vlocity EPC Jobs for an Upgrade

The Vlocity EPC jobs set up the Vlocity Product Console object classes, default layouts, pricing variables, pricing plans, and bindings.

The Vlocity EPC jobs are available from the Vlocity CMT Administration tab.

To run the Vlocity EPC jobs when upgrading from one version of ​Salesforce Industries Communications, Media, and Energy to another:

1. Go to the Vlocity CMT Administration tab.
    
    **App Launcher****All Tabs****Vlocity CMT Administration**
    
    ![Vlocity CMT Administration page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_cmtadmininstrationtab.jpg)
2. Click **EPC Jobs**.
    
    You must run the jobs in the sequence in which they appear on the **EPC Jobs** page.
3. Because global pricing elements have been deprecated in ​Salesforce Industries Communications, Media, and Energy Winter ‘18, you must delete the facet for Global Pricing Elements in the Price List object layout.
    
    To delete the facet for Global Pricing Elements:
    
    - In Vlocity Product Console, in the **Metadata** list, click **Object**.
    - Search for Price List.
    - Next to Price List Object, click **Edit**.
    - On the **Price List Object** page, click **Layout Management**.
    - Scroll to Global Pricing Elements and click **Delete**.
4. If you have made any customizations to the default layouts, facets, or sections in Vlocity Product Console, completing this step overwrites all customizations. If you choose to overwrite your customizations, you must re-apply them in your org.
    
    Next to Delete Default Object Layouts, click **Start**.
5. Next to Install Default Vlocity Objects and Layouts job, click **Install**.
    
    The Install Default Objects and Layouts job uses a DataPack to install default Vlocity objects and layouts. A DataPack import begins. Click **Next** to import all Object Class, Object Layout, UI Facet, and UI Section objects.
    
    You can run this job at any time to import the newest data.
    
    In ​Salesforce Industries Communications, Media, and Energy Summer '18, the Install Default Vlocity Objects and Layouts job includes changes to support attribute-based pricing.
6. Next to the **Create Default Pricing Variables and Bindings** job, click **Start**.
    
    If you created default pricing variables and bindings in previous versions, you must re-create them.
7. Next to **Install Default Pricing Plan Data**, click **Install**.
    
    This job installs the default data for pricing plans and steps. Click **Next** to import the Default Pricing Plan and pricing plan steps.
    
    You only need to run the Install Default Pricing Plan Data job if you weren't using pricing plans in an earlier ​Salesforce Industries Communications, Media, and Energy release.