---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0bb6da6ca77e831cb3deaaa1e5a33a1a9d34cb0cf3904d49dba2871d58454cd3
title: Share Business Units
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_working_bus_units.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_working_bus_units.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a262aed981b36886d2beb694cfe27d246d4dc6b2b9854379ce3f4438da1ec582
description: Use sharing rules to manage business unit access per user, or allow all Marketing Cloud Engagement distributed marketing business users to access content from any added business unit.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Share Business Units

Use sharing rules to manage business unit access per user, or allow all Marketing Cloud Engagement distributed marketing business users to access content from any added business unit.

To set business unit access using any sharing model other than public read/write:

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_note.png)

Note Make the Distributed Marketing Business Units object public read/write to allow all distributed marketing users to access any journeys from any business unit.

1. In Salesforce, navigate to **Setup**.
2. Under **Security**, select **Sharing Settings**.
3. Under **Organization-Wide Defaults**, select **Edit**.
4. For Marketing Cloud Engagement Business Unit, change **Default Internal Access** to **Private**.
5. Select **Save**.
6. Determine and implement a sharing model using Sharing Rules.
    1. Use manual sharing to give business unit access to specific individuals or groups.
    2. Use role hierarchy sharing to give users access to business units based on their Salesforce role.
    3. Use criteria or owner-based sharing rules to give users access to business units based on fields on the business unit; a user's role, group, or subordinate structure; or both.
    4. Use Apex managed sharing rules to programmatically create sharing rules that grant access to business units for both users and groups.

#### See Also

- [Sharing Rules](https://help.salesforce.com/s/articleView?id=platform.security_about_sharing_rules.htm&language=en_US)