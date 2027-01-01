---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a9c2989df7e0cde5fcc1612c74b78a8e18834668e06ab02cc6e5b28d84313e0
title: Display Remote Monitoring Charts on the Patient Account Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_display_remote_monitoring_charts_on_the_patient_account_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_display_remote_monitoring_charts_on_the_patient_account_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2204130113b5470c3dda8c668af16d6641978c92fc593f24de4ec28095972273
description: Charts that show biometric data and health metrics such as heart rate, blood pressure, or blood glucose levels help care coordinators track patient health. Add the Remote Charting Component to the account page and verify field level security on health metric fields so care coordinators can see relevant patient data.
products:
  - Health
release: "264"
---
# Display Remote Monitoring Charts on the Patient Account Page

Charts that show biometric data and health metrics such as heart rate, blood pressure, or blood glucose levels help care coordinators track patient health. Add the Remote Charting Component to the account page and verify field level security on health metric fields so care coordinators can see relevant patient data.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d58591e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58591e66 ">To update
              Lightning pages in the Lightning app builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58591e66 ">Customize
              Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58591e66 ">To set field-level security:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58591e66 ">
              <p>Customize Application </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Profiles and Permission Sets</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Make sure your users have Read access to these fields in the Care Observation Standard Fields and Care Metric Standard Fields objects, so they can see the chart data.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d58591e120">Object</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d58591e123">Fields</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d58591e120 ">CareObservationStandardFields</td>

                <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d58591e123 ">
                  <ul>
                    <li>Id</li>

                    <li>Name</li>

                    <li>EffectiveDateTime</li>

                    <li>NumericValue</li>

                    <li>IsOutcomePositive</li>

                    <li>ExpectedValueId</li>

                    <li>HasMetExpectedValue</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d58591e120 ">CareMetricTargetStandardFields</td>

                <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d58591e123 ">
                  <ul>
                    <li>Type</li>

                    <li>NumericValue </li>

                    <li>UpperLimit </li>

                    <li>LowerLimit </li>

                    <li>IsOutcomePositive</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>
2. Add the Remote Monitoring Charts component to the patient account page.
    1. From Setup, in the Quick Find box, enter App Builder, and select **Lightning App Builder**.
    2. In the Lightning Pages list, click **Edit** next to the Account record page for patients.
    3. Drag the Remote Monitoring Charts component to the location where you want to display the charts.
        
        ![Remote Monitoring Charts Component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/lightning_rmcharts_l.png)
    4. Save your changes.