---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24801ac3d31b2ba32aa397773ce6223358cb6c75643bc46faa80cea6de18f62e
title: Connect a Data Extension for Decision Splits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_connect_data_extensions_for_decision_split_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_connect_data_extensions_for_decision_split_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d82b874bc8e82eae5e8974140dd6d741ac629f8e18cdc20665925294148c1ff7
description: To use data that isn’t in the entry source or that changes in a Decision Split in Journey Builder, follow these steps to link a data extension in Contact Builder.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Connect a Data Extension for Decision Splits

To use data that isn’t in the entry source or that changes in a Decision Split in Journey Builder, follow these steps to link a data extension in Contact Builder.

To learn more about how and when to use contact or journey data in a Decision Split, see [Journey and Contact Data in Decision Splits](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_journey_contact_data_decision_splits.htm&language=en_US).

1. Navigate to Contact Builder.
2. On the Data Designer tab, click **Create Attribute Group**.
3. Name the group Prioritization.
4. Click **Link Data Extensions**.
5. Select the data extension you want to link.
6. Set the data extension to match your data requirements. For example, link Contact Key from "Customer Data" to "Subscriberkey" from your data extension.
7. Click **Journey Builder Contacts**.
8. Set the data relationship to match your data requirements.
    
    For more information, see [Use Linked Data Extensions in Journey Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_data_relationships.htm&language=en_US).
9. Save your changes.
10. Click the link tab next to the new attribute set.
11. In the Select Data Extension section, navigate to Journey Builder Prioritization.
12. Click **Journey Builder Prioritization**.
13. In the Journey Builder Contacts section, click **SubscriberKey**.
14. In the Journey Builder Prioritization section, click **SubscriberKey**.
15. Save your work.

- **[Prioritization Example: Update Entry Event](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_update_entry_events.htm&release=264.0.0&type=5)**  
    In this decision split prioritization example, Journey Builder updates the entry events for a post-purchase confirmation and follow-up journey.
- **[Prioritization Example: Update the Abandoned Cart Journey](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_update_the_abandoned_cart_journey.htm&release=264.0.0&type=5)**  
    In this decision split prioritization example, Journey Builder updates the entry events for an abandoned cart journey.
- **[Prioritization Example: Update the Re-engagement Journey](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_update_the_re_engagement_journey.htm&release=264.0.0&type=5)**  
    In this decision split prioritization example, Journey Builder updates the entry events for a re-engagement journey.

#### See Also

- [Configure a Decision Split](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_use_decision_splits.htm&release=264.0.0&type=5 "The Decision Split activity in Journey Builder evaluates contact journey data, then sends each contact down a path based on the filter criteria you set. The paths in a decision split are evaluated in succession from top to bottom. Contacts who meet more than one set of criteria for a path follow the path they qualify for first. Contacts that don’t meet conditions to follow one of the paths you configure follow the Remainder path.")
- [Journey and Contact Data](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_journey_contact_data.htm&release=264.0.0&type=5 "Journey data preserves the state of a contact's data at the moment an entry event fires, facilitating the use of that data throughout a journey. Contact data captures the data values in the event source data extension at the time when Journey Builder evaluates it. Both are uniquely useful in journey creation.")