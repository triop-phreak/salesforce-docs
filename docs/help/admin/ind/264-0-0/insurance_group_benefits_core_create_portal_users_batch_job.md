---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e38a974735d0f79de08a5ad56f413aff58643a469eedaddee4923f4189ca7acf
title: Configure the Batch Job to Create Portal Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_create_portal_users_batch_job.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_create_portal_users_batch_job.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f882dddd5a516fdb52540c6da7ac441f8575ae17582fa4deda88ba6d9e6fc0af
description: The out-of-the-box Group Enrollment batch job references the Group Enrollment flow that’s shipped out of the box and can’t be modified. Perform this task to ensure the batch job uses the flow that’s customized to create portal users.
products:
  - Insurance
release: "264"
---
# Configure the Batch Job to Create Portal Users

The out-of-the-box Group Enrollment batch job references the Group Enrollment flow that’s shipped out of the box and can’t be modified. Perform this task to ensure the batch job uses the flow that’s customized to create portal users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d360830e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d360830e70 ">To configure batch job for bulk enrollment</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d360830e70 ">Digital Insurance Group Enrollment, Digital Insurance Group Enrollment Customer
              Community, and Digital Insurance Group Enrollment Partner Community</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d360830e70 ">To configure batch job for individual enrollment</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d360830e70 ">Digital Insurance Group Enrollment, Digital Insurance Group Enrollment Customer
              Community, and Digital Insurance Group Enrollment Partner Community</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Batch Management, then select **Batch Management**.
2. Click **New**.
3. In the New batch job window, enter these details:
    
    - Name: Enter a name for the batch job
    - API Name: Enter and API name for the batch job
    - Process Type: Flow
    - Execution Process: Select the flow that’s configured to create portal users
    - Group: InsuranceGroupBenefits
    - Batch Size: 4
    - Retry Count: 1
    - Retry Interval: 1000
4. Click **Next** and then provide these values:
    
    - Flow Input Variable: groupCensusMemberId
    - Object: Group Census Member
    - Conditions:
        - Select Records When: All Conditions Are Met (AND)
        - Condition 1: Group Census ID Equals Input Variable groupCensusId
        - Condition 2: Association with Primary Member Equals Value Self
5. Save and then activate the batch job.