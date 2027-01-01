---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9868cdf53a4ac3afd5b4e2078414a2b87fab8a0aa5b6c266e05a3d960993741d
title: Get Application Version Comparison
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_get_application_version_comparison.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_get_application_version_comparison.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c29c7a002eb3b388862244eb65568432ffdc7e00bdfc9a08a41a8f38af8e218
description: On an individual application record page, get an AI-generated comparison of the assessments completed by the constituent for a benefit application. Find the changes in the information provided by the constituent and determine how the changes affect their benefit eligibility.
products:
  - Public Sector
release: "264"
---
# Get Application Version Comparison

On an individual application record page, get an AI-generated comparison of the assessments completed by the constituent for a benefit application. Find the changes in the information provided by the constituent and determine how the changes affect their benefit eligibility.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45469e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45469e60 ">To compare benefit application versions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45469e60 ">
              <p dir="ltr">Program and Benefit Management Access permission set</p>
              <p dir="ltr">AND</p>
              <p dir="ltr">Benefit Disbursement Access permission set</p>
              <p dir="ltr">AND</p>
              <p style="margin-bottom:0;" dir="ltr">Einstein for Service Innovations permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Public Sector: Benefit Management**.
2. On the Individual Application tab, select an application for benefits.
3. On the Get Einstein Insights pane, acknowledge the disclaimer about using AI-generated responses.
4. From the prompt-template dropdown, select **Compare Application Versions**.
5. View the AI-generated comparison of the assessments related to the benefit application.
6. Copy or edit the comparison as required.
7. To store the comparison in the Application Changes Overview field, click **Save**.
8. To generate the comparison again, click **Go**.