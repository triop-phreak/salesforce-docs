---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d19e8bd207e57177ac3d2b829bb3ebf9864c215d568e5902efa70b43472d370
title: Turn Off the Scale Cache
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_turn_off_the_scale_cache_55140.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_turn_off_the_scale_cache_55140.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e98c08db3bed474861f5aeb380334daece8f060d5cfade6f0c529b29f01e405a
description: Turn off the Scale Cache globally when working with sensitive or user-specific data. This prevents such data from being cached and ensures real-time access control and data accuracy.
products:
  - Omnistudio
release: "264"
---
# Turn Off the Scale Cache

Turn off the Scale Cache globally when working with sensitive or user-specific data. This prevents such data from being cached and ensures real-time access control and data accuracy.

To turn off the Scale Cache that Omnistudio Data Mappers and Integration Procedures use, go to Setup and add the TurnOffScaleCache setting to the Omni Interaction Configuration.

1. Go to Setup.
2. In the **Quick Find** box, type omni, then select **Omni Interaction Configuration**.
3. Click **New Omni Interaction Configuration**.
4. In the **Label** field, type TurnOffScaleCache.
5. In the **Value** field, type true.
6. Click **Save**.