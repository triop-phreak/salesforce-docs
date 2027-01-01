---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d44990c5f896094fcc5d007163d63716218901064220a0215e1d91449fd6cfab
title: Primary Contact vs. Primary Affiliation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_primary_contact_vs_primary_affiliation.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_primary_contact_vs_primary_affiliation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 392976536584794c4dee29eecf67a987434c28ec2b8cf25f1b88ef7a138d3ddc
description: The Primary Contact is the one go-to contact for all communication with an Organization or Household. A Primary Affiliation is the Account that the Contact is associated with more than any other Account, such as their employer.
products:
  - Nonprofit
release: "264"
---
# Primary Contact vs. Primary Affiliation

The Primary Contact is the one go-to contact for all communication with an Organization or Household. A Primary Affiliation is the Account that the Contact is associated with more than any other Account, such as their employer.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note Watch the Nonprofit Salesforce How-To Series video about [Organization Primary Contact](https://www.youtube.com/watch?v=BZRZXRyeEI8).

- **[What is a Primary Contact?](https://help.salesforce.com/s/articleView?id=sfdo.npsp_primary_contact_vs_primary_affiliation.htm&release=264.0.0&type=5)**  
    From the perspective of an Account, the Primary Contact is the one go-to contact for all communication with that Organization or Household. On a Household, the Household's first Contact (likely the Contact you used to create the Household) is automatically assigned as the Primary Contact. On an Organization, the Primary Contact is manually assigned. An Organization or Household may have one and only one Primary Contact.
- **[What is a Primary Affiliation?](https://help.salesforce.com/s/articleView?id=sfdo.npsp_primary_contact_vs_primary_affiliation.htm&release=264.0.0&type=5)**  
    A Primary Affiliation is the Account that the Contact is associated with more than any other Account, such as their employer. While the Primary Affiliation is typically used for representing the employer/employee connection between an Organization Account and a Contact, it could also be used to represent a donor who's a board member for a specific foundation.
- **[So, What's Causing the Confusion?](https://help.salesforce.com/s/articleView?id=sfdo.npsp_primary_contact_vs_primary_affiliation.htm&release=264.0.0&type=5)**  
    The Primary Contact for a Household is a relatively clear concept. Each Household has one contact that's designated as the "Head of Household." When you start looking at Organization Accounts, however, the concept gets a bit more confusing.

## What is a Primary Contact?

From the perspective of an Account, the Primary Contact is the one go-to contact for all communication with that Organization or Household. On a Household, the Household's first Contact (likely the Contact you used to create the Household) is automatically assigned as the Primary Contact. On an Organization, the Primary Contact is manually assigned. An Organization or Household may have one and only one Primary Contact.

For information on changing the Primary Contact for a Household, see [Change the Primary Contact for a Household](https://help.salesforce.com/s/articleView?id=sfdo.npsp_change_the_primary_contact_for_a_household.htm&release=264.0.0&type=5 "The Primary Contact field specifies the primary point of contact for Household Accounts."). To change the Primary Contact for an Organization, simply edit the Account record's Details section to select a different Primary Contact.

## What is a Primary Affiliation?

A Primary Affiliation is the Account that the Contact is associated with more than any other Account, such as their employer. While the Primary Affiliation is typically used for representing the employer/employee connection between an Organization Account and a Contact, it could also be used to represent a donor who's a board member for a specific foundation.

A Contact may have one and only one Primary Affiliation, though a single Organization Account may be designated as the Primary Affiliation for multiple Contacts.

For information on creating or modifying Affiliations, see [Add and Manage Organization Accounts](https://help.salesforce.com/s/articleView?id=sfdo.npsp_add_and_manage_organization_accounts.htm&release=264.0.0&type=5 "Organization Accounts allow your nonprofit to keep track of entities that are not individual constituents or households. Learn how to add and manage Organization Accounts.").

## So, What's Causing the Confusion?

The Primary Contact for a Household is a relatively clear concept. Each Household has one contact that's designated as the "Head of Household." When you start looking at Organization Accounts, however, the concept gets a bit more confusing.

The use of the word “Primary” for both Primary Contact and Primary Affiliation, as they relate to Organization Accounts, has caused the confusion. Let's look at an example of how these two things work within the context of an Organization Account.

John, Sally, and Veronica all work for Test Foundation. John and Sally are employees, and Veronica is the CEO. They each have Affiliations with other Organizations (for example, the ABC Foundation), and have an Affiliation record in Salesforce for each of those Affiliations. But since the Test Foundation is John, Sally, and Veronica's employer, it's listed as the Primary Affiliation for all of them.

On John's Contact record, you can see his list of Affiliations to other Organizations:

![Contact screen for John Jones with related list of his Organization Affiliations.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/primary_contact_v_affil_orgaffils.png)

And in the Details section of his Contact record you can see the designation that Test Foundation is his Primary Affiliation:

![Contact screen for John Jones showing the Primary Affiliation field with value Test Foundation.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/primary_contact_v_affil_priaffil.png)

Now, if you look directly at John's Test Foundation Affiliation record, you'll see that the Primary checkbox is checked. That checkbox indicates that Test Foundation is John's Primary Affiliation, however, it does not necessarily mean that John is the Primary Contact at Test Foundation.

![Affiliation record screen for John's Test Foundation affiliation, showing Primary field checked .](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/primary_contact_v_affil_pricheckbox.png)

Over on the Test Foundation Account record, we see something different with respect to "Primary." There can only be one Primary Contact for the organization—and it's Veronica, since she's the CEO and the point-of-contact at the Test Foundation.

![Test Foundation account record screen, showing Primary Contact of Veronica Miller..](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/primary_contact_v_affil_pricontact.png)

As for Sally and John, while they work at Test Foundation and it's their Primary Affiliation, they aren't the main points-of-contact for that organization. They're listed as Affiliated Contacts for Test Foundation, rather than as Primary Contacts.

![Test Foundation Account screen, showing related list of Affiliated Contacts.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/primary_contact_v_affil_affilcontacts.png)