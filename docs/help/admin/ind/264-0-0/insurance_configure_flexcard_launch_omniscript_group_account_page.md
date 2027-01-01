---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d546759df242024a8e755c31f0a2e665111802a96c09700729f4f41fa08d1163
title: Configure the FlexCard to Launch New Hire Enrollment OmniScript on Group Account Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_configure_flexcard_launch_omniscript_group_account_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_configure_flexcard_launch_omniscript_group_account_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95903a8a6524d49124105f9d72bb14b9f1c49539ff673023d037db779acf8dfe
description: After you configure the FlexCard to launch the New Hire Enrollment OmniScript on the Group Account page for the new hire enrollment process.
products:
  - Insurance
release: "264"
---
# Configure the FlexCard to Launch New Hire Enrollment OmniScript on Group Account Page

After you configure the FlexCard to launch the New Hire Enrollment OmniScript on the Group Account page for the new hire enrollment process.

1. From App Launcher, find and select **Vlocity Cards**.
2. Click the action menu and then select **Install VlocityInsLwcFlexCards**.
    
    ![Selection of Install VlocityInsLwcFlexCards from the action menu of Layouts and Cards](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/m-n/new_hire_flow.png)
3. For **Select Items to Import**, click **Select None**, and then select **insMTANewHireBulkEnrollmentCard**.
    
    ![Selection of insMTANewHireBulkEnrollmentCard from the Select Items to Import list.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/s-t/select_items_to_import_nh.png)
4. Click **Next**.
5. From the App Launcher, find and select **OmniStudio FlexCards**.
6. Click **insMTANewHireBulkEnrollmentCard**.
7. Click **Setup** and then click the **Edit** icon for **Enroll\_New\_Hire\_Channel:newHireBulkEnrollment Event Listener**.
    
    ![FlexCard Page with the Setup tab and its options highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/f/flexcard_nh.png)
8. For **Listener Properties**, in the **Flyout** field, enter the New Hire Enrollment OmniScript name. Then click **Save**.
    
    ![Listener Properties with the New Hire Enrollment OmniScript name in the Flyout field.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/e/event_name_nh.png)
9. Activate the card.
10. Add the card to the Account page where the Mid-Term Adjustments tab is configured. For **FlexCard Name**, enter insMTANewHireBulkEnrollmentCard.
    
    ![FlexCard Component added to the Account Page and FlexCard Name field updated with the OmniScript Name.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/add_flexcard_to_lwc_nh.png)
11. To launch the New Hire Enrollment OmniScript from the Mid-Term Adjustments tab, click **Bulk Enroll New Hire**.