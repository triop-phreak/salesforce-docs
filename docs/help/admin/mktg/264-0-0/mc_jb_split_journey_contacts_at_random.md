---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9bfc708feafa349b7bbc0fbd27669facaa398f16b63a99b57b4c399a204eccaa
title: Configure a Random Split
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_split_journey_contacts_at_random.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_split_journey_contacts_at_random.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cae1199d8a7e0b6e23131005a3fbf7f330ebafb05922aaaf0096b3ea4476f04e
description: Journey Builder’s Random Split activity divides contacts in the journey into random groups. Contacts are grouped in up to 10 configurable paths that you create. As each contact reaches the activity, the contact is assigned a path at random based on the distribution that you select.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Configure a Random Split

Journey Builder’s Random Split activity divides contacts in the journey into random groups. Contacts are grouped in up to 10 configurable paths that you create. As each contact reaches the activity, the contact is assigned a path at random based on the distribution that you select.

Each path is populated randomly, so its distribution of contacts often doesn’t match the configured percentage exactly. As contacts proceed through the activity, each path’s population gradually comes closer to its configured distribution percentage.

1. Drag the random split activity onto the journey canvas.
2. Add up to 10 paths.
    
    By default, the activity shows two paths.
3. Use the slider to set the contact distribution percentage for each path.
    
    To ensure that the sum of all paths equals 100, Journey Builder adjusts the values that you enter.
4. Click **Done**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_example.png)

Example

To test new creative content in Northern Trail Outfitters’ (NTO) email messaging, a marketer adds a random split activity with three paths to a journey. The marketer sets up two paths to use as test groups and sets distribution for the first path at 20%. This path includes an email activity with the new creative content. The remaining 80% of contacts follow the second path, which includes an email activity with existing content.

When a contact reaches the random split activity, that contact has a 20% chance of being assigned to one of the 10% paths. The same contact has an 80% chance of following the remainder path. After numerous contacts enter the journey, the marketer uses journey analytics to understand which path contains creative content that drives greater sales.