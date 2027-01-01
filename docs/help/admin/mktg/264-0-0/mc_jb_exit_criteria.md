---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c4b62a11c0a75fa9b3fda9d4dd49baf8e508282eb718fe9fad5b401514c3d28
title: Exit Criteria
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_exit_criteria.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_exit_criteria.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6db00affa750c01358c8587eb1ab21f7ebe678f0eeecbdc336b1fecc3d205e3
description: Create a simple or complex contact filter in Journey Builder to remove contacts from a journey.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Exit Criteria

Create a simple or complex contact filter in Journey Builder to remove contacts from a journey.

Exit criteria can remove customers who no longer fit the journey's purpose or for whom the journey's content is no longer relevant. The goal is your journey’s destination. Marketers use goals to define the journey's purpose and measure how many customers meet the milestone. Marketers use exit criteria to remove customers who don't fit the journey’s purpose anymore. In this way, using goals with exit criteria makes all statistics more meaningful. Use goals to track achievement metrics rather than to remove contacts from a journey, and use exit criteria to remove contacts.

## Exit Scenarios

Here are three ways you can configure a welcome series with three messages and a call to action to encourage customers to download your mobile app.

- Set a Goal that removes a contact after they download the mobile app regardless of where they are in the journey. These contacts are counted as achieving the goal.
- Contacts can receive all the messages and complete the journey but never download the mobile app. They would exit the journey in the time allotted with the Exit activity on the journey canvas and wouldn’t be counted as achieving the goal.
- Exit Criteria could use subscription data to remove a contact from the journey when they unsubscribe from your email marketing program.

For an abandoned cart campaign with a single email and 72-hour wait after the message, you could configure exits in this way.

- The goal would track if customers bought an item out of their cart and exit them from the journey.
- If customers don’t buy an item within the 72-hour window, they exit the journey and aren’t counted as part of goal achievement.
- Exit criteria could be used to exit customers from the journey when they remove the items from their cart.

## Considerations

- Contacts that are removed via exit criteria are logged, and the count of contacts removed from the current version is visible. All contacts removed from a journey are visible in the Health Stats panel on a running journey.
- Exit criteria can be defined differently for each version of a journey.
- Journey Builder evaluates exit criteria for each contact in the journey when their time in each wait activity expires.
- If you have both Goals and Exit Criteria configured, Goals are processed before Exit Criteria.
- When choosing 1:M, evaluation can't be completed and the termination condition can't be used.