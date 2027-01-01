---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a388e71985c6d3412e8b290df96d837db3407e7001908f677b7251264b58199d
title: Configure Contacts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_configure_contacts.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_configure_contacts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2aaa1df1e683b6e8b85801c8697c900ace00f7d4f9f4fdd8950646ced1d4828a
description: Find out more about configuring contacts.
products:
  - Nonprofit
release: "264"
---
# Configure Contacts

Find out more about configuring contacts.

- **[Enable Contact Delete Override](https://help.salesforce.com/s/articleView?id=sfdo.npsp_configure_contacts.htm&release=264.0.0&type=5)**  
    When you enable Contact Delete Override, you're overriding standard Contact Delete functionality with a custom Visualforce page. This override prevents orphaned Household Account records and provides the desired deletion behavior for Contacts in NPSP.
- **[Add the Relationships Viewer to the Contact Page Layout](https://help.salesforce.com/s/articleView?id=sfdo.npsp_configure_contacts.htm&release=264.0.0&type=5)**  
    The Relationships Viewer provides a visual representation of how your Contacts are connected.

## Enable Contact Delete Override

When you enable Contact Delete Override, you're overriding standard Contact Delete functionality with a custom Visualforce page. This override prevents orphaned Household Account records and provides the desired deletion behavior for Contacts in NPSP.

To figure out if you have Contact Delete Override enabled or to enable it:

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/resources-product/images/setup.png), then click **Setup**.
2. Click the **Object Manager** tab.
3. In the list of objects, click **Contact**.
4. Click **Buttons, Links, and Actions**.
5. In the row for Delete, look at the Content Source and Overridden columns. If the override is enabled, you'll see a checkmark in the Overridden column and the Visualforce page name in the Content Source column.
6. If the Content Source says Standard Salesforce Page, you need to enable the override. Click ![Show more actions icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/resources-product/images/show_more_actions_icon.png), then **Edit**.
7. Select **Override With**, then choose the `CON_DeleteContactOverride [npsp__CON_DeleteContactOverride]` Visualforce page.
8. Click **Save**.

## Add the Relationships Viewer to the Contact Page Layout

The Relationships Viewer provides a visual representation of how your Contacts are connected.

To add the Relationships Viewer to the Contact layout:

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/resources-product/images/setup.png), then click **Setup**.
2. Click the **Object Manager** tab.
3. From the list of objects, select **Contact**.
4. Click **Page Layouts**.
5. Click the name of the Contact layout you want to edit.
6. Select Mobile & Lightning Actions from the left column, drag the Relationships Viewer item to the Salesforce Mobile and Lightning Experience Actions section, and click **Save**.