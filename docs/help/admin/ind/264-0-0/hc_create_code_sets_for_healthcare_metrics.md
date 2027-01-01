---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b844a7c42ee2e95a4c32446de574fca5efb1d63769fc609d93b8296bd9296908
title: Create Code Sets for Health Care Metrics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_create_code_sets_for_healthcare_metrics.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_create_code_sets_for_healthcare_metrics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7588b55289e7e59e5c2d82d1a60499513d6c7696211e5a778433f2b5fb85f7ce
description: Code sets define the metrics that providers monitor in patients, for example, blood sugar, cholesterol level, and amount of exercise. Define the code sets your providers use with their patients.
products:
  - Health
release: "264"
---
# Create Code Sets for Health Care Metrics

Code sets define the metrics that providers monitor in patients, for example, blood sugar, cholesterol level, and amount of exercise. Define the code sets your providers use with their patients.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d229323e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d229323e66 ">To create Code Set records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d229323e66 ">Edit on CodeSet</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Code Sets**.
2. Click **New**.
3. Add a name for the Code Set, for example, Exercise.
4. If your organization uses standardized codes from a particular terminology system, enter that code in the **Code** field. Otherwise, enter any code such as Exercise.
5. For Code Set Type, select **None**.
6. Select **Active**.
7. Save your work.
8. Repeat these steps for all other healthcare metrics your providers monitor.