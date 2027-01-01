---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51f01beaaa20494345d66e6d47633ddfb2988bb542ad34c0626400f80552fff9
title: Assign Sample Limit Templates to Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_sample_limits_update_job.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_sample_limits_update_job.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f603adcbb99b9bf65c10be0b312d545691ac8565b6365499e01223c572430c5b
description: To apply sample limits when new products are assigned to an existing sample limit template or when a product’s sample limit rules are updated, run the Assign Sample Limit Template to Products job. When you run this job, additional provider sample limit records are created for new products and existing provider sample limit records are updated based on updates to the template.
products:
  - Life Sciences
release: "264"
---
# Assign Sample Limit Templates to Products

To apply sample limits when new products are assigned to an existing sample limit template or when a product’s sample limit rules are updated, run the Assign Sample Limit Template to Products job. When you run this job, additional provider sample limit records are created for new products and existing provider sample limit records are updated based on updates to the template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d57673e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57673e66 ">To run sample limit jobs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57673e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Run this job only after you assign a sample limit template to a new product or after you update limits for an existing product.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Sample Limits**, and then select **Sample Limit Jobs**.
3. Under Assign Sample Limit Template to Products, click **Run Now**.
4. Select the template that you assigned to a product or that you updated sample limit rules for.
    
    Only the products that are assigned to the template appear in the list of available products.
5. Move the products with newly assigned templates or updated rules to the Selected Products section.
6. To determine how many sample limits to update, adjust the batch size.
7. Run the job.
    
    The job runs asynchronously. To see the job’s status, monitor the list on the Sample Limit Jobs page.
    
    In the Sample Limits Job log, this job’s name is SampleLimitJobUpdate. Running the job creates two entries in the log, one to track the sample limit records created and one to track updates to the created records. The number of records processed in each job can be different if there aren’t records to update.

#### See Also

- [Manage Sample Limit Template Product Assignments](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_limit_template_assignments.htm&release=264.0.0&type=5 "To enforce rules and manage distribution based on the template’s defined limits, assign sample limit templates to individual products or parent products and their child products.")
- [Update Sample Limit Rules for Products](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_limit_rules.htm&release=264.0.0&type=5 "See the template and sample limit rules applied to each product. To help ensure your organization’s compliance with governmental regulations and organizational policies, customize sample limit rules for individual products.")