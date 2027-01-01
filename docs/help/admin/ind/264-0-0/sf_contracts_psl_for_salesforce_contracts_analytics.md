---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9bec9c9523afa7fcf896871554022df2d9bbbb04d56d550a232bbabdf368f293
title: Permission Set Licenses for Salesforce Contracts Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_psl_for_salesforce_contracts_analytics.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_psl_for_salesforce_contracts_analytics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 282083cbdf37fc08fb6d71a76f64fa98ef4bef8e7084fe6ed3d80d06a2e6e0f2
description: Either Revenue Intelligence PSL or CRM Analytics Plus PSL must be available alongside CLM Analytics PSL, which is bundled with all Industry Analytics SKUs. Your subscription determines which PSLs are accessible for user assignment.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Permission Set Licenses for Salesforce Contracts Analytics

Either Revenue Intelligence PSL or CRM Analytics Plus PSL must be available alongside CLM Analytics PSL, which is bundled with all Industry Analytics SKUs. Your subscription determines which PSLs are accessible for user assignment.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Licenses to Access Salesforce Contracts Analytics ">
        <caption>Required Licenses to Access Salesforce Contracts Analytics </caption>
        <colgroup>
          <col style="width:20%">
          <col style="width:15%">
          <col style="width:15%">
          <col style="width:20%">
          <col style="width:30%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6163e48">AddOn License</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6163e51">Platform License</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6163e54">Permission Set License </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6163e57">Included Permission Set</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6163e60">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="AddOn License" class="slds-cell-wrap" style="vertical-align:top;" headers="d6163e48 ">CRM Analytics Plus (EinsteinAnalyticsPlus)</td>

            <td data-label="Platform License" class="slds-cell-wrap" style="vertical-align:top;" headers="d6163e51 ">CRM Analytics Plus (EinsteinAnalyticsPlus)</td>

            <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d6163e54 ">CRM Analytics Plus (EinsteinAnalyticsPlus)</td>

            <td data-label="Included Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d6163e57 ">
              <ul>
                <li>CRM Analytics Plus User (EinsteinAnalyticsPlusUser)</li>

                <li>
                  <p>CRM Analytics Plus Admin (EinsteinAnalyticsPlusAdmin)</p>
                </li>

              </ul>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6163e60 ">
              <ul>
                <li>Allows users to view the CRM Analytics platform.</li>

                <li>
                  <p>Allows admin users to view, create, edit, and delete assets in the CRM Analytics platform.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="AddOn License" class="slds-cell-wrap" style="vertical-align:top;" headers="d6163e48 ">CLMAnalytics permission set license is part of multiple AddOns.</td>

            <td data-label="Platform License" class="slds-cell-wrap" style="vertical-align:top;" headers="d6163e51 ">Salesforce Contracts Analytics (InsightsClmAnalytics)</td>

            <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d6163e54 ">Salesforce Contracts Analytics App (CLMAnalytics)</td>

            <td data-label="Included Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d6163e57 ">
              <ul>
                <li>Salesforce Contracts Analytics User (CLMAnalyticsUser)</li>

                <li>
                  <p>Salesforce Contracts Analytics Admin (CLMAnalyticsAdmin)</p>
                </li>

              </ul>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6163e60 ">
              <ul>
                <li>Allows users to view the Salesforce Contracts Analytics dashboards.</li>

                <li>
                  <p>Allows admin users to view, create, edit, and delete the Salesforce Contracts Analytics dashboards.</p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Addons that include the CLMAnalytics permission set licenses are:

- CGAnalyticsPlus
- EducationAnalytics
- FSCAnalyticsPlus
- HealthCareAnalyticsPlus
- ManufacturingAnalyticsPlus
- RevenueIntelligenceCG
- RevenueIntelligenceComms
- RevenueIntelligenceEandU
- RevenueIntelligenceFins
- RevenueIntelligenceHealth
- RevenueIntelligenceMFG
- SustainabilityAnalyticsBase1
- SustainabilityAnalyticsBase3
- SustainabilityAnalyticsBase5
- TCRMforComms
- TCRMforEandU
- TCRMforSustainability

To view the Salesforce Contracts Analytics setup page, you need these platform licenses.

 
| Platform License | Description |
| --- | --- |
| InsightsClmAnalytics | Enables Salesforce Contracts Analytics App features in the org. |
| EinsteinAnalyticsPlus | Enables setting up the Salesforce Contracts Analytics App in the org. |