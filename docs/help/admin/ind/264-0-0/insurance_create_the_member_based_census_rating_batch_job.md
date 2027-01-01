---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3c892656d07a5a638eab5e1c4183705e4c5366a26bce2bce392833a8af5df5d
title: Create the Member-Based Census Rating Batch Job
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_create_the_member_based_census_rating_batch_job.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_create_the_member_based_census_rating_batch_job.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 771a9f64eb6c3f4608b080a177015b1a17749907505417ab9b5811f96c561a3d
description: Create and configure a batch job to process member-based census ratings for large group quoting.
products:
  - Insurance
release: "264"
---
# Create the Member-Based Census Rating Batch Job

Create and configure a batch job to process member-based census ratings for large group quoting.

1. From Setup, in the Quick Find box, enter Batch Management, and then select **Batch Management**.
2. Click **New**. Enter these values:
    
     
    | Field | Value |
    | --- | --- |
    | Name | Member-Based Census Rating |
    | API Name | MemberBasedCensusRating |
    | Description | Performs member-based census rating. |
    | Process Type | Flow |
    | Execution Process | The flow you configured in [Configure the Generate Census Rating Flow](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_the_generate_census_rating_flow.htm&release=264.0.0&type=5 "Use this flow to compile available products for group census members and generate rating processes."). |
    | Group | Insurance |
    | Batch Size | 200 |
    | Retry Count | 1 |
    | Retry Interval | 1,000 |
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)
    
    Important Use these exact values.
3. Click **Next**, and then enter these values:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
              <col style="width:25%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d138102e217">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d138102e220">&nbsp;</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d138102e222">Value</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d138102e225">&nbsp;</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d138102e217 d138102e220 ">Flow Input Variable</td>

                <td data-label="Value" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d138102e222 d138102e225 ">
                  <kbd>groupCensusMemberId</kbd>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d138102e217 d138102e220 ">Object</td>

                <td data-label="Value" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d138102e222 d138102e225 ">
                  <kbd>Group Census Member</kbd>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="4" style="vertical-align:top;" headers="d138102e217 d138102e220 d138102e222 d138102e225 ">Conditions</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d138102e217 d138102e220 ">Select Records When</td>

                <td data-label="Value" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d138102e222 d138102e225 ">
                  <strong class="uicontrol">All Conditions Are Met (AND)</strong>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d138102e217 ">Resource: <kbd>Group Census ID</kbd></td>

                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d138102e220 ">Operator: <kbd>Equals</kbd></td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d138102e222 ">Type: <kbd>Input Variable</kbd></td>

                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d138102e225 ">Value: <kbd>groupCensusId</kbd></td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d138102e217 ">Resource: <kbd>Relationship to Primary Member</kbd></td>

                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d138102e220 ">Operator: <kbd>Equals</kbd></td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d138102e222 ">Type: <kbd>Value</kbd></td>

                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d138102e225 ">Value: <kbd>Self</kbd></td>

              </tr>
            </tbody>
          </table>
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_tip.png)
    
    Tip Create a **New Input Variable** for groupCensusId.
4. Save and activate the batch job.
    
    SEE ALSO
    
    [Batch Management](https://help.salesforce.com/s/articleview?id=ind.concept_batch_management.htm&type=5)