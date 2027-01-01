---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7c3c7386f2889360d76eb8abe74fcaaffae766965d632a39eeef1263aa066ea
title: Compare Omniscript and Integration Procedure Versions (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_compare_omniscript_and_integration_procedure_versions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_compare_omniscript_and_integration_procedure_versions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01f87a2381dfb3571405517e60baf9e80778a7fffe5d7684542f1b503ac982ab
description: For the managed package runtime, the Version Compare dashboard lets you compare two versions of an Omniscript or Integration Procedure in the same Source or Target org.
products:
  - Omnistudio
release: "264"
---
# Compare Omniscript and Integration Procedure Versions (Managed Package)

For the managed package runtime, the Version Compare dashboard lets you compare two versions of an Omniscript or Integration Procedure in the same Source or Target org.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Click the List Panel icon in the upper left corner, ![The List Panel icon, which looks like three stacked horizontal lines.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/dxlistpanelicon.png).
2. Click **Version Compare**.
3. Select a **Data Source** from the drop-down list. Orgs configured in any project are listed.
    
    Data is downloaded immediately. For large orgs, this can take some time.
4. Select a **Component Type**, either **Omniscript** or **IntegrationProcedure**, from the drop-down list.
5. Select a **Component** from the drop-down list.
6. Select a **Base Version** and a **Target Version**.
    
    ![On the Version Compare page, the Data Source is Daily Workspace, the Component Type is IntegrationProcedure, the Component is Documentation\_LoopBlock, the Base Version is 1, and the Target Version is 3.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/vdxversioncomparecontrols.png)
7. Click **Find Differences**.
8. Click **View Source** to see additional details about the differences. To delete a component from the target version, click **Discard All**.