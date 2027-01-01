---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 763ee5290d4e9b711fcb342239684039f26c5cdd880f5f8e2afa07252e97dace
title: Update Sample Limit Rules for Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_sample_limit_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_sample_limit_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cfd739c6f64ffacb367a6ee2391e1ad8d24e3e24ff5cbec86858248c6a6ed6ae
description: See the template and sample limit rules applied to each product. To help ensure your organization’s compliance with governmental regulations and organizational policies, customize sample limit rules for individual products.
products:
  - Life Sciences
release: "264"
---
# Update Sample Limit Rules for Products

See the template and sample limit rules applied to each product. To help ensure your organization’s compliance with governmental regulations and organizational policies, customize sample limit rules for individual products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d167456e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d167456e66 ">To manage sample limit rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d167456e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

You can update sample limit rules only for products assigned to the default generic template.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Sample Limits**, and then select **Sample Limit Rules**.
3. In the product hierarchy, search for products, or use the arrows to expand or collapse parent products.
4. To see a product's assigned template and sample limit rules, select a product in the hierarchy.
5. If the default generic template is assigned to the product, update its sample limit rules as needed.
    
    Enter or update the maximum limits for each visit and each period, and adjust the period start and end dates.
6. Save your changes.
7. Go to the Sample Limits Jobs page, and then run the [Assign Sample Limit Templates to Products](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_limits_update_job.htm&release=264.0.0&type=5 "To apply sample limits when new products are assigned to an existing sample limit template or when a product’s sample limit rules are updated, run the Assign Sample Limit Template to Products job. When you run this job, additional provider sample limit records are created for new products and existing provider sample limit records are updated based on updates to the template.") job.
    
    If accounts aren’t initialized with the sample limits for this product yet, run the [Assign Sample Limit Templates to Accounts](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_limits_initialize_job.htm&release=264.0.0&type=5 "To initialize the sample limit templates that are assigned to healthcare professional (HCP) and healthcare organization (HCO) accounts for the first time, run the Assign Sample Limit Templates to Accounts job. When you initialize the templates, provider sample limit records are created for each account and product based on the sample limit template and rules.") job instead.