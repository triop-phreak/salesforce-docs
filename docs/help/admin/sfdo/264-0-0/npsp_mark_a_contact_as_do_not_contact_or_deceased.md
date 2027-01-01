---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9631ce89a97fed62761655eef557d0c4e3482a44e89269216f5ace154df26991
title: Mark a Contact as Do Not Contact or Deceased
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_mark_a_contact_as_do_not_contact_or_deceased.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_mark_a_contact_as_do_not_contact_or_deceased.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b973c6d2e5fa8ec6fffb5d6130b9c6a48a97b0de57f5a7f43fa3d8fe1774cf9
description: At some point, you will have a contact who is deceased or a contact who has asked to be removed from your lists and not contacted again. In both of these situations, you want to remove the person from your mailing lists. For a deceased contact, you also want to make sure that the contact's name doesn't appear in the Household naming fields.
products:
  - Nonprofit
release: "264"
---
# Mark a Contact as Do Not Contact or Deceased

At some point, you will have a contact who is deceased or a contact who has asked to be removed from your lists and not contacted again. In both of these situations, you want to remove the person from your mailing lists. For a deceased contact, you also want to make sure that the contact's name doesn't appear in the Household naming fields.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note

Watch the Nonprofit Salesforce How-To Series video: [Mark Do Not Contact or Deceased.](https://www.youtube.com/watch?v=t2nBvnRPylE)

- **[Mark a Contact as Do Not Contact](https://help.salesforce.com/s/articleView?id=sfdo.npsp_mark_a_contact_as_do_not_contact_or_deceased.htm&release=264.0.0&type=5)**  
    Remove a contact from your mailing, phone, and email lists. Use Do Not Contact to automatically select Do Not Call and Email Opt Out on a contact.
- **[Mark a Contact as Deceased](https://help.salesforce.com/s/articleView?id=sfdo.npsp_mark_a_contact_as_do_not_contact_or_deceased.htm&release=264.0.0&type=5)**  
    When you mark a contact as deceased, the Do Not Contact, Do Not Call, and Email Opt Out fields are automatically selected. The deceased individual's name is removed from their Household name.
- **[Remove Contacts Marked Do Not Contact from Reports](https://help.salesforce.com/s/articleView?id=sfdo.npsp_mark_a_contact_as_do_not_contact_or_deceased.htm&release=264.0.0&type=5)**  
    You will want to update your reports used for communications or mailings to filter out the contacts you've marked Do Not Contact.
- **[What if I don't see these fields?](https://help.salesforce.com/s/articleView?id=sfdo.npsp_mark_a_contact_as_do_not_contact_or_deceased.htm&release=264.0.0&type=5)**  
    If you don't see the Do Not Contact or Deceased fields, your admin may need to adjust the field-level security or add the fields to your page layouts.

## Mark a Contact as Do Not Contact

Remove a contact from your mailing, phone, and email lists. Use Do Not Contact to automatically select Do Not Call and Email Opt Out on a contact.

1. In Nonprofit Success Pack, navigate to the Contact record of the person you want to mark as Do Not Contact.
2. Click **Edit.**
3. Select **Do Not Contact**.
4. Click **Save**.

When you save the record, Salesforce automatically selects the Do Not Call and Email Opt Out standard fields.

## Mark a Contact as Deceased

When you mark a contact as deceased, the Do Not Contact, Do Not Call, and Email Opt Out fields are automatically selected. The deceased individual's name is removed from their Household name.

1. In the Nonprofit Success Pack, go to the Contact record of the person that you want to mark as deceased.
2. Click **Edit**.
3. Select **Deceased**.
4. Save your changes.

When you save the record, Salesforce automatically selects the Do Not Contact, Do Not Call, and Email Opt Out fields.

In addition, Salesforce makes changes to the Contact's Household Account.

- Salesforce removes the deceased Contact from Household Account Name, Formal Greeting, and Informal Greeting fields. For example, in the Sanchez and Smith Household Account, if you mark Maria Sanchez as deceased, Household Name changes to Smith Household and Formal Greeting changes from Maria Sanchez and John Smith to John Smith.
- If you mark the Primary Contact in a Household as deceased, Salesforce automatically assigns the Household member with the earliest creation date as the Primary Contact.
- If you mark the last living Contact in a Household as deceased, Salesforce automatically selects All Household Members Deceased on the Household Account.

If you accidentally mark a Contact as deceased, you must deselect Deceased on the Contact and manually update the value of the automatically changed fields.

## Remove Contacts Marked Do Not Contact from Reports

You will want to update your reports used for communications or mailings to filter out the contacts you've marked Do Not Contact.

1. In the Nonprofit Success Pack, navigate to the Report that you want to use.
2. Click **Edit** to customize the Report.
3. Next to Filters, click the **Add** dropdown menu, and then select Field Filter.
4. Add Do Not Contact equals False to the filter.
5. Click **Save**.

## What if I don't see these fields?

If you don't see the Do Not Contact or Deceased fields, your admin may need to adjust the field-level security or add the fields to your page layouts.