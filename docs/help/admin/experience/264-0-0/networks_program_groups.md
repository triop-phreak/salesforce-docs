---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bfc0eb62ab7a6fc7891c15b5eb0e42662a5b0fcfc10fd2adc37a4069a464d507
title: Manage Channel Program Members with Sharing Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_program_groups.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_program_groups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5380600d2fc741b9d1cb12c898a5ca1680f337b0b10785582c72dc9f5fff097b
description: Use sharing groups to manage Channel Program members. When new partner users join a team, you can add them to a Channel Program Member group. You can also move partner users to another group when they are promoted, demoted, or transitioned to a different area of expertise.
products:
  - Experiences
release: "264"
---
# Manage Channel Program Members with Sharing Groups

Use sharing groups to manage Channel Program members. When new partner users join a team, you can add them to a Channel Program Member group. You can also move partner users to another group when they are promoted, demoted, or transitioned to a different area of expertise.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

You can also use Channel Program Member sharing groups to manage access to resources within levels, such as public queues, list views, sharing rules, and folders.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Deleting a partner account that was added as a channel program member, deletes the associated channel program member. Undeleting the partner account brings back the account and the channel program member, but the account is no longer enabled as a partner account.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_tip.png)

Tip Org-wide defaults and field-level security control data access for partner users in channel groups. Set organization-wide default to **Private** on Channel Program Level and Channel Program Member objects. Grant each partner user access to their level and member records to ensure that they have visibility into their accounts and opportunities.