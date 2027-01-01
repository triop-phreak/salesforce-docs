---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d624388e517a8c31f7f669276f01345f2b32eef4a3dbfd95285a6189e5b1f0e
title: Set Up Action and Recommendations List
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_mort_deploy_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_mort_deploy_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e2ccd101a15237f6ba03725355c0714e4c3df3118ac601e7023ec9c060fde3c
description: Create a list of flows to display to loan officers in the Actions and Recommendations list on residential loan application record pages.
products:
  - Financial Services
release: "264"
---
# Set Up Action and Recommendations List

Create a list of flows to display to loan officers in the Actions and Recommendations list on residential loan application record pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Recommendations, and select **Actions & Recommendations**.
2. Click **New Deployment** and then click **Next**.
3. Enter a label and an API name for your deployment, select **Flows and quick actions**, and click **Next**.
4. Under Available Objects, enter Residential Loan Application and select **Residential Loan Application**.
5. To add Residential Loan Application to the Selected Objects list, click the right arrow and click **Next**.
6. Under All Actions, drag the **Lender Loan Information - Flow** or your customized lender loan flow into the Top Pinned Actions & Recommendations box and click **Next**.
7. Under All Actions, drag the **Borrower Information - Flow** or your customized borrower flow into the Top Pinned Actions & Recommendations box.
8. Under All Actions, drag the **Assets and Liabilities - Flow** or your customized assets and liabilities flow into the Top Pinned Actions & Recommendations box.
9. On the Select actions to add page, click the checkbox to the left of Action Label to deselect all actions.
10. Under Action Label, select Assets and Liabilities, Borrower Information, Lender Loan Information and other actions that you want available from a Residential Loan Application record.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note If you have created customized versions of the mortgage flows, select those flows instead of the standard flows.
11. Click **Save** and then click **Go to Lightning App Builder**.
12. On the Lightning App Builder page, click **New**.
13. Select **Record Page**, and click **Next**.
14. Enter Residential Loan Application Record Page for label, set Object to Residential Loan Application, and click **Next**.
15. Click **CLONE SALESFORCE DEFAULT PAGE** and then click **Done**.
16. Drag the Actions & Recommendations component into the right column.
17. In the Actions & Recommendations properties pane, set Actions & Recommendations Deployment to the deployment you created.
18. Click **Save** and then click **Activate**.
19. On the Activation page, click **Assign as Org Default**, and then click **Save**.

After you’ve set up your Action and Recommendations List, set up Document Types for Document Checklist Items.

#### See Also

- [Set Up Document Types](https://help.salesforce.com/s/articleView?id=ind.admin_define_doctypes.htm&type=5&language=en_US)