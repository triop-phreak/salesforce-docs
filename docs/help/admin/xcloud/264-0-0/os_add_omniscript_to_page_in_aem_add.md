---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eba0235de086342fe5a100813570fabb53c36a8bb0b59f533f563c6d017601ce
title: Add an Omniscript Component to an Adobe Experience Manager Page (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_add_omniscript_to_page_in_aem_add.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_add_omniscript_to_page_in_aem_add.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13bdd26179f53b1558355741acef5296e40331aaa50974d8e4de8a856c9fcc3e
description: For the managed package runtime, after ceating the Adobe Experience Manager (AEM) page, add the Omniscript component to the page.
products:
  - Omnistudio
release: "264"
---
# Add an Omniscript Component to an Adobe Experience Manager Page (Managed Package)

For the managed package runtime, after ceating the Adobe Experience Manager (AEM) page, add the Omniscript component to the page.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. From the AEM page, change the mode from **Design** back to **Edit**.
2. Once in **Edit** mode, click on **Drag Components Here**, and click the **\+** icon.
3. Connect the page to Salesforce by selecting the **Salesforce Cloud Services Authentication** component.
4. Configure the new component by selecting the component, and clicking on the configuration icon.
5. In the **Edit Dialog** modal, click the **Configuration** field, select the name of your Connected App, enter a **Salesforce Namespace Override**, and click **Save**.
6. (Optional) Add a proxy in the Proxy URL field.
7. To add an Omniscript component, click on **Drag Components Here**, click the **\+** icon, and select **Omniscript Universal**.
8. Configure the Omniscript Universal component by selecting the component, and clicking on the configuration icon.
9. For the path, enter the query and path you use for your active Omniscript with the following exception:
    
    If merge indicators are included, e.g., `{0}`, remove them or replace them with hardcoded values.
10. (Optional) Apply Newport styling by adding the parameter layout=Newport to the path.
11. Save the configuration and view the Omniscript in the component to ensure the connection was successful.