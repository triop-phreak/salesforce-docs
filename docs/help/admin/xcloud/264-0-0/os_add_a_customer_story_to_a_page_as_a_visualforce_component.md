---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6f07c0193dc8986dbe3e5411f2547489561ea41af7af7648b2afb0f17cc5efb
title: Add a Customer Story to a Page as a Visualforce Component (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_add_a_customer_story_to_a_page_as_a_visualforce_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_customer_story_to_a_page_as_a_visualforce_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89ce8258b4312b4d434cf72d23b3ff72d4f4785515632efa2dbe1e30351682c2
description: For the managed package runtime, add a Customer Story to an Account, Contact, Household, or Opportunity page layout using a Visualforce component. Display a timeline of all interactions with a customer in a single, chronological feed.
products:
  - Omnistudio
release: "264"
---
# Add a Customer Story to a Page as a Visualforce Component (Managed Package)

For the managed package runtime, add a Customer Story to an Account, Contact, Household, or Opportunity page layout using a Visualforce component. Display a timeline of all interactions with a customer in a single, chronological feed.

Before you begin:

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Configure the objects displayed in the customer story. See [Configure the Objects Displayed in a Customer Story (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_the_objects_displayed_in_a_customer_story.htm&release=264.0.0&type=5 "For the managed package runtime, configure Story Object Configuration when adding a Customer Story to a new page layout. For example, create new object configurations for the Opportunity object.").
2. Create the Visualforce component. See [Create the Visualforce Component for a Customer Story (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_visualforce_component_for_a_customer_story.htm&release=264.0.0&type=5 "For the managed package runtime, create the Visualforce component for a new Customer Story you want to add to a new page layout. For example, create the Visualforce component for a new Customer Story for the Opportunity object.").

To add a customer story to a page:

1. Go to Setup > Object Manager in your org.
2. Click the **Label** of the object where you want to add the Customer Story.
3. Click **Page Layouts**.
4. Click a layout from the **Page Layout Name** column.
5. Select **Visualforce Pages** from the object palette.
6. Click **Section**.
    
    ![Salesforce Billing VF Pages settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/salesforce_billing_visualforcepages_palette.jpg)
7. Drag **Section** onto the page layout.
    
    The **Section Properties** dialog box opens.
    
    ![Salesforce Section Properties](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/salesforce_sectionpropertiesdialog.jpg)
8. Enter the following information:
    
    - **Section Name**: The section heading that appears on the record detail page, for example Customer Story.
    - **Display Section Header On**: Specifies where the section heading appears, for example, the **Detail Page** and **Edit Page**.
    - **Layout**: The layout for the section. Select **1-Column**.
9. Click **OK**.
10. Drag one of the following items onto the new section in the page layout:
    
    - **AccountStories**
    - **ContactStories**
    - **HouseholdStories**
    - **OpportunityStories**
    
    ![Salesforce Visualforce Page Palette Customer Story](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/salesforce_visualforcepages_palette_customerstory.jpg)
11. Click the **Properties** button—the wrench icon, located in the upper right corner of the section—to open the Visualforce Page Properties dialog box.
    
    ![In the Visualforce Page Properties dialog, the Width is 100%, the Height is 300, and Show scrollbars is checked.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/salesforce_visualforcepageproperties.jpg)
    
    - Enter a **Height (in pixels)** of at least 280px.
    - Select **Show Scrollbars**.
12. Click **OK**.
13. Click **Save**.

- **[Create the Visualforce Component for a Customer Story (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_visualforce_component_for_a_customer_story.htm&release=264.0.0&type=5)**  
    For the managed package runtime, create the Visualforce component for a new Customer Story you want to add to a new page layout. For example, create the Visualforce component for a new Customer Story for the Opportunity object.