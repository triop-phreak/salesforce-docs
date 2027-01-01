---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 220980dcc84fac5cd12a4aaff984c3dd45566fded7b52e5f1596fd5c0ab225be
title: Mortgage Flow Launcher
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_fsc_portal_mortgage_launcher.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_fsc_portal_mortgage_launcher.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a394506e863220876d13b6f54a2f4cccc2a4513d051c64df194b18c1eb21bd8
description: The Mortgage Flow Launcher is preconfigured as a self-guided help request flow. Optionally configure it to add useful flows to Experience Builder pages.
products:
  - Financial Services
release: "264"
---
# Mortgage Flow Launcher

The Mortgage Flow Launcher is preconfigured as a self-guided help request flow. Optionally configure it to add useful flows to Experience Builder pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Screenshot of create a case tile](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/create_case_tile.png)

The Mortgage Flow Launcher's prebuilt Create a Case flow takes the customer through a self-guided help request journey.

- After launching the flow, the customer selects the financial account or loan application they need help with. The flow passes the record ID of the selected account or application to the next screen.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note If the customer has no registered accounts or loan applications, the flow skips the account selection step. The customer can then create a case that isn’t linked to an account or application record ID.
- The flow prompts the customer to enter details about the help request.
    
    ![Screenshot of flow prompting user to enter case details](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/case_details.png)
- The customer optionally uploads supporting documentation.
    
    ![Screenshot showing upload file dialog](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/case_upload.png)
    
    ![Screenshot showing file upload complete](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/case_upload_done.png)
- The flow affirms the case is created and presents a link to the case summary page. There, customers can update case details, and use Chatter to reach a customer relationship manager or loan officer.
    
    ![Screenshot showing account or application to select](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/case_click_here_for_details.png)

The underlying customer-guiding flow of the Mortgage Flow Launcher is suitable for a variety of journeys. You can quickly configure it to run other customer flows.

![Add an Assets and Liabilities Flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_example.png)

Add an Assets and Liabilities Flow

From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**. On the All Sites page, click **Builder** next to your Client Portal site.

1. In the Home>Residential Loan Application dropdown menu, click **Residential Loan Application Detail**.
2. From the Components panel, drag the Mortgage Flow Launcher to an editable space on the Residential Loan Application Detail page.
3. In the Flow dropdown of the Mortgage Flow Launcher panel, click **Assets and Liabilities**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note To see or modify the Assets and Liabilities component flow, click **Edit in Flow Builder**.
4. In the Title field, enter the title for the repurposed tile.
5. In the Subtitle field, enter a subtitle.
6. In the Button Label field, enter a button label that customers click to launch the flow.
7. To brand the tile, edit component properties and upload branded assets.

![Screenshot of assets and liabilities launcher.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/assets_liabilities_launcher.png)

![Add a Co-Borrower Information Flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_example.png)

Add a Co-Borrower Information Flow

From Setup, in the Quick Find box, enter Digitial Experiences, and then select **All Sites**. On the All Sites page, click **Builder** next to your Client Portal site.

1. In the Home>Residential Loan Application dropdown menu, click **Residential Loan Application Detail.**
2. From the Components panel, drag the Mortgage Flow Launcher to an editable space on the Residential Loan Application Detail page.
3. In the Flow dropdown of the Mortgage Flow Launcher panel, click **Borrower Information**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note To see or modify the Borrower Information component flow, click **Edit in Flow Builder**.
4. In the Title field, enter the title for the repurposed tile.
5. In the Subtitle field, enter a subtitle.
6. In the Button Label field, enter a button label that customers click to launch the flow.
7. To brand the tile, edit component properties and upload branded assets.

![Screenshot of the borrower information launcher.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/borrower_info_launcher.png)