---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2811b33866dea1e1985ae5d6850f7d6a8bc943d28d2cb0f114651190c8d14cd
title: Update Billing Schedule Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_schedule_group_update.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_schedule_group_update.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e2a2019ccb3ea5a6f7c2039e54f9c03dbc12a7e729e526cd2a68a7f758e6ecf
description: Update billing schedule group fields at any time. You can update the billing day of month, next billing date override, billing and shipping addresses, tax treatment, and the payment term of a billing schedule group.
products:
  - Revenue Cloud
release: "264"
---
# Update Billing Schedule Groups

Update billing schedule group fields at any time. You can update the billing day of month, next billing date override, billing and shipping addresses, tax treatment, and the payment term of a billing schedule group.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37931e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37931e61 ">To update billing schedule groups:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37931e61 ">
              <p>Billing Admin permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Billing Operations User permission
                set</p>
            </td>
          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Billing Schedule Groups**.
2. Open the Billing Schedule Group record that you want to update.
3. Update the necessary fields.
4. Save your work.

- **[Bill Day of Month](https://help.salesforce.com/s/articleView?id=ind.billing_schedule_group_update_billing_day_of_month.htm&release=264.0.0&type=5)**  
    Bill day of the month is the day of the month on which a recurring billing process is scheduled to occur to generate invoices from billing schedules.
- **[Next Billing Date Override](https://help.salesforce.com/s/articleView?id=ind.billing_schedule_group_update_next_billing_date_override.htm&release=264.0.0&type=5)**  
    The next billing date override overrides the next billing dates of all the billing schedules.
- **[Billing Start Month](https://help.salesforce.com/s/articleView?id=ind.billing_schedule_group_update_billing_start_month.htm&release=264.0.0&type=5)**  
    The billing start month indicates the month when billing begins for an annual subscription. For example, if billing starts in January, the value is 1; if billing starts in June, the value is 6.