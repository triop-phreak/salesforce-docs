---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7c08afac897e18c01873e7eaa893066a20100feed0c1cc7b2faffe295d9302f
title: Show the Category-Specific Position on Waitlist Participant Cards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_ls_show_category_specific_position_on_waitlist_participant_cards.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_ls_show_category_specific_position_on_waitlist_participant_cards.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0827879a54686467606c584d83db9a41557d7d22285fe14972f6374bc44856d7
description: Align waitlist participant cards with your business-specific service order by mapping a custom field to the card's sequence slot. When you map a custom field, the card header shows that field's value instead of the system-generated global index. For example, a participant who's first in line for a service category can appear fourth in the global sequence. Mapping a custom field to the sequence slot corrects this mismatch, and lobby greeters see the position that matches the actual call order. Previously, cards always showed a global sequential number that didn't reflect category-specific priority.
products:
  - Cross Cloud
release: "262"
---
# Show the Category-Specific Position on Waitlist Participant Cards

Align waitlist participant cards with your business-specific service order by mapping a custom field to the card's sequence slot. When you map a custom field, the card header shows that field's value instead of the system-generated global index. For example, a participant who's first in line for a service category can appear fourth in the global sequence. Mapping a custom field to the sequence slot corrects this mismatch, and lobby greeters see the position that matches the actual call order. Previously, cards always showed a global sequential number that didn't reflect category-specific priority.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions with Salesforce Scheduler enabled.

**How:** From Lightning App Builder, map a custom field to the **Custom Ordering Field** on the Lobby Management page. When you map a field, Lobby Management suppresses the standard sequence number prefix.

#### See Also

- [_Salesforce Help_: Customize the Lobby Management Page](https://help.salesforce.com/s/articleView?id=platform.ls_customize_lobby_management_page.htm&type=5&language=en_US)
- [_Salesforce Help_: Customize the Sequence Number on Waitlist Participant Cards](https://help.salesforce.com/s/articleView?id=platform.ls_customize_waitlist_participant_card_sequence.htm&type=5&language=en_US)