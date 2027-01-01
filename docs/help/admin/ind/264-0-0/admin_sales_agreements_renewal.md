---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8b667c58b227bd748d28375d769ce6538a2630ccb810c875132b3fdae4fd9ca
title: Define the Renewal Periods for Sales Agreements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_sales_agreements_renewal.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_sales_agreements_renewal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cbb8468d3519c0695afaf239ae380631ffaa34ffcee68878a4369a3c07fdeae4
description: Determine the start of the renewal period for all sales agreements in your Salesforce org. Specify how many days before a sales agreement’s end date the renewal period should start. The renewal period ends on the agreement’s end date. Users can renew a sales agreement only during its renewal period.
products:
  - Manufacturing
release: "264"
---
# Define the Renewal Periods for Sales Agreements

Determine the start of the renewal period for all sales agreements in your Salesforce org. Specify how many days before a sales agreement’s end date the renewal period should start. The renewal period ends on the agreement’s end date. Users can renew a sales agreement only during its renewal period.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d104236e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104236e72 ">To renew sales agreements:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104236e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. In Setup, in the Quick Find box, enter Sales Agreements, and then select **Sales Agreements**.
2. In the Renewal Days field of the Renewal Period Start section, enter the number of days before the sales agreement end date from when you want to start the renewal period.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_example.png)

Example For example, if the end date of a sales agreement is December 31 and the defined renewal days is 30, users can renew the sales agreement from December 1.

#### See Also

- [Renew a Sales Agreement](https://help.salesforce.com/s/articleView?id=ind.sa_user_renew_task.htm&release=264.0.0&type=5 "Renew a sales agreement to create another sales agreement with the same products and attributes. You can renew a sales agreement when it’s active, under revision, or expired. When you renew a sales agreement, all products along with their initial planned quantities are copied into the new sales agreement. You can renew sales agreements based on the renewal period defined by your Salesforce admin.")