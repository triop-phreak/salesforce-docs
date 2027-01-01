---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b41c86d0d58b8cbda1819a19ff683e4d14881ff1bb22bfe4d899f069c5e58f7
title: Merge or Split Households
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_merge_or_split_households.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_merge_or_split_households.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6de9a4b7d771381a7b928201ffeab621ba421b697b38f0f625217b981494d313
description: Merge two different household accounts into one, and split one household into different accounts.
products:
  - Nonprofit
release: "264"
---
# Merge or Split Households

Merge two different household accounts into one, and split one household into different accounts.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note Watch the Nonprofit Salesforce How-To Series video: [Merge or Split Households](https://www.youtube.com/watch?v=ffIgPXXr_aE)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note These steps will only work with the Household Account Model in the Nonprofit Success Pack. For more information, see [What is the Household Account Model?](https://help.salesforce.com/s/articleView?id=sfdo.npsp_what_is_an_account_model.htm&release=264.0.0&type=5 "The Household Account model is the default account model for Nonprofit Success Pack, and the account model we strongly recommend.")

- **[Merge Households](https://help.salesforce.com/s/articleView?id=sfdo.npsp_merge_or_split_households.htm&release=264.0.0&type=5)**  
    Have you ever found yourself with two different Household Account records, both of which have the same mailing address? This often occurs during an online form integration where two of your Contacts registered with your organization separately. It can also occur as a result of a data import.
- **[Split a Household](https://help.salesforce.com/s/articleView?id=sfdo.npsp_merge_or_split_households.htm&release=264.0.0&type=5)**  
    You may also find that you need to separate members of a Household. For example, if a child moves away, or if Household members go through a divorce.

## Merge Households

Have you ever found yourself with two different Household Account records, both of which have the same mailing address? This often occurs during an online form integration where two of your Contacts registered with your organization separately. It can also occur as a result of a data import.

In addition to the above scenario, you might find that two of your Contacts who were previously in separate households are now living together.

Luckily, the Nonprofit Success Pack lets you easily merge Household Account records together without losing any data.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note Use Merge Households to put two different Contacts into a single Household Account. If you have duplicate Contacts use Merge Contacts. Learn more in [Find and Merge Duplicate Contacts](https://help.salesforce.com/s/articleView?id=sfdo.npsp_merge_contacts.htm&release=264.0.0&type=5 "Use Contact Merge to find and merge duplicate constituent records.").

To merge two Households:

1. Search for the Contact that should be the Primary Contact on the final, merged Household. You can do this by typing the Contact's name in the search box at the top of Salesforce.
2. Once you're on the Contact record, click the Household Name. The Household Name is the same as the Account Name:
    
    ![Contact Details showing Account Name of Smith Household](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/account_name_hh_name.png)
3. On the Household record, click **Manage Household**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)
    
    Note If you don't see the Manage Household button, your admin may need to add it to the page. See [Enable the Manage Household Button](https://help.salesforce.com/s/articleView?id=sfdo.npsp_required_config.htm&release=264.0.0&type=5 "If you installed Nonprofit Success Pack (NPSP) from the installer, perform these configuration steps to make NPSP function as intended.") for more information.
    
    In the **Find a Contact or Add a New Contact to the Household** search box, enter the name of the Contact to merge into the Household. Give it a moment to find the right record, and then click ![Add Contact Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/merge_split_hhs_plusicon.png)
    
    ![Add Contact to Household](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/merge_split_hhs_findrecord.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)
    
    Note The Contact that’s merged into the Household will adopt the Household’s address. Learn more in [Override the Default Household Address for a Contact](https://help.salesforce.com/s/articleView?id=sfdo.npsp_override_the_default_address_for_a_contact.htm&release=264.0.0&type=5 "If you have a Contact who prefers to receive their individual mailings at a different address than the default Household address, you can accommodate them by setting an Address Override.").
4. If the Contact you're merging into the existing Household is part of a Household with more than one Contact, you have the option of adding just that one Contact, or adding all Household members:
    
    ![Merge Household Dialog Box](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/merge_split_hhs_mergehhs.png)
    
    Add Individual Contact
    
    This option relocates the Contact to the new Household, but does not copy over any fields from the other Household, and leaves the other Household, as well as the members and Opportunity history of the Household, intact. The option does move over any Opportunities for which the Contact is the primary donor.
    
    Add All Members
    
    This option updates the existing Household to include the new members, and deletes the old Household.
5. Click **Save**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note All related records affiliated with the former Household will merge to the new Household record.

## Split a Household

You may also find that you need to separate members of a Household. For example, if a child moves away, or if Household members go through a divorce.

1. Navigate to the Household record that currently contains all Household members. (If you're using the Household Account model, this is the Household Account record.)
2. Click **Manage Household**.
3. On the Manage Household page, hover over the Contact card of the Contact you want to remove, and click the Remove (x) icon. When you click the Remove icon, Salesforce moves the Contact to their own separate Household.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)
    
    Note When removing the Primary Contact, select a new Primary Contact or Salesforce will select a new Primary contact by default.
    
    ![Manage Household Page: Remove a contact from the household](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/merge_split_hhs_deletecontact.png)
4. Click **Save**.

Depending on Household settings and how you log related records (for example, donations, Cases, Activities), the Contact leaving the Household may no longer be associated with the historical data you're expecting to see.

After splitting a Household, we recommend:

- [Recalculate rollups](https://help.salesforce.com/s/articleView?id=sfdo.npsp_manually_recalculate_rollups.htm&release=264.0.0&type=5 "Rollups are calculated in batch jobs as part of the nightly build.")
- Review Account and Contact rollups for both Households
- Review all related records in both Households to ensure records are associated correctly