---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09304bb3dce595830b8b3cda5bd401a8f39ff3c4c67359f6c278777164b9767e
title: Specify a Default Mailing Address for a Household or Organization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_specify_default_mail_addr_for_household_or_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_specify_default_mail_addr_for_household_or_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e23f9a22285b75c6957a5b6ea358289e768808ef3d927e7724caf61cd79360f2
description: Indicate when a mailing address is the default for the household and contact.Learn how to specify a default address in NPSP.
products:
  - Nonprofit
release: "264"
---
# Specify a Default Mailing Address for a Household or Organization

Indicate when a mailing address is the default for the household and contact.Learn how to specify a default address in NPSP.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note Watch the Nonprofit Salesforce How-To Series video: [Mark a Default Address.](https://www.youtube.com/watch?v=65bnOBc_f-g)

- **[Mark an Address as Default](https://help.salesforce.com/s/articleView?id=sfdo.npsp_specify_default_mail_addr_for_household_or_org.htm&release=264.0.0&type=5)**  
    Marking an Address as the default specifies that it is the Address to send mailings to.
- **[Mark a New Address as Default if the Household Moves](https://help.salesforce.com/s/articleView?id=sfdo.npsp_specify_default_mail_addr_for_household_or_org.htm&release=264.0.0&type=5)**  
    Create a new address and mark it as the household's default address. The previous default address and all contacts related to the household are updated.

## Mark an Address as Default

Marking an Address as the default specifies that it is the Address to send mailings to.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note This functionality is available only if you're using the Household Account model. For more information, see [What is the Household Account Model?](https://help.salesforce.com/s/articleView?id=sfdo.npsp_what_is_an_account_model.htm&release=264.0.0&type=5 "The Household Account model is the default account model for Nonprofit Success Pack, and the account model we strongly recommend.")

When you mark an Address as default, NPSP:

- Copies that Address to the related Household or Organization Account's Billing Address fields.
- Copies that Address to the Mailing Address fields of each Contact who's connected to the Household (Household Accounts only).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)
    
    Note Default Mailing Addresses aren't copied to Contacts who have an Address Override. See [Override the Default Household Address for a Contact](https://help.salesforce.com/s/articleView?id=sfdo.npsp_override_the_default_address_for_a_contact.htm&release=264.0.0&type=5 "If you have a Contact who prefers to receive their individual mailings at a different address than the default Household address, you can accommodate them by setting an Address Override.").

To mark an Address as default:

1. In the Nonprofit Success Pack, search for the Household or Organization (for example, “Smith Household”), or click the **Accounts** tab to see a list of recent Accounts.
2. Click the Account Name of the Household or Organization Account whose addresses you want to edit.
3. Scroll down to the Addresses related list, find the Address record you'd like to set as the default, and click **Edit**.
    
    ![Edit Action on the Addresses related list](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/ho_default_addr_edit_address.png)
4. Select the **Default Address** checkbox, and click **Save**.
    
    ![The Default Checkbox on the Address record is selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/ho_default_addr_defaddrbehavior.png)

You now see the default Address in the Mailing Address and Household Mailing Address fields on the Contact record.

![Since the default checkbox on the new Address is checked, the Address is copied to the Mailing Address and Household Mailing Address fields on the Contact record.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/ho_default_addr_oncontact.png)

## Mark a New Address as Default if the Household Moves

Create a new address and mark it as the household's default address. The previous default address and all contacts related to the household are updated.

1. [Create the new address](https://help.salesforce.com/s/articleView?id=sfdo.npsp_add_or_update_addr.htm&release=264.0.0&type=5 "Add or update an address for Contacts, Households, or Organizations in NPSP.") for the Household Account.
2. Mark the new address as the Default Address (procedure above), and click **Save**.

Behind the scenes:

- On the previous default Address, the **Default Address** checkbox is unchecked.
- On the previous default Address, the Latest End Date field is populated with today's date.
- The Household Account and related Contacts are updated with the new default Address.