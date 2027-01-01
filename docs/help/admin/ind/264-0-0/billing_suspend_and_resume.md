---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d97eb1a4103d9fa855ad7682e588220b26b8f4968974dc91c73b88e82a621d09
title: Manage Suspend and Resume Billing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_suspend_and_resume.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_suspend_and_resume.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d8340be8b5c3f32a18447908d449501ce9bad4bb5679e65593945ebcc2953eb
description: Suspend billing from an account or billing schedule group, then update the resumption date or cancel the suspension.
products:
  - Revenue Cloud
release: "264"
---
# Manage Suspend and Resume Billing

Suspend billing from an account or billing schedule group, then update the resumption date or cancel the suspension.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d149574e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d149574e72 ">To suspend and resume billing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149574e72 ">
              <p>You must have one of these permission sets.</p>
              <ul>
                <li>Billing Admin permission set</li>

                <li>Billing Operations User permission set</li>

                <li>Billing Customer Service User permission set</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Suspend Billing

You can suspend billing directly from an Account record or a Billing Schedule Group record.

1. From the App Launcher, find and select **Accounts** or **Billing Schedule Groups**.
2. Open the Account record or Billing Schedule Group record that you want to suspend billing for.
3. From the quick actions menu, click **Suspend Billing**.
4. Specify the suspension date.
    
    The suspension date can be the current date or a future date.
5. Specify the resumption date.
    
    The resumption date can be any date after the suspension date. If you don’t know when to resume billing, specify your best estimate. You can update the resumption date later from Resume Billing.
6. Click **Suspend**.

After you suspend billing, no invoices are generated for the account or billing schedule group between the suspension date and the day before the resumption date.

Suspending billing defers charges for that period—it doesn’t waive them. For how Billing evaluates suspensions with a target date, billing period count, and multiple suspensions, see [Understand Billing Suspensions and Target Date](https://help.salesforce.com/s/articleView?id=ind.billing_understand_billing_suspensions_and_target_date.htm&release=264.0.0&type=5 "Learn how Billing evaluates suspensions when invoice runs and the Invoice Creation API use a target date or billing period count.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Starting Winter ’27, Billing evaluates billing suspensions as of the target date, not the run date of the invoice batch run. If you already have suspension periods, invoice runs that use a target date can generate different invoices than before.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example A customer’s payment method fails on April 10, with recovery expected in 10 days. Specify the suspension date as April 10 and the resumption date as April 20. Invoices aren’t generated from April 10 to April 19 and then billing resumes from April 20.

## Resume Billing or Cancel Suspension

When an account or a billing schedule group is suspended for billing or scheduled to be suspended for billing in the future, the Resume Billing button appears on the Account record or the Billing Schedule Group record.

- To update the resumption date of billing during this period, click **Resume Billing**, update the resumption date, and click **Resume**.
- To cancel the suspension, click **Resume Billing**, select **Cancel suspension**, and click **Resume**.

After billing resumes, charges from the suspension period are billed. You can also include those deferred charges when an invoice run uses a target date on or after the resumption date. If you don’t want to include these charges, [issue a credit memo](https://help.salesforce.com/s/articleView?id=ind.billing_create_and_apply_credit_memos.htm&release=264.0.0&type=5 "Generate credit memos for an account and apply them to invoice and invoice lines that belong to the same account."). See [Understand Billing Suspensions and Target Date](https://help.salesforce.com/s/articleView?id=ind.billing_understand_billing_suspensions_and_target_date.htm&release=264.0.0&type=5 "Learn how Billing evaluates suspensions when invoice runs and the Invoice Creation API use a target date or billing period count.").

You can also suspend and resume billing by using the [Suspend Billing API](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_suspend_billing.htm) and the [Resume Billing API](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_resume_billing.htm).