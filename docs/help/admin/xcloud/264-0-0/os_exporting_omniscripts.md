---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d76fdf552d7344fbc5585ed0319b4150606a5d46629e5cc96b816809d4a207dc
title: Exporting Omniscripts (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_exporting_omniscripts.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_exporting_omniscripts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7dfa5e43f7712876215afc18009257e286851dc2b1cd5acddaf22528684eb5fa
description: For the managed package runtime, Omniscripts can be exported using the new Data Pack feature. This allows you to move Omniscripts from one environment to another.
products:
  - Omnistudio
release: "264"
---
# Exporting Omniscripts (Managed Package)

For the managed package runtime, Omniscripts can be exported using the new Data Pack feature. This allows you to move Omniscripts from one environment to another.

For more information about importing. JSON export files into another environment, see 

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

[Importing Omniscripts (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_importing_omniscripts.htm&release=264.0.0&type=5 "For the managed package runtime, starting with Spring 2016, Omniscripts can be imported using the Data Pack feature. This allows you to move Omniscripts from one environment to another.").

1. From the Omniscript Designer tab, use the disclosure arrows to expand the Omniscript.
2. Locate the version of Omniscript you want to export and click the arrow icon. This icon is visible for expanded Omniscripts to the right the Active column.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/os_export.png)
3. Click **Export** to load the Data Pack Export module.
4. Review the Export Elements and select all of the elements to export and click **Next**.
5. Review all of the Export Elements selected and click **Next**.
6. Give the Export a file name and click **Done**.
7. The Omniscript saves as a .JSON file to your browser's default downloads folder.