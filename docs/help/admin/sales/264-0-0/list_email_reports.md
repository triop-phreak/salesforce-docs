---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d2dea60cd92179e5e7b94d1527f49f7425c8d30530e78285579f42014019b18
title: Report on List Emails
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/list_email_reports.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.list_email_reports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25031a6ed12cf4fd72b4c1c1e0b54d70ce85b30ec504a27b26809cbff82d0151
description: Use reports to see which list emails and senders are most engaging.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Report on List Emails

Use reports to see which list emails and senders are most engaging.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Essentials, Professional, Enterprise, Performance, and Unlimited editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d129334e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d129334e54 ">To run reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d129334e54 ">Create and Customize Reports and Report Builder</td>

          </tr>
        </tbody>
      </table>

The list emails report shows list email records.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_tip.png)

Tip If you want an overview of all sent email, including emails sent via list email, look at activity reports.

1. From Setup, in the Quick Find box, enter Report Types, then select **Report Types**.
2. Click **New Custom Report Type**.
3. Select **List Emails** as the Primary Object. Complete the fields and click **Next**.
4. Optionally, select the **List Email Sent Results** secondary object and save the report.
    
    List Email Sent Results includes these fields:
    
    - Email address
    - Status
    - Failure reason

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_example.png)

Example Use custom list email reports to answer questions such as:

- Which list emails generated the most engagement?
- Which rep sends the most effective list emails?