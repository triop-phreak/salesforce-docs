---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ffbff39c84a347051a605153c5e3bcd39d170ea5b2c5c7d05b4feb2c04befdb
title: Customize the Appeal Timeout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_financial_assistance_program_update_appeal_timeout.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_update_appeal_timeout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42a5248c88083fe4f85a3e703b1164981a152177d7775db2bbe177c617e8c65f
description: Every appeal against the rejection of a financial assistance program application gets timed out if there’s no action taken on it. Enable your patient service reps to customize the appeal timeout by updating flows and Integration Procedures.
products:
  - Life Sciences
release: "264"
---
# Customize the Appeal Timeout

Every appeal against the rejection of a financial assistance program application gets timed out if there’s no action taken on it. Enable your patient service reps to customize the appeal timeout by updating flows and Integration Procedures.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d199537e58">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d199537e58 ">To update a flow and an Integration Procedure: </td>
              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d199537e58 ">
                <p>Manage Financial Assistance Program permission set</p>
                <p>AND</p>
                <p>Industry Service
                  Excellence permission set</p>
                <p>AND</p>
                <p>OmniStudio Admin permission
                  set</p>
                <p>AND</p>
                <p style="margin-bottom:0;">Health Cloud Starter permission set OR Health Cloud Foundation
                  permission set</p>
              </td>
            </tr>
          </tbody>
        </table>

By default, the appeal gets timed out after 30 days of its creation, but you can customize this appeal timeout setting to suit your business needs.

## Update the Check Appeal Status And Take Action Flow

To update the appeal timeout, create a version of the Check Appeal Status and Take Action flow by editing its wait element value and unit of appeal timeout.

Prerequisite: Make sure that you already cloned and activated the Check Appeal Status and Take Action flow.

1. From Setup, in the Quick Find box, enter Flows and select it.
2. Open the Check Appeal Status and Take Action flow.
3. In Flow Builder, click **Wait for Appeal Action Response**.
4. Click **Edit Element**.
5. Under Wait Configurations, click **Appeal Timed Out**.
6. Click **Resume Event**.
7. Enter the offset number and offset unit in hours or days.
8. Save the flow as a new version, and then activate the flow.

## Create a Version of the LSAPEligibleRecommendedAssitancePrograms Integration Procedure

To update the appeal timeout used when recommending eligible assistance programs, create a version of the LSAPEligibleRecommendedAssitancePrograms Integration Procedure and update the ReapplyTimeout and DiffInDays input fields on its GetShowReapplyStatus remote action.

1. From the App Launcher, find and select **OmniStudio**.
2. Click the arrow next to OmniStudio FlexCards, and select **OmniStudio Integration Procedures**.
3. In the search bar, type and select **LSAPEligibleRecommendedAssitancePrograms**.
4. Click **LSAPEligibleRecommendedAssitancePrograms (Version 1)**.
5. Under Structure, click **Procedure Configuration**.
6. Click **Create Version**.
7. Click **GetShowReapplyStatus** Remote Action.
8. Under Additional Input, for ReapplyTimeout, enter the period after which you want to time out a financial assistance program appeal.
9. Set DiffInDays to true if the unit of meausre for timeout is in days, else set it to false.
10. Go to **Procedure Configuration**, click **Save**, and then click **Activate Version**.

## Create a Version of the GetApplicationTabDetails Integration Procedure

To update the appeal timeout shown on the application tab, create a new version of the GetApplicationTabDetails Integration Procedure and update the ReapplyTimeout and DiffInDays input fields on its ModifyStageAndStep remote action.

1. From the App Launcher, find and select **OmniStudio**.
2. Click the arrow next to OmniStudio FlexCards, and select **OmniStudio Integration Procedures**.
3. Search for and select **GetApplicationTabDetails**.
4. Click **GetApplicationTabDetails (Version 1)**.
5. Under Structure, click **Procedure Configuration**.
6. Click **Create Version**.
7. Click **ModifyStageAndStep** Remote Action.
8. Under Additional Input, for ReapplyTimeout, enter the period after which you want to time out a financial assistance program appeal.
9. Set DiffInDays to true if the unit of meausre for timeout is in days, else set it to false.
10. Go to Procedure Configuration, save your changes, and then activate the new version.

#### See Also

- [Automate Tasks with Flows](https://help.salesforce.com/s/articleView?id=platform.flow.htm&language=en_US)
- [Omnistudio](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&type=5&language=en_US)
- [Omnistudio Integration Procedures](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_integration_procedures_48334.htm&type=5&language=en_US)