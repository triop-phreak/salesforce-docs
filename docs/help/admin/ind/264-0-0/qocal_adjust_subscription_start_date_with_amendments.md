---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 955525de889677ab313083c1ea928a0899032a6a6492ab1a8783aa592e37bb22
title: Adjust Subscription Start Dates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_adjust_subscription_start_date_with_amendments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_adjust_subscription_start_date_with_amendments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ced33ff76751c5eacf4d3eb54950d0c1faa959bfe4fae6b18ee13b959fcc3eb
description: In subscription selling, it’s common to book a sale, but defer the start of the subscription for a future date. To adjust the start date, sales users can amend a subscription, provided the original start date hasn't occurred yet.
products:
  - Revenue Cloud
release: "264"
---
# Adjust Subscription Start Dates

In subscription selling, it’s common to book a sale, but defer the start of the subscription for a future date. To adjust the start date, sales users can amend a subscription, provided the original start date hasn't occurred yet.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d252723e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d252723e71 ">To amend start dates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d252723e71 ">
              <p>InitiateAmendment API permission set</p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Sales Rep permission group</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, review these requirements when adjusting subscription start dates.

- You can't amend the start dates of rampable products.
- You can change the start date only if the amendment start date is later than today's date.
- You change the start date multiple times, if necessary.

1. On the quotes page, find and review the quote where you want to adjust the start date of an asset.
2. On the Account page, under the Assets tab, select the asset included in your quote.
3. In the Managed Assets viewer, select **Amend** and select a new date.
4. To set the amendment start date, select one of these options.
    - **Use the subscription start date for the amendment start date**
    - Enter a new Amendment Date
5. Click **Submit**.