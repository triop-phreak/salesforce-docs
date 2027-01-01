---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 87179afc3dc09e76239dfed096d2a92eea09af82563428aab876621d3739a4b1
title: Create Billing Policies, Treatments, and Treatment Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_policies_and_treatments_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_policies_and_treatments_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ce1b68cc06514fdde59e096df1e52c9b2e8497b687858f683f73e47063778f3
description: Define billing policies, treatments, and treatment items to generate invoices that suit your sales models.
products:
  - Revenue Cloud
release: "264"
---
# Create Billing Policies, Treatments, and Treatment Items

Define billing policies, treatments, and treatment items to generate invoices that suit your sales models.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d218822e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d218822e72 ">To create billing policies, treatments, and treatment items:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d218822e72 ">
              <p>Billing Admin permission set</p>
              <p> OR </p>
              <p style="margin-bottom:0;">Billing Operations User permission
                set</p>
            </td>

          </tr>
        </tbody>
      </table>

## Create Billing Policies

A billing policy is a group of billing treatments that consist of the rules to establish billing schedules for generating invoices. The billing policies are linked to products and applied to the resulting order product items.

1. From the App Launcher, find and select **Billing Policies**.
2. Click **New**.
3. Enter a name for the billing policy.
4. Select **Draft** as the status.
    
    You can create billing policies only in the Draft status when there are no related active billing treatments.
5. Select how you want to assign billing treatments to the order items associated with the billing policy.
    - To use the billing treatment mentioned in the Default Billing Treatment field, select **Default**.
    - To use the billing treatment of the related order product, select **Manual**.
    - To use the billing treatment of the legal entity, select **Legal Entity**.
6. Select a default billing treatment.
    
    To activate the billing policy, you must define a default billing treatment.
7. If necessary, enter a description.
8. Save your changes.

After you create a billing policy, create the related billing treatment.

## Create Billing Treatments

Billing treatments are the set of rules that determine how an order item is billed.

1. From the App Launcher, find and select **Billing Treatments**.
2. Click **New**.
3. Enter a name for the billing treatment.
4. Select the billing policy for the billing treatment.
    
    Multiple billing treatments are grouped to create a billing policy.
5. Select the legal entity.
6. Select **Draft** as the Status.
    
    You can create billing treatments only in the Draft status when there are no related active billing treatment items.
7. If necessary, enter a description.
8. If you don't want to create billing schedules for the order items related to the billing treatment, select **Yes** as the Exclude From Billing value.
9. Save your changes.

After you create a billing treatment, create and activate a related billing treatment item.

## Create Billing Treatment Items

Billing treatment items define how the order item’s total amount is distributed into billing schedules across the lifecycle of the order item.

You can create only one billing treatment item for each billing treatment.

1. From the App Launcher, find and select **Billing Treatment Items**.
2. Click **New**.
3. Enter a name for the billing treatment item.
4. Select a billing treatment for the billing treatment item.
5. Select **Active** as the status.
    
    You can create billing treatment items in the Draft state also.
6. Enter the processing order in which you want to create billing schedules for the treatment item.
7. If necessary, enter a description.
8. Select how you want to bill the customers.
    - To bill the order product in advance, select **Advance**. The product is billed on the date that falls on or before the start date of the order product. For example, if a monthly order starts on January 1 and the billing date is the 15th, the first billing date is December 15.
    - To bill the order product after its start date, select **Arrears**. The item is billed on the date that falls after the start date of the order product. For example, if a monthly order starts on January 1 and the billing date is the 15th, the first billing date is January 15.
    - If your billing is based on milestones, select **None** to align charges with milestones.
9. When billing schedule group and billing schedule have a shared field with different values, select **Billing Schedule Group** as the controller to use the group's value.
10. Save your changes.

The Zero Amount Behavior, Type, Percentage, Flat Amount, and Sequencing values aren't considered when generating invoices. However, you must specify these values because they’re required to create a billing treatment item.

After you create an active billing treatment item, update the status of the related billing treatment to Active, and then update the status of the related billing policy to Active.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note You can’t deactivate a billing treatment that is set as the default on an active billing policy.