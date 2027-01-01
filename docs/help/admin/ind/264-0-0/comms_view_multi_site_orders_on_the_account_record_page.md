---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ec6e64c72c1751f9d1cc1169d1199a75084b5460fcf7efd6eece4599ebd79c3
title: View Multi-Site Orders on the Account Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_view_multi_site_orders_on_the_account_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_view_multi_site_orders_on_the_account_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 826c016dde9cad022d1ca09e1d150f27c449ab870c69009b146532ca9ed698a5
description: After you create and submit a master Order, you can view the Orders and related Assets on the record page of the Account associated with the original Opportunity.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# View Multi-Site Orders on the Account Record Page

After you create and submit a master Order, you can view the Orders and related Assets on the record page of the Account associated with the original Opportunity.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

Select the Record Type of your choice, to assign to the Order when executing the assetToOrder process.

To view the Orders:

1. In the Account record page, scroll to the Orders section to view a list of new Orders generated in the Multi-Site process.
    
    You will see either a single master Order or a list of Orders that includes the master and children.
2. Scroll to the Asset Management section to view a list of related Assets that are generated after the Orders are created.

## View Record Types

The record types for an Order indicate whether it's a Multi-Site master, group, or child:

- If the Order Record Type is Standard Order, it's a single Order with no children
- If the Order Record Type is Group Cart, it's a Multi-Site group Cart
- If the Order Record Type is Master Order, it's a Multi-Site master
- If the Order Record Type is Sub Order, it's a Multi-Site child

Likewise, the Quote Record Type indicates whether a Quote is a standard, group, master, or child Quote.

## Add an Order Record Type Column to the Order Related List for Accounts

To add an Order Record Type column to the Order Related List for Accounts:

1. In Lightning Experience, go to Setup, then click **Object Manager**.
2. In the **Quick Find** box, type account, then click **Account** in the object list.
3. Click **Page Layouts**. Select **Edit** for the layout for which you want to edit the Order Related List.
4. In the upper-left box, click **Related Lists**.
5. Scroll to **Orders** under **Related Lists**, and click the wrench icon to edit the **Related List Properties**.
    
    The Related List Properties window appears.
6. In the **Available Fields** list, select **Order Record Type**, then click the **Add** button.
    
    ![On the Related List Properties - Orders page, select the Order Record Type field.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/orderrelatedlist.png)
7. Click **OK** to close the Related List Properties window.
8. In the upper-left corner of the layout editor, click **Save**.
9. Refresh the Account record page and look at the Orders section. The Order Record Type column is included.
    
    ![The Orders related list with the Order Record Type column added.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/orderrelatedlistview.png)