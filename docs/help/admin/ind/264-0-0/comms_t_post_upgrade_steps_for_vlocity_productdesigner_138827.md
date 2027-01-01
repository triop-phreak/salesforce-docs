---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b768f2ef2256f88fa407bf669e3423e162eccf1d3c095c89ebbe629b33a5f1a4
title: Post-Upgrade Steps for Product Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_post_upgrade_steps_for_vlocity_productdesigner_138827.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_post_upgrade_steps_for_vlocity_productdesigner_138827.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef228efa765049fc880c9874a875fe1feae67d56a51b439e4c2508aa9439a7cc
description: This topic contains configuration steps for upgrading the Product Designer to the latest. Product Designer is the next generation Product Catalog administration application. It provides a unified user experience with improved efficiency and agility to launch products quickly to market, giving both business and IT users access to all the product management capabilities they need.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Post-Upgrade Steps for Product Designer

This topic contains configuration steps for upgrading the Product Designer to the latest. Product Designer is the next generation Product Catalog administration application. It provides a unified user experience with improved efficiency and agility to launch products quickly to market, giving both business and IT users access to all the product management capabilities they need.

To upgrade the Product Designer to the latest release:

1. Ensure you can see the **Delete** button on the **Highlights** panel of the Product record page.
    
    - Go to Setup → Object Manager → Product → Page Layouts → Product Console Layout.
    - If you see **Override the predefined actions** link under **Salesforce Mobile and Lightning Experience Actions**, then click **Remove all the existing actions**.
    - In the layout panel at the top, click Mobile and Lightning Actions.
    - Drag and drop **Delete(Product2.Product\_Delete)** from **Mobile & Lightning Actions** onto the **Salesforce Mobile and Lightning Experience Actions** section.
        
        ![Product Console Layout](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/vpd_delete.png)
    - Click Save.
2. Reorder the picklist values:
    
    - Click Setup.
    - Click Object Manager.
    - Find and click Vlocity Attachment.
    - In the panel on the left, click Fields & Relationships.
    - Click Content Type.
    - In the Values section, click Reorder. The **Picklist Edit** for **Content Type** page appears.
    - Click the checkbox for **Display values alphabetically, not in the order entered**.
    - Click Save.
3. Ensure the Product Relationships tab appears in the Vlocity Product Designer:
    
    If you do not see the Product Relationships tab, then:
    
    - From Setup, in the Quick Find field, type tabs.
    - Under **Custom Object Tabs**, click New.
    - Select the Product Relationships tab. The New Custom Object Tab appears.
    - Select a tab style.
    - Click Next.
    - For **Apply one tab visibility to all profiles**, select Default on.
    - Click Next. The Tabs page appears.
    - Click the associated checkbox for Vlocity Product Designer.
    - Click Save.
    
    Add the "Product Relationship" tab to Vlocity Product Designer:
    
    - From Setup, in the **Quick Find** field, type App Manager.
    - From the search results, click App Manager. The Setup page for Lightning Experience App Manager appears.
    - On the row for the Vlocity Product Designer, click the arrow and select Edit. The Vlocity Product Designer app page appears.
    - From the **App Settings** panel, click Navigation Items.
    - Under the **Available Items** list, click the Product Relationships tab, then click the right arrow to add it to the **Selected Items** list.
    - Click Save. It may take a few moments for your changes to appear.