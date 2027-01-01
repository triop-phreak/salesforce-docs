---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bbbdac5c323b210e841edcdc1c9faf75066afabb294f441cf7cf1e4cbeaf6333
title: People Recommendations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_people_recommendations.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_people_recommendations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7932d48b8c48703bdf83c79c6937b52c6c23dae8fd5cd220887e3e206bb861f1
description: Chatter recommends people for you to follow based on similar interests.
products:
  - Experiences
release: "264"
---
# People Recommendations

Chatter recommends people for you to follow based on similar interests.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Chatter recommends people who:

- Follow the same people as you.
- Are in your management hierarchy, such as your manager, people who report to your manager, and people who report to you.
    
    Salesforce uses the Manager field on your personal information page to determine these recommendations. If this field is blank, Chatter doesn't recommend people based on your management hierarchy. Only your Salesforce administrator can edit the Manager field.
- Are popular, which means they have many followers.
- Are new to Chatter.
- Are interested in the same records as you. For example, someone who has looked at or edited an account that you've recently viewed.
- Are followed by the people who follow the same people as you. For example, let’s say you follow Madison Rigsby. Many people who follow Madison also follow Suzanne Powell, so Chatter recommends Suzanne to you.

To see an expanded list of your recommendations, click **More** in the Recommendations section. If no recommendations appear, then you're already following all the recommended people.

#### See Also

- [Chatter Profile Overview](https://help.salesforce.com/s/articleView?id=experience.collab_profile_overview.htm&release=264.0.0&type=5 "Customize your personal Chatter profile. Add a photo and information about yourself so others can learn more about you.")