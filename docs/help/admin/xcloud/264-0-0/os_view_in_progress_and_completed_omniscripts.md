---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13af985e99960fece72122d4423928ff42e1f464a31bde7dc37d92a18b93d8da
title: View In-Progress and Completed Omniscripts (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_view_in_progress_and_completed_omniscripts.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_view_in_progress_and_completed_omniscripts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d7dae079a5ea0766e01db6eedf6940664ccf5840d32e489c4585b44c231fa23
description: For the managed package runtime, enable users to view in-progress Omniscripts that have been saved for later by using Visualforce pages and the Vlocity Omniscript Workbench.
products:
  - Omnistudio
release: "264"
---
# View In-Progress and Completed Omniscripts (Managed Package)

For the managed package runtime, enable users to view in-progress Omniscripts that have been saved for later by using Visualforce pages and the Vlocity Omniscript Workbench.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Use prebuilt Visualforce pages for Accounts and Contacts, create custom Visualforce pages for additional records, or view all records in the Vlocity Omniscript Workbench.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

If an Omniscript launches from the context of a Contact or Account record, you can view all in progress or completed Omniscripts for that specific Account or Contact under the **Customer Story** section.

## Display Saved Omniscript Instances for Accounts and Contacts

Add the provided **OmniScriptInstanceAccountPage** Visualforce page to the **Account layout** or the **OmniScriptInstanceContactPage** to the **Contact layout**.

- **[Display Saved Omniscript Instances on ObjectRecord Pages (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_display_saved_omniscript_instances_on_objectrecord_pages.htm&release=264.0.0&type=5)**  
    For the managed package runtime, display saved Omniscript instances on an object record page by creating a Visualforce page and adding the component to the object's layout.
- **[View All Saved Omniscript Instances (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_view_all_saved_omniscript_instances.htm&release=264.0.0&type=5)**  
    For the managed package runtime, view all Saved Omniscript instances by opening the Vlocity Omniscript Workbench.