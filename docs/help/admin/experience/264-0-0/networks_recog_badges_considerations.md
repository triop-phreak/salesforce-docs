---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d12e0f760a79d3eb564e078e34d905e52d517231bba91b479c7dbe75492bb7dc
title: Recognition Badges Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_recog_badges_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_recog_badges_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5db38b4f70fee34ecb9bbcbaa810e8e430b1ec2a36581732e10021d15f9c702d
description: While Recognition Badges are a great way to keep your members involved in your site, keep a few things in mind when you use them.
products:
  - Experiences
release: "264"
---
# Recognition Badges Limitations

While Recognition Badges are a great way to keep your members involved in your site, keep a few things in mind when you use them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions.</td></tr></tbody></table>

- Chatter must be enabled for your site.
- It’s currently not possible for users with a Customer Community or Customer Community Login license to assign a private badge. Only internal users or users with the following licenses, and with the **Assign Recognition Badges in Experience Builder Sites** permission, can assign a private badge:
    - Customer Community Plus
    - Customer Community Plus Login
    - Partner Community
    - Partner Community Login
- Users with the following licenses can see the badges that they’ve received, but **not** assign badges:
    - Customer Portal User
    - High Volume Customer Portal
    - Internal Portal User
    - Standard Partner
- Badges aren’t translated. The badge name and description are the same regardless of which language the member is using.
- “Review” moderation rules aren’t enforced for badges comments. To help prevent unwanted keywords from appearing in your site, add your list of words to “block” or “replace” rules.
- Past activity, such as comments or likes, isn’t counted when you create a mission.