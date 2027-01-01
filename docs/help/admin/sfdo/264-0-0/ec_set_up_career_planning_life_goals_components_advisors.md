---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f81548654a24b385114f00f85691f61cb5edcee9cf493c59585a4409099e9f6
title: Set Up Career Planning and Life Goals Components for Advisors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_set_up_career_planning_life_goals_components_advisors.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_career_planning_life_goals_components_advisors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 449b1c237dfb58311349a8c6d47c4703bbc0e5ac346545cd699e82d179a40980
description: Give advisors the tools to manage student progress by adding career planning and life goals features to the Student Success app.
products:
  - Education
release: "264"
---
# Set Up Career Planning and Life Goals Components for Advisors

Give advisors the tools to manage student progress by adding career planning and life goals features to the Student Success app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions"><caption>Required Editions</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d131651e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d131651e78 ">To set up your org and configure apps with Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d131651e78 ">Education Cloud Full Access permission set</td>

          </tr>
        </tbody>
      </table>

1. Configure Resume Assessment and View Assessment pages for the Student Success app.
    1. From Setup, in the Quick Find box, enter App Builder, and then select **Lightning App Builder**.
    2. Click **New**.
    3. Select **App Page** and then click **Next**.
    4. For Label, enter Resume Assessment and then click **Next**.
    5. Select a layout and click **Done**.
    6. From the Components list, drag the **Omniscript for Experience Cloud** component onto the canvas.
    7. Save your changes.
    8. Click **Activate**, and add the Resume Assessment page to the Student Success app.
    9. Save your changes.
    10. Copy and save the API name of the new page, which you need later when configuring the Student Assessment component.
    11. Similarly, create a View Assessment app page and add it to the Student Success app.
2. Configure the case record page in the Student Success app so advisors can see all relevant information on the Case record.
    1. From the App Launcher, find and select **Cases**.
    2. Click any case to view its record page.
    3. Click **Setup**, and then select **Edit Page**.
    4. In Lightning App Builder, drag and drop the Student Competencies component onto the page.
    5. Save your changes.
    6. Repeat the steps for Student Involvement Groups, Student Goals, and Student Assessments components.
    7. When configuring the Student Assessments component, enter the API names for the Resume Assessment and View Assessments app pages that you created earlier.