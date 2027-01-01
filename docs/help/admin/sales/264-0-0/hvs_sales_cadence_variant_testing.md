---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0eedaad8471435f1a915953287512d46392eb24a27a42dd6a99f3fb08823563b
title: Test Different Email Templates or Call Scripts on a Single Cadence Step
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/hvs_sales_cadence_variant_testing.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.hvs_sales_cadence_variant_testing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0cfd651e9b8272d5b1b40b62f5f1b998e1cbc03656a6bc4cebaa7a6aa57dd8f3
description: Use cadence steps to test different versions of an email template or a call script to see which is most effective with target prospects. The cadence sends each email or displays each call script according to the proportions that you choose when you build the cadence.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Test Different Email Templates or Call Scripts on a Single Cadence Step

Use cadence steps to test different versions of an email template or a call script to see which is most effective with target prospects. The cadence sends each email or displays each call script according to the proportions that you choose when you build the cadence.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <a href="https://www.salesforce.com/sales/engagement-platform/" target="_blank">Sales Engagement</a>, which is included with Sales in <strong>Performance</strong>, <strong>Einstein 1</strong>, and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service and Lightning Platform.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d67202e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67202e80 ">To create and edit cadences:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67202e80 ">
              <p>Sales Engagement Cadence Creator</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Sales Engagement Cadence Creator
                Included</p>
            </td>

          </tr>
        </tbody>
      </table>

To use variant testing in a cadence, Allow Email Template and Call Script Variant Testing must be turned on in Sales Engagement Setup. In most cases, this setting is turned on by default.

From Sales Engagement Setup, turn on **Allow Email Template and Call Script Variant Testing**. When managers add an email or call step to a cadence, they can include up to three email templates or call scripts for the step. They can specify the percentage of targets that see or hear each variant.

1. Create a cadence or click **Modify Steps** on an existing cadence record.
2. In the Cadence Builder, add an email or call step.
3. Add the first email template or call script that you want to test.
    
    Sales reps who work with the cadence must have access to each email template or call script.
4. Click **Add Template Variant**.
5. Choose the second email template or call script that you want to test.
6. Add a third variant if needed.
7. For each variant, enter the percent of emails to send or calls to make with each variant.
    
    The total of your split percentages must equal 100%.
    
    ![An email step with three template variants.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/high_velocity_sales/hvs_variant_testing.png)
8. Save your changes for the email or call step.

After you finish editing a new cadence, click **Activate**. If you’re editing an active cadence, click **Update**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note If a sales rep doesn’t have access to the email template that’s used for a step, an error appears in the Work Queue and on the target record. If you reassign the target to a different user with access, the error still appears, but the new assignee can send the email.

On the cadence record, the Engagement tab shows the amount of target engagement for each variant on each step.

![The Engagement tab on a cadence record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/high_velocity_sales/hvs_variant_engagement.png)