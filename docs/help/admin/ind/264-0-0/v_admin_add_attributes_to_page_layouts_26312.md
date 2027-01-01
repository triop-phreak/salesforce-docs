---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 504da69665eda1eca910d02e8118b57e6cae0f1243bbafc6dcf278ab59f96de1
title: Add Attributes to Page Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_add_attributes_to_page_layouts_26312.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_add_attributes_to_page_layouts_26312.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd84a59a16267272d7fdd940adec5a9db3c771f3278b25f98ceb050fa30e90a0
description: Vlocity includes a Visualforce component that lets you add Attributes to the page layouts of some objects.
products:
  - Communications Cloud
  - Media Cloud
  - Energy Utilities
release: "264"
---
# Add Attributes to Page Layouts

Vlocity includes a Visualforce component that lets you add Attributes to the page layouts of some objects.

Supported objects are:

- Accounts
- Contacts
- Campaigns
- Products
- Quote Items
- Content Detail

To add the Attributes components to a page layout:

1. Go to the record detail page for the object to which you want to add the attributes.
2. Click **Edit Layout**.
    
    ![Edit Layout Link](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_contact_editlayout.jpg)
3. In the object palette, select **Visualforce Pages**.
4. Click **Section**.
5. Drag **Section** onto the page layout.
    
    The Section Properties dialog box opens.
6. Enter the following information:
    
    - **Section Name** is the section heading that appears on the record detail page, for example Account Attributes.
    - **Display Section Header On** controls where the section heading appears, for example, the **Detail Page** and **Edit Page**.
    - **Layout** defines the layout for the section, either **1-Column** or **2-Column**.
    - The **Tab-key Order** controls the order in which the fields can be navigated using the Tab key, either **Left-Right** or **Top-Down**.
7. Click **OK**.
8. Drag one or more of the following items onto the new section in the page layout:
    
    - **ContactSegmentsPage**
    - **ContactAttributes**
    - **CampaignAttributes**
9. Click the **Properties** button—the wrench icon, located in the upper right corner of the section—to open the Visualforce Page Properties dialog box.
    
    ![In the Visualforce Page Properties dialog, the Width is 100%, the Height is 300, and Show scrollbars is checked.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_visualforcepageproperties.jpg)
    
    - Enter a **Height (in pixels)** of at least 300px.
    - Select **Show Scrollbars**.
    
    Vlocity suggests a height of at least 300px, but the best height depends on the number of Categories the pane must accommodate. You must enable Show Scrollbars for the component, otherwise, when Vlocity tries to suggest attributes using auto-complete, the list may not always be visible.
10. Click **Save**.