---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b683ac480036a9d5b6ef8bda04907095a9ce17630dd2fd31199b95b80fed641
title: Get Your Org Ready for Quote and Pricing Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_get_org_ready_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_get_org_ready_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 528a55fe070dbac4158bdbf81f6ec14af272f7b0d2c32f5c1a45f7de80c3c3e4
description: After you turn on Order Management, grant your quote and pricing users the access they need to work. Create custom user profiles, assign permission sets, and configure object-level, field-level, and sharing access so field reps and sales managers can view and edit quotes, pricing data, and related records without permission errors.
products:
  - Life Sciences
release: "264"
---
# Get Your Org Ready for Quote and Pricing Users

After you turn on Order Management, grant your quote and pricing users the access they need to work. Create custom user profiles, assign permission sets, and configure object-level, field-level, and sharing access so field reps and sales managers can view and edit quotes, pricing data, and related records without permission errors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Create Custom User Profiles for Quote and Pricing Users

Create custom user profiles for field reps and sales managers based on the Standard User profile. Associate the profiles with the corresponding user records, and give Read and View All permissions for Sales Transaction Type and Application Usage Assignments objects.

See [Create Custom Profiles for Customer Engagement Users](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_create_custom_profiles.htm&language=en_US&type=5).

## Assign Permission Sets to Quote and Pricing Users

Using Order Management requires multiple permission sets. Assign the necessary permission sets to users according to their roles. See [Assign Permission Sets to Life Sciences Customer Engagement Users](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_assign_permission_sets.htm&type=5&language=en_US).

Here's the list of Life Sciences Cloud permission sets your users require to access various Order Management features.

- Health Cloud Starter
- Life Sciences Core
- Life Sciences Field Sales Representative
- Product Catalog Management Viewer
- Document Builder User
- Price and Tax Calculation for Quoting
- Salesforce Pricing Runtime User

## Assign Object-Level Access to Quote and Pricing Users

Give your field reps Read and Edit permissions for these objects, so they can quote and price without hitting a permission error. See [Edit Object Permissions in Profiles](https://help.salesforce.com/s/articleView?id=platform.perm_sets_object_perms_edit.htm&type=5&language=en_US)

- Sales Transaction Type
- Application Usage Assignments

See [Manage Object Access in Object Manager](https://help.salesforce.com/s/articleView?id=platform.perm_object_access_summary.htm&type=5&language=en_US).

## Give Field-Level Permissions

Enable field-level security so your field reps can see calculated quote fields without being able to edit them.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85985e157">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85985e160">Field</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d85985e157 ">Quote</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85985e160 ">
              <ul>
                <li>Status</li>

                <li>GrandTotal</li>

                <li>CalculationStatus</li>

                <li>ValidationResult</li>

                <li>TotalPrice</li>

                <li>Subtotal</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d85985e157 ">QuoteLineItem</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d85985e160 ">
              <ul>
                <li>TotalLineAmount</li>

                <li>Subtotal</li>

                <li>NetUnitPrice</li>

                <li>NetTotalPrice</li>

                <li>TotalAdjustmentAmount</li>

                <li>TotalAdjustment</li>

                <li>PriceWaterfallIdentifier</li>

                <li>Discount</li>

                <li>DiscountAmount</li>

                <li>Margin</li>

                <li>MarginAmount</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

See [Set Field Permissions in Permission Sets and Profiles](https://help.salesforce.com/s/articleView?id=platform.users_profiles_fls.htm&type=5&language=en_US).

## Update Sharing Settings for Quote and Pricing Objects

Based on your business requirement, configure sharing settings for these objects that support your quote and pricing workflows.

- Quote
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)
    
    Important To make sure that field reps have access to quotes only from their territory, give Private access for Quote.
- Catalog
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note For field reps, give Public Read Only.
- Expression Set
- Price Adjustment Schedule
- Sales Transaction Type
- Product Territory Availability
- Product Territory Detailed Availability
- Product
- Life Science Stage Action
- Life Science Stage Object