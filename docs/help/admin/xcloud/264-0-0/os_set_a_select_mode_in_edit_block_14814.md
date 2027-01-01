---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3dfae3985a729f497cb28cfc0a39ab1191ddbfbf5617817fd4705dae6b413424
title: Set a Select Mode in Edit Block
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_set_a_select_mode_in_edit_block_14814.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_set_a_select_mode_in_edit_block_14814.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03d93742d8f81005d4c42f7ce55db69762bb507e0827ef791931c62b1314daa1
description: Select modes enable users to change an Edit Block entry's boolean value in the data JSON by clicking on Edit Block entries.
products:
  - Omnistudio
release: "264"
---
# Set a Select Mode in Edit Block

Select modes enable users to change an Edit Block entry's boolean value in the data JSON by clicking on Edit Block entries.

Select Mode is only available for Cards, LongCards, and Table.

1. Add a Checkbox element into the Edit Block and name the element.
    
    For example, Element Name = PaidInFull.
2. Hide the element from the Edit Block by clicking **Edit as JSON**, and setting Hide equal to true.
3. In the Edit Block, set **Select Mode** equal to **Single** or **Multi**.
4. Enter the Checkbox element name in the **Checkbox Element Name** field.
5. Preview the Omniscript, create Edit Block entries, and select the entries.
6. Click **{ Data }** to open the data panel and view the boolean values for the Edit Block entry.