---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a64a31cdaa00e0b690542ce663309152233696dab157cd1e9c50c2f2d75caf3b
title: Turn On and Configure Score Writeback
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_referral_management_predictive_scoring_configure_writeback.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_predictive_scoring_configure_writeback.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2c0b8793700076a596d2ab0c2aa06fc41d71dd0c9e290ff766a1fe81c67a226
description: To show the score on each clinical service request, create a Copy Field Enrichment in Data 360 and give the integration user the Health Cloud permissions it requires.
products:
  - Health
release: "264"
---
# Turn On and Configure Score Writeback

To show the score on each clinical service request, create a Copy Field Enrichment in Data 360 and give the integration user the Health Cloud permissions it requires.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Available in: Lightning Experience</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions
              with Health Cloud and Data Cloud</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d155667e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d155667e79 ">To create a Copy Field Enrichment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d155667e79 ">Confirm the required permission with the product team.</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d155667e79 ">To assign permission set licenses and edit permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d155667e79 ">Confirm the required permission with the product team.</td>

          </tr>
        </tbody>
      </table>

Copy Field Enrichment (CFE) moves the model's score from the scoring DMO to the **Referral Score** field on the clinical service request. The writeback runs as a fixed Data Cloud integration user, not as you. If that user lacks the right Health Cloud permissions, the score doesn't appear on the CSR even when everything else looks healthy.

## Create the Copy Field Enrichment

To map the score to the CSR, create the enrichment in Data Cloud Setup.

1. In Data Cloud Setup, create a new Copy Field Enrichment.
2. For the source object, choose the scoring DMO for Clinical Service Request Scoring Data.
3. For the target, choose **Clinical Service Request**, and map the score to the **Referral Score** field.
4. For **ID Matching Method**, select **Use the Primary Key**, so that each row updates the correct record.
5. Save the enrichment, and start it.

## Assign the Integration User the Required Permissions

To let the writeback update clinical service requests, set up two permissions for the Customer 360 Data Platform Integration user (`cloud@<org>`), which works through the `sfdc_a360` permission set.

1. From Setup, open the `sfdc_a360` permission set.
2. Under **System Permissions**, turn on **Manage Health Cloud**.
3. From Setup, open **Users**, and open the integration user (`cloud@<org>`).
4. Assign the Health Cloud Platform permission set license to the user.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_tip.png)
    
    Tip Permission changes don't affect an enrichment that's already running. To apply them, fully stop the sync or enrichment, and then start it again.

## Verify the Writeback

To confirm that scores reach the CSR, check the field, the data, and the page layout.

1. To confirm that the Referral Score field exists, query `FieldDefinition` for `ClinicalServiceRequest` fields that match `%Referral%` in the Dev Console.
    
    ```
    SELECT QualifiedApiName FROM FieldDefinition
    WHERE EntityDefinition.QualifiedApiName = 'ClinicalServiceRequest'
      AND QualifiedApiName LIKE '%Referral%'
    ```
2. After a sync, run `SELECT COUNT(Id) FROM ClinicalServiceRequest WHERE ReferralScore != null` in the Dev Console.
    
    A count that's greater than zero and growing means that the writeback works.
3. Sign into your org as a referral coordinator, and open a scored Clinical Service Request. Confirm that **Referral Score** appears on the page layout and that the coordinator's profile can see it.

When the count is greater than zero and growing, and coordinators can see the field, setup is complete. The framework scores new requests in each sync cycle.