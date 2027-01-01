---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 287a81b965b301c00279058b5e38495ddbc47f17b8db01e49b937b4e02e3d7c2
title: Define Exit Criteria
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_define_exit_criteria.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_define_exit_criteria.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d8542e9b0bd3e41b7c16716f02ebf02ccdf26370a318a83703454f5cff9b2be2
description: Set exit criteria in Journey Builder to remove Marketing Cloud Engagement contacts that the journey is no longer relevant to.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Define Exit Criteria

Set exit criteria in Journey Builder to remove Marketing Cloud Engagement contacts that the journey is no longer relevant to.

1. Click ![the Exit Criteria icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/mc_journeys_and_automations/images/mc_jb_Exit_Criteria_icon_updated.png).
2. Name and, if necessary, describe the exit criteria.
3. To define which contacts exit the journey, apply a filter on contact data attributes.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_tip.png)
    
    Tip Use fewer than 20 filter criteria for optimal journey performance.
4. To view your filter criteria in a text string form for simple validation, click **Filter Text**.
5. Finish and save the exit criteria.
    1. To remove currently defined exit criteria, click **Remove this Exit Criteria** when the journey is in Draft mode.
6. Activate your journey.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)
    
    Note Contacts are removed based on the first filter criteria matched, even if they meet multiple filters.

When a contact meets any of the exit filter criteria upon leaving a wait activity, the contact is removed from the journey.