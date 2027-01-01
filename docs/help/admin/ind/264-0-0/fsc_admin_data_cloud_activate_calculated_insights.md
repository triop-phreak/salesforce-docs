---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b54ba097229230bf3cb09c32ba69226def44e77bb648f952dd979c7af18f623
title: Activate the Financial Services Cloud Calculated Insights (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_data_cloud_activate_calculated_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_cloud_activate_calculated_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: adda4b968bfbc6ccbe87df676cf40bf7163460f08c78c3bf0196ee8be90cbc97
description: Create a calculated insight from an installed Salesforce package in Data 360.
products:
  - Financial Services
release: "264"
---
# Activate the Financial Services Cloud Calculated Insights (Managed Package)

Create a calculated insight from an installed Salesforce package in Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><span>Financial Services Cloud</span> is available in Lightning Experience. </p>
              <p style="margin-bottom:0;">Available in:
                <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> editions
              </p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d302492e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d302492e76 ">To use <samp class="parmname">Data 360</samp> for <span>Financial Services Cloud</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d302492e76 ">
              <p>Salesforce org: Financial Services Cloud Extension OR FSC Sales OR FSC
                Service</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Cloud org: Data Cloud Architect</p>
            </td>

          </tr>
        </tbody>
      </table>

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

1. In Data 360, click the **Calculated Insights** tab.
2. Click **Next**.
3. Click **Create from a Data Kit**, then click **Next**.
4. Select the **Credit Card Use Ratio** calculated insight.
5. Click **Next**.
6. Click **Check Syntax**.
7. Click **Activate**.
8. In Schedule, select a time frame to publish the calculated insight.
9. Click **Enable**.
10. Complete the steps for these calculated insights:

#### See Also

- [Create a Calculated Insight from a Package](https://help.salesforce.com/s/articleView?id=data.c360_a_create_calculated_insight_from_package.htm&type=5&language=en_US)
- [Calculated Insights](https://help.salesforce.com/s/articleView?id=data.c360_a_calculated_insights.htm&type=5&language=en_US)