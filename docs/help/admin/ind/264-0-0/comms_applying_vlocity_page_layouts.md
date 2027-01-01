---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 26723b92f80cb6d2f932fb92b8ae54a2f90e448190acdcae9fa7417bdb799d4a
title: Applying CME Page Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_applying_vlocity_page_layouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_applying_vlocity_page_layouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: beaa2b17f9cd918f8f31eae29852dd5e475872677d305aa95f431ed90837a8f1
description: For users to see improved page layouts and layouts for Salesforce Industries custom objects, you must assign CME page layouts to user profiles.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Applying CME Page Layouts

For users to see improved page layouts and layouts for Salesforce Industries custom objects, you must assign CME page layouts to user profiles.

Salesforce Industries enhances the page layout for the following Salesforce objects:

- Account (Desktop and Console)
- Asset (Console only)
- Case (Desktop and Console)
- Contact (Desktop and Console)
- Lead
- Opportunity (Desktop and Console)
- Opportunity Product
- Order
- Order Product
- Price Book
- Product
- Quote (Desktop and Console)
- Quote Line Item

For example, you can see billing information reports as well as a relationship graph that illustrates that account's key connections to people and businesses.

To assign a page layout for a profile:

1. From Setup, in the **Quick Find** box, enter Profiles.
2. Click **Profiles**.
3. Click the profile to adjust.
4. Scroll to the **Page Layouts** section.
5. Next to Account, click **View Assignment.**
    
    ![The View Assignment link for the Account object.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_pagelayouts_account.jpg)
6. Click **Edit Assignment**.
7. Select the profiles that should use the enhanced layout for Master. Press Ctrl to select multiple profiles.
8. In the **Page Layout To Use** picklist, select **Account (Vlocity Telecommunication Services) Layout**. If you are assigning layouts to a console user, select **Console Account (Vlocity Telecommunication Services) Layout**.
    
    ![The Page Layout To Use picklist with 'Account (Vlocity Telecommunication Services) Layout' selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_editpagelayoutassignment_account.jpg)
9. Select page layouts for all other available Account record types.
    
    You can only view three record types at a time. If necessary, click **Next** to view and apply layouts to additional record types.
    
    - Billing
    - Billing Aggregator
    - Business
    - Consumer
    - Service
    - Service Aggregator
10. Click **Save**.
11. Repeat steps 2 through 9 for the following:
    
    - Asset (Console only)
    - Case
    - Contact
    - Opportunity
    - Opportunity Product
    - Order
    - Order Product
    - Payment Adjustment (Console only)
    - Price Book
    - Product
    - Quote
    - Quote Line Item
    - Household