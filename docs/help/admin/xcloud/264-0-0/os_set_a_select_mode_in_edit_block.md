---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33017b51cadc0144e14a9c4c76fb2f7a261b895735e5959d6f018d0d9292a991
title: Set a Select Mode in Edit Block (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_set_a_select_mode_in_edit_block.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_set_a_select_mode_in_edit_block.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83d0e0f80c9a4542f6393ab76bf2c3a6c9905f1671fa1e111b921c1a1e630c63
description: For the managed package runtime, select modes enable users to change an Edit Block entry's boolean value in the data JSON by clicking on Edit Block entries.
products:
  - Omnistudio
release: "264"
---
# Set a Select Mode in Edit Block (Managed Package)

For the managed package runtime, select modes enable users to change an Edit Block entry's boolean value in the data JSON by clicking on Edit Block entries.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Select Mode is only available for Cards, LongCards, and Table.

1. Add a Checkbox element into the Edit Block and name the element. For example, Element Name = PaidInFull.
2. (Optional) Hide the element from the Edit Block by clicking **Edit as JSON**, and setting Hide equal to true.
3. In the Edit Block, set **Select Mode** equal to **Single** or **Multi**.
4. Enter the Checkbox element name in the **Checkbox Element Name** field.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/owc_editblock_select_mode.png)
5. Preview the Omniscript, create Edit Block entries, and select the entries.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/owc_editblock_selection.png)
6. Click **{ Data }** to open the data panel and view the boolean values for the Edit Block entry.