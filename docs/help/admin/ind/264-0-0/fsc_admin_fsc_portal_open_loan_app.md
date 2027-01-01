---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5dfb61536bde45d060846c39f7f94ba4bccc60333a5555b65eb6dbe3f0adb8a9
title: Open Loan Application
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_fsc_portal_open_loan_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_fsc_portal_open_loan_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb57fd5eb92424f022883d84cfaafab6d20da14aff958ee02b290447fd47aab3
description: The Open Loan Application component summarizes each non-closed application in a tile on the borrower's Profile page. Configure this component to display the Start New Application flow when the borrower has no applications in process.
products:
  - Financial Services
release: "264"
---
# Open Loan Application

The Open Loan Application component summarizes each non-closed application in a tile on the borrower's Profile page. Configure this component to display the Start New Application flow when the borrower has no applications in process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

The Open Loan Application component displays all non-closed loan applications as tiles on the borrower's profile page. Each tile displays application details including:

- The name of the loan (hyperlinked to the Applications page).
- The amortization type.
- The amortization term in months.
- The interest rate.
- The address of the property.

![Screenshot of open loan application tile](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/open_loan_application_tile.png)

It's helpful to configure the Open Loan Application component to display the Start New Application flow tile when the borrower has no open applications. Borrowers without open loan applications can then launch the new application flow from their Profile page.

![Configure a Start New Application Flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_example.png)

Configure a Start New Application Flow

From Setup, in the Quick Find box, enter Digital Experiences, and then select All Sites. On the All Sites page, click **Builder** next to your Client Portal site.

1. Launch the Financial Services Client Portal in Experience Builder.
2. Click **Preview**.
3. From the top menu of the Pages>User menu on the Home page, click **User Profile.**
4. On the Profile page, click **Back to Builder**.
5. Hover over and click the Open Loan Application component.![Screenshot of selecting open loan application component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/click_open_loan_application.png)
6. In the User Loan Application configuration panel, click the **Show Start New Application** checkbox. The enables the Start New Application flow tile to display when the borrower has no non-closed applications.
7. Optionally enter a title in the Open Application Title field
8. Optionally enter a label in the Start New Application label field.
9. Optionally enter a label in the Link Label field. The link is to the Residential Loan Application page, where borrowers can create a loan application.
10. Use the Color, Image, Image Layout, and Image Position controls to brand and customize the tile.
11. To display the Start New Application tile, click **Preview**.