---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d669072c0aaee30fbadd19f6d7dd40e98c9a518df576b9476cb00a53e6489e9
title: Set up Timeline
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_set_up_timeline.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_set_up_timeline.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad7d1f33458881d9c8b241ee78e3351c1bc4342b2d7617a1086594a8667bb06e
description: Place the timeline component on the Account page so that it renders at runtime.
products:
  - Energy and Utilities
release: "264"
---
# Set up Timeline

Place the timeline component on the Account page so that it renders at runtime.

A timeline lets users see data from objects as a sequence of events happening over time. You determine what information shows on the timeline by choosing the base (or primary) object and the related objects.

To learn more about Timeline, visit [View Events Using Timeline in Salesforce](https://help.salesforce.com/s/articleView?id=ind.timeline.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Lightning App, and then select **Lightning App Builder**.
2. Click **Account\_Utility\_Console\_LEX\_Page**.
3. Click **Edit**.
4. From the standard Components section, drag the **Timeline** component to the Account page.
5. In Timeline Configurations, click **Select**.
6. Move **Customer Story** or **Benefit Disbursements Timeline** from the Available column to the Selected column, and then click **OK**.
7. Save your changes.