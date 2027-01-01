---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21a82dd580a52bfd490f680e2bde29a9668cbeabb13134e9bf8abd20c03a439f
title: Renew a Sales Agreement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sa_user_renew_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sa_user_renew_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 37fea99e7f163947f40a8d4bed62c354d7e5aca943c6bb050376599709aa328c
description: Renew a sales agreement to create another sales agreement with the same products and attributes. You can renew a sales agreement when it’s active, under revision, or expired. When you renew a sales agreement, all products along with their initial planned quantities are copied into the new sales agreement. You can renew sales agreements based on the renewal period defined by your Salesforce admin.
products:
  - Manufacturing
release: "264"
---
# Renew a Sales Agreement

Renew a sales agreement to create another sales agreement with the same products and attributes. You can renew a sales agreement when it’s active, under revision, or expired. When you renew a sales agreement, all products along with their initial planned quantities are copied into the new sales agreement. You can renew sales agreements based on the renewal period defined by your Salesforce admin.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d66635e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66635e69 ">To modify sales agreement</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66635e69 ">Read, Edit permissions on Sales Agreement</td>

          </tr>
        </tbody>
      </table>

1. From the quick actions menu on a sales agreement record, click **Renew**.
2. Enter a name for the renewed sales agreement.
3. To determine the schedules of the renewed sales agreement, perform one of these steps.
    
    - If you’re renewing a one-time sales agreement, specify the start and end dates for the renewed sales agreement.
    - If you’re renewing a weekly, monthly, quarterly, or yearly sales agreement, specify the start date for the renewed sales agreement.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)
    
    Note The start date of the renewed agreement can be any date after the expiration of the current sales agreement.
4. Click **Renew**.
    
    A Sales Agreement record for the renewed sales agreement is created.

On a sales agreement record, you can view the links to the renewed-from and renewed-to sales agreements.

#### See Also

- [Define the Renewal Periods for Sales Agreements](https://help.salesforce.com/s/articleView?id=ind.admin_sales_agreements_renewal.htm&release=264.0.0&type=5 "Determine the start of the renewal period for all sales agreements in your Salesforce org. Specify how many days before a sales agreement’s end date the renewal period should start. The renewal period ends on the agreement’s end date. Users can renew a sales agreement only during its renewal period.")