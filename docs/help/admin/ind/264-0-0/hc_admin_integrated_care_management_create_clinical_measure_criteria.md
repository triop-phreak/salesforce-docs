---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34107c3827d4255f1857dc2bafaf8b5fc8d0c8956c5fe451067b864b5e0b97cb
title: Create Clinical Measure Criteria
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_integrated_care_management_create_clinical_measure_criteria.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_create_clinical_measure_criteria.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e8d5e587a9f3c351b5733845f58b1d3a5638328e42c6ecb0e16dde1247f03648
description: A clinical measure has specific criteria that provide a standardized framework to evaluate care gaps. Create a clinical measure criteria record for each criterion. A clinical measure criteria record represents the computable criteria of a measure that a patient’s data is evaluated against. You can associate a clinical measure criteria record with a clinical measure or a clinical measure criteria group.
products:
  - Health
release: "264"
---
# Create Clinical Measure Criteria

A clinical measure has specific criteria that provide a standardized framework to evaluate care gaps. Create a clinical measure criteria record for each criterion. A clinical measure criteria record represents the computable criteria of a measure that a patient’s data is evaluated against. You can associate a clinical measure criteria record with a clinical measure or a clinical measure criteria group.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33558e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33558e66 ">To create a Clinical Measure Criteria record:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33558e66 ">Read, Create, and Edit access on Clinical Measure Criteria</td>

          </tr>
        </tbody>
      </table>

For example, a hypertension clinical measure that assesses care gaps among patients whose blood pressure levels are outside the recommended threshold includes three criteria: patient age range, an existing diagnosis of essential hypertension, and a specific blood pressure observation during the measurement period. Create a clinical measure criteria record for each of the three criteria.

1. From the App Launcher, find and select **Clinical Measure Criteria**.
2. Click **New**.
3. Select **Clinical Measure** or **Clinical Measure Criteria Group** as the reference record type. Then, search for and select a reference record.
4. Select the criteria type.
5. Optionally, select a parent clinical measure criteria record.
6. Optionally, select a criteria code. This is a unique code you can add as a code set or code set bundle.
7. Optionally, select the aggregate method type used for the measure score.
8. Optionally, enter a description and an expression set, which is a Business Rules Engine component. Use expression sets to set up criteria as conditions. To learn how to use expression sets to set up clinical measure criteria as conditions to evaluate patient records, see: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/play_btn.png)Set Up a Measure to Evaluate Care Gaps](https://salesforce.vidyard.com/watch/ajLcXMj2iDE4NYAhtMkfFx).
9. Click **Save**.