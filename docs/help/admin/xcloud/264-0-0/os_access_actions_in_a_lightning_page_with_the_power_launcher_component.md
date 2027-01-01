---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f14f75d187672d0635aba0cd851f3fd7f9d4302854cabac3734ccaec0df796c
title: Access Actions in a Lightning Page with the Power Launcher Component (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_access_actions_in_a_lightning_page_with_the_power_launcher_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_access_actions_in_a_lightning_page_with_the_power_launcher_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 320704714055e0232229cc4d2d7508cfba588718531698622a02e27dfcdb2939
description: For the managed package runtime, access all the available Actions in a Lightning Page using the Power Launcher component's typeahead functionality. Enable Lightning Record Pages and Lightning App Pages to use the Power Launcher component by adding the Power Launcher Lightning Web Component to a Lightning Page.
products:
  - Omnistudio
release: "264"
---
# Access Actions in a Lightning Page with the Power Launcher Component (Managed Package)

For the managed package runtime, access all the available Actions in a Lightning Page using the Power Launcher component's typeahead functionality. Enable Lightning Record Pages and Lightning App Pages to use the Power Launcher component by adding the Power Launcher Lightning Web Component to a Lightning Page.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Navigate to the Lightning Page, and open the Lightning App Builder.
2. In the Lightning Components search field, enter powerLauncher.
    
    ![Power Launcher component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/power_launcher_lc_search.png)
3. Drag the **powerLauncher** component into the Lightning Page.
4. If you are editing a Record Lightning Page, the powerLauncher component automatically populates the **Record Id** property with {RecordId}. The {RecordId} pulls in the Record Id from the Record Page. If you are not editing a Lightning Page that does not have a Record on it, ensure that the **RecordId** property is blank. When the RecordId property is blank, all available actions appear in the Power Launcher.
    
    ![Power Launcher record Id](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/power_launcher_record_id.png)
5. Click **Save**, and click **Back** to preview the page.
6. Click on the Power Launcher's search field, or press Command + K, to open the Power Launcher, and begin typing to view the actions available to the Lightning Page.
    
    ![Power Launcher search](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/power_launcher_search.png)