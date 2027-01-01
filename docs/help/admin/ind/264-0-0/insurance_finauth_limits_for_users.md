---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 983203b93cf27748e78fede7ba3cdf942c3095bbf480dc06288e8aa51adfb07f
title: Set Limits on Amounts Users Can Pay and Approve
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_finauth_limits_for_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_finauth_limits_for_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f429b6f04d90d55599dc4699b6e45b87956b82650d095a7b2c4d60b0d19adeb
description: Limit how much users can pay or approve for each type of financial activity by using User Financial Authority records.
products:
  - Insurance
release: "264"
---
# Set Limits on Amounts Users Can Pay and Approve

Limit how much users can pay or approve for each type of financial activity by using User Financial Authority records.

**Before You Begin**

Create a plan.

- Consider the reporting structure of your claim team and define a role hierarchy that aligns with it. You can also configure sharing rules to grant read-only access of User Financial Authority records to subordinates. When you create User Financial Authority records, start with the team members at the top of the reporting structure. For example, create a record for the vice president first, then the supervisor, then the claims adjusters who report to the supervisor. Otherwise, validation errors can occur when users edit maximum approval amounts greater than their own.
- Decide whether to configure user payment and approval limits per product. Setting up a single product-neutral limit is faster because you create fewer User Financial Authority records. Setting up product-specific limits gives you more granular control over approval limits.

![User Financial Authority Recently Viewed list](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/ufa_recentlyviewed.png)

1. From the App Launcher, find and select **User Financial Authorities**.
2. Click **New** or click the User Financial Authority to edit.
    
    You can edit records with a Maximum Approval Amount equal to or less than your own. You can't edit your own User Financial Authority record.
3. Enter details about the user's financial authority.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d326387e105">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d326387e111">
                  <p style="margin-bottom:0;">Value</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d326387e105 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Name</strong>
                  </p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d326387e111 ">
                  <p>A name that describes the user financial authority. </p>
                  <p style="margin-bottom:0;">Example: <kbd>Claim Coverage - Loss - Auto Product - 1,000</kbd> </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d326387e105 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">User</strong>
                  </p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d326387e111 ">
                  <p style="margin-bottom:0;">The user associated with the user financial authority.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d326387e105 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Evaluation Method</strong>
                  </p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d326387e111 ">
                  <p style="margin-bottom:0;"><kbd>Claim Coverage Valuation.</kbd>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d326387e105 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Financial Type</strong>
                  </p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d326387e111 ">
                  <p style="margin-bottom:0;"><kbd>Claim Loss</kbd> or <kbd>Claim Expense</kbd>, based on whether the <strong class="uicontrol">Maximum Approval Amount</strong> applies to loss or expense payments.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d326387e105 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Product</strong>
                  </p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d326387e111 ">
                  <p>The product associated with the user financial authority. You can leave this blank to have the same limit apply to all products. </p>
                  <p style="margin-bottom:0;">The system prevents you from creating active records that cause conflicts at runtime. So for a given user and financial type, you can't have a product-specific record and a product-neutral record with overlapping effective dates.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d326387e105 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Maximum Approval Amount</strong>
                  </p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d326387e111 ">
                  <p style="margin-bottom:0;">The maximum monetary amount a user can approve for a financial activity.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d326387e105 ">
                  <p style="margin-bottom:0;"><strong class="uicontrol">Start Date</strong>, <strong class="uicontrol">End Date</strong></p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d326387e111 ">
                  <p>Date range when the user financial authority is in effect.</p>
                  <p style="margin-bottom:0;">Services evaluate these dates at runtime. For example, if you update the end date to the current date, it affects the user's ability to pay and approve amounts immediately. </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d326387e105 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">Currency ISO Code</strong>
                  </p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d326387e111 ">
                  <p style="margin-bottom:0;">The currency of the Maximum Approval Amount.</p>
                </td>

              </tr>
            </tbody>
          </table>
    
    ![User Financial Authority record that sets an approval limit of $400](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/ufa_claimadj1loss.png)
4. Click **Save**.