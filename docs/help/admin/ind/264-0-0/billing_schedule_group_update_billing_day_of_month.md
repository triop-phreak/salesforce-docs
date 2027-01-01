---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24add10e6046e64ffebce17d7d82bf7a09a44ac015766a8a31c72f69630b917c
title: Bill Day of Month
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_schedule_group_update_billing_day_of_month.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_schedule_group_update_billing_day_of_month.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf27766ea36abbf9bb600c990d71318d1589e45aebe986da7d25caeee027455c
description: Bill day of the month is the day of the month on which a recurring billing process is scheduled to occur to generate invoices from billing schedules.
products:
  - Revenue Cloud
release: "264"
---
# Bill Day of Month

Bill day of the month is the day of the month on which a recurring billing process is scheduled to occur to generate invoices from billing schedules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

## Eligibility Conditions for Updating Bill Day of Month

The bill day of month can be updated only if these conditions are met:

- The billing term unit of the billing schedule group can't be Milestone Plan.
- The billing method of the billing schedule group can't be Usage.
- The status of any of the billing schedules related to the billing schedule group can't be Processing or Error.

## Updating Bill Day of Month when Billing Type is Advance

If the bill day of month is updated when the billing type is Advance, the next billing date and the next charge date of the related billing schedules remain the same until invoices are generated for the first time. Updating the bill day of month results in these changes:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d247700e92">Result</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d247700e95">Example</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d247700e92 ">
              <p>When the target date is on the original next billing date:</p>
              <ul>
                <li>When an invoice is generated for the first time, it's generated for a partial
                  period. The start date of the partial billing period is the original next charge
                  date and the end date is based on the updated bill day of month.</li>

                <li>After invoices are generated for the first time, the next billing date and the
                  next charge date are updated based on the updated bill day of month.</li>

                <li>The subsequent invoice is generated for a complete period. The start date of
                  the complete billing period is based on the updated bill day of month and the
                  end date is one day before the next billing date.</li>

              </ul>
            </td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d247700e95 ">
              <p>The current month is January, the bill day of month is 17, and the billing
                frequency is monthly. So, the billing schedules have these values:</p>
              <ul>
                <li>Next Billing Date: 01/17/2025</li>

                <li>Next Charge Date: 01/17/2025</li>

              </ul>
              <p>The billing operations user has updated the bill day of month to
                25.</p>
              <p>The target date for generating invoices is 01/17/2025. So, when an
                invoice is generated on 01/17/2025, it's generated for the partial period of
                01/17/2025 to 01/24/2025.</p>
              <p>The next billing date is then updated to
                01/25/2025 and the next charge date is updated to 02/25/2025.</p>
              <p style="margin-bottom:0;">The subsequent
                invoice is generated for the period of 01/25/2025 to 02/24/2025.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d247700e92 ">
              <p>When the target date is on the updated next billing date:</p>
              <ul>
                <li>A partial invoice and a complete invoice are generated after the bill day of
                  month is updated.</li>

                <li>The start date of the partial billing period is the original next charge date
                  and the end date is based on the updated bill day of month.</li>

                <li>The start date of the complete billing period is based on the updated bill day
                  of month and the end date is one day before the next billing date.</li>

              </ul>
            </td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d247700e95 ">
              <p>The current month is January, the bill day of month is 17, and the billing
                frequency is monthly. So, the billing schedules have these values:</p>
              <ul>
                <li>Next Billing Date: 01/17/2025</li>

                <li>Next Charge Date: 01/17/2025</li>

              </ul>
              <p>The billing operations user has updated the bill day of month to
                25.</p>
              <p>The target date for generating invoices is 01/25/2024. So, when invoices
                are generated on 01/25/2025:</p>
              <ul>
                <li>An invoice is generated for the partial period of 01/17/2025 to
                  01/24/2025.</li>

                <li>An invoice is generated for the complete period of 01/25/2025 to
                  02/24/2025.</li>

              </ul>
              <p style="margin-bottom:0;">The next billing date is then updated to 02/25/2025 and the next charge date
                is updated to 02/25/2025.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Updating Bill Day of Month when Billing Type is Arrears

If the bill day of month is updated when the billing type is Arrears, it results in these changes:

- The next billing date of the related billing schedules is updated immediately.
- When invoices and billing period items are generated for the first time after the bill day of month is updated, they’re generated for a partial period.
- Subsequent invoices and billing period items are generated for complete periods.

For example, let's assume that the current month is January, the bill day of month is 17, and the billing frequency is monthly. So, the billing schedules have these values:

- Next Billing Date: 02/17/2025
- Next Charge Date: 01/17/2025

The billing operations user has updated the bill day of month to 25.

The target date for generating invoices is 02/25/2025. So, when an invoices are generated on 02/25/2025: it's generated for the partial period of 01/17/2025 to 01/24/2025.

- An invoice is generated for the partial period of 01/17/2025 to 01/24/2025.
- An invoice is generated for the complete period of 01/25/2025 to 02/24/2025.

The next billing date is updated to 03/25/2025 and the next charge date is updated to 02/25/2025.

The subsequent invoice is generated for the period of 02/25/2025 to 03/24/2025.