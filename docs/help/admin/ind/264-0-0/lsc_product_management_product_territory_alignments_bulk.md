---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5e35b469fd583c7e331daa504bb5a48b0f9e3f58508608addb6786508091082
title: Create Product Territory Alignments in Bulk
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_product_management_product_territory_alignments_bulk.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_product_management_product_territory_alignments_bulk.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f1630719a662d2394687fc33f5b9fba3fd0470986f672cff80476780831ed84
description: Import multiple product records from external systems, align them with territories, and create detailed availability records by using the Publish Draft Product Territory Alignments batch job.
products:
  - Life Sciences
release: "264"
---
# Create Product Territory Alignments in Bulk

Import multiple product records from external systems, align them with territories, and create detailed availability records by using the Publish Draft Product Territory Alignments batch job.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d225593e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d225593e66 ">To run batch jobs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d225593e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

In a bulk import, Product Territory Availability records are imported in the Draft state. If a status isn't provided, the system automatically assigns the Draft status to the record.

When you run a batch job, the system changes the status of the records from Draft to Active, and creates Product Territory Detailed Availability records for all child territories.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Product**, and then select **Product Alignment Job**.
3. Click **Run Now**.
    
    ![The batch job for product territory alignments, with the Run Now and Monitor Runs buttons](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/product_territory_alignments_bulk.png)
4. To check the status of the job, click **Monitor Runs**.