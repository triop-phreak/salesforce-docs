---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09d09929b7b99ac836553d8ab2bd843c8458f93fb9933997b5eeca498d04de2e
title: Change the Primary Contact for a Household
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_change_the_primary_contact_for_a_household.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_change_the_primary_contact_for_a_household.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e51882b7dfd43aff704cf85c4b7341ff652acd96e981787a6153d97fed72a20
description: The Primary Contact field specifies the primary point of contact for Household Accounts.
products:
  - Nonprofit
release: "264"
---
# Change the Primary Contact for a Household

The Primary Contact field specifies the primary point of contact for Household Accounts.

With NPSP 3.0, we introduced the Primary Contact field on Account. The Contact designated as the Primary Contact on a Household Account becomes the primary Contact on Opportunities created for that Household. For example, let's say you have a Household with Contacts Keisha Smith and James Smith, and Keisha is designated as the Household's Primary Contact. When you create an Opportunity record for the Smith family's donation, Keisha is automatically set as the primary donor on the Opportunity record.

By default, NPSP sets the Primary Contact on an Account to be the first Contact that was created for that Account. You can change the Primary Contact by editing the Account record:

1. Navigate to the Household Account whose Primary Contact you want to change.
2. Click **Edit**.
3. In the Primary Contact field, click the X next to the Primary Contact name, then select the name of the Contact you wish to make Primary.
4. Click **Save**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note If you don't see the Primary Contact field on the Household Account page, your admin may need to add it to your page layout. If you don't see the Primary Contact field on the Manage Households page, your admin may need to add the field to a custom field set. See [Add the Primary Contact Field to the Manage Households Page](https://help.salesforce.com/s/articleView?id=sfdo.npsp_configure_accounts.htm&release=264.0.0&type=5 "Find out more about configuring accounts.") for more information.