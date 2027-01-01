---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8b57c4babbc54928f95cfcee2660418bc2db9335d00d007e6dbeb930cc6dab5
title: Hide the userProfile Node in Omniscript Preview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_hide_the_userprofile_node_in_preview.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_hide_the_userprofile_node_in_preview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b5169e35f46db9ed8ef1d22286cd2ecfee6987f6a8007b77fbd5d67e5468671
description: To improve the performance of Omniscript previews, you can hide the userProfile node. This helps previews load faster, especially for larger Omniscripts.
products:
  - Omnistudio
release: "264"
---
# Hide the userProfile Node in Omniscript Preview

To improve the performance of Omniscript previews, you can hide the userProfile node. This helps previews load faster, especially for larger Omniscripts.

1. In Salesforce Setup, type Omni Interaction Configuration in the Quick Find box and then click **Omni Interaction Configuration**.
2. Click **New Omni Interaction Configuration**.
3. In the Label field, type SkipUserProfileOnOSLoad.
4. In the Value field, type true.
5. Save.