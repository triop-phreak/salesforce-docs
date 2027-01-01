---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1819b626a79853d4d50faccdb9df96e3911f8848566894fd7b9085f3d125c187
title: Manage Sample Limit Template Product Assignments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_sample_limit_template_assignments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_sample_limit_template_assignments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 846ee3a1c719b26a1d4d7985ad038599878cb573bb3cda726abdfe991a9433ed
description: To enforce rules and manage distribution based on the template’s defined limits, assign sample limit templates to individual products or parent products and their child products.
products:
  - Life Sciences
release: "264"
---
# Manage Sample Limit Template Product Assignments

To enforce rules and manage distribution based on the template’s defined limits, assign sample limit templates to individual products or parent products and their child products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d191803e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d191803e66 ">To manage sample limit templates product assignments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d191803e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Admin Console**.
2. Select **Sample Limits**, and then select **Template Product Assignments**.
3. Select the template that you want to assign to products.
    
    If you select the default generic template or a custom generic template, you can modify the maximum quantity for each visit and period. You can also set the period start and end dates for the products that you select.
4. In the product hierarchy, search for products, or use the arrows to expand or collapse parent products.
5. Select the products to apply sample limit templates to.
6. Scroll to the bottom of the page and save your changes.
    
    When you save your changes, provider sample limit template assignment records are created automatically for each product and template. If you make changes to the templates, these records aren’t updated. Update provider sample limit template assignment records manually to reflect the updated template rules.
7. Go to the Sample Limits Jobs page and run the relevant job.
    - If this is the first time you’re assigning the template to a product, run the job to [initialize the template for accounts](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_limits_initialize_job.htm&release=264.0.0&type=5 "To initialize the sample limit templates that are assigned to healthcare professional (HCP) and healthcare organization (HCO) accounts for the first time, run the Assign Sample Limit Templates to Accounts job. When you initialize the templates, provider sample limit records are created for each account and product based on the sample limit template and rules.").
    - If the template already had a product assigned and you changed the assigned template, run the [Assign Sample Limit Templates to Products](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_limits_update_job.htm&release=264.0.0&type=5 "To apply sample limits when new products are assigned to an existing sample limit template or when a product’s sample limit rules are updated, run the Assign Sample Limit Template to Products job. When you run this job, additional provider sample limit records are created for new products and existing provider sample limit records are updated based on updates to the template.") job instead.

After you assign sample limit templates to products, make sure that users can access provider sample limit template assignments. [Update the sharing settings](https://help.salesforce.com/s/articleView?id=platform.admin_sharing.htm&language=en_US) for the provider sample limit template assignment object and set the default internal access to **Public Read Only**. Alternatively, share these records with each user manually.