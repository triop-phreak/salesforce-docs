---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7edf064dfd3b038e863c73e7217660a1625cb907e2cda7ece03094ffc062ae7e
title: Add or Remove a Contact
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_add_or_remove_a_contact.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_add_or_remove_a_contact.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30a4c34e5ff62e3ceefd893533c3f0f40bdc0dbbdff1ddbf4c5aead8a3944f51
description: Learn how to add or remove constituent records from a household account record.
products:
  - Nonprofit
release: "264"
---
# Add or Remove a Contact

Learn how to add or remove constituent records from a household account record.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note This documentation is specific to organizations using the Household Account model. For more information, see [What is the Household Account Model?](https://help.salesforce.com/s/articleView?id=sfdo.npsp_what_is_an_account_model.htm&release=264.0.0&type=5 "The Household Account model is the default account model for Nonprofit Success Pack, and the account model we strongly recommend.")

- **[Household Account Model: Contacts Overview](https://help.salesforce.com/s/articleView?id=sfdo.npsp_add_or_remove_a_contact.htm&release=264.0.0&type=5)**  
    Nonprofit, Education, and Membership organizations rely on constituents to create strong and vibrant communities. These individuals might support or subscribe to an organization on their own or collectively, with a spouse and other family members. NPSP refers to these collectives as Household Accounts.
- **[Add a New Contact and Household](https://help.salesforce.com/s/articleView?id=sfdo.npsp_add_or_remove_a_contact.htm&release=264.0.0&type=5)**  
    Adding a new Contact in Nonprofit Success Pack effectively creates a new Household. Here is the basic workflow for creating a new Contact and Household.
- **[Add a Contact to an Existing Household](https://help.salesforce.com/s/articleView?id=sfdo.npsp_add_or_remove_a_contact.htm&release=264.0.0&type=5)**  
    Sometimes you need to add a spouse or a child as a new Contact for Households that already exist in your Salesforce org. These Contacts may or may not already exist in Salesforce.
- **[Remove a Contact from a Household](https://help.salesforce.com/s/articleView?id=sfdo.npsp_add_or_remove_a_contact.htm&release=264.0.0&type=5)**  
    Occasionally you might want to remove a Contact from a Household.

## Household Account Model: Contacts Overview

Nonprofit, Education, and Membership organizations rely on constituents to create strong and vibrant communities. These individuals might support or subscribe to an organization on their own or collectively, with a spouse and other family members. NPSP refers to these collectives as Household Accounts.

NPSP automatically connects every constituent Contact record to a Household Account, even if that Household only contains a single member. You can add additional Contacts to existing Households, or remove Contacts as necessary.

## Add a New Contact and Household

Adding a new Contact in Nonprofit Success Pack effectively creates a new Household. Here is the basic workflow for creating a new Contact and Household.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note Watch the Salesforce for Nonprofits How-To Series video: [Add a Contact and a Household](https://www.youtube.com/watch?v=SvAbDsT4jio).

1. Click the down arrow on the Contacts tab, then click **New Contact**.
2. Enter all relevant Contact details for your new Contact (including phone numbers, emails, and addresses), but **leave the Account Name field blank** (1). Leaving the Account Name field blank is the key step to creating a new Household.
    
    ![New Contact dialog, with Account Name field left blank](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/add_rem_contact_createcontact.png)
3. When you're finished, click **Save**. Salesforce automatically creates a new Household, and derives the name of the new Household from the name of the new Contact. Salesforce formats the Household name according to the specifications in your Household Name Settings ( **NPSP Settings** | **People** | **Households**).
    
    ![Household name reflects Contact last name](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/add_rem_contact_acctname.png)

## Add a Contact to an Existing Household

Sometimes you need to add a spouse or a child as a new Contact for Households that already exist in your Salesforce org. These Contacts may or may not already exist in Salesforce.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note Watch the Nonprofit Salesforce How-To Series video: [Add a Contact to an Existing Household](https://www.youtube.com/watch?v=BNamhtWK328).

1. Search for the Household you're interested in (for example, “Davidson Household”), or click the Accounts tab to see a list of recently viewed Accounts.
2. Click the Account Name of the Household Account you want to add the Contact to.
3. On the Account page, click **Related**.
4. Find the Contacts related list and click **New**.
5. Fill out the Contact information.
6. Save the Contact record.

When a household has more than one Contact, NPSP doesn't automatically update the Household Account owner when you update the owner of one of the Contacts.

## Remove a Contact from a Household

Occasionally you might want to remove a Contact from a Household.

1. In NPSP, search for the Household you're interested in (for example, “Jones Household”), or click the Accounts tab to see a list of recent Accounts.
2. Click the Account Name.
3. On the Account detail page, click **Manage Household**.
4. Click the Delete ![Delete icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/delete-icon.png) icon on the Contact card.
    
    ![Location of delete Household Member option](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/add_rem_contact_remove.png)
5. Click **Save**.

The Contact is no longer a member of this Household, but still exists in Salesforce. In fact, Salesforce automatically creates a new Household for this Contact. To delete a contact from Salesforce entirely (rarely recommended), navigate to the Contact record and click the **Delete** button. If the Contact is the last remaining member of their Household, Salesforce automatically deletes the Household.