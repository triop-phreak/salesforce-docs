---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ad371acdd80491f98d76d9da66cc69f69640abe013e9d6a9344bdb3d3cc71c5
title: Clone Enablement Measures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/enablement_clone_measure.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.enablement_clone_measure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 043d24c85c53833efc51a6195409ed01f71e0d1d98e14ee1f3c245d8bdb98693
description: Add measures quickly by cloning measures that are already created and modifying the cloned measures. Cloning measures is recommended for modifying prebuilt measures that come with the Enablement add-on license. You can clone valid measures from the Enablement Measures page regardless of the measure’s status. The cloned measures retain all details from the original measures.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Clone Enablement Measures

Add measures quickly by cloning measures that are already created and modifying the cloned measures. Cloning measures is recommended for modifying prebuilt measures that come with the Enablement add-on license. You can clone valid measures from the Enablement Measures page regardless of the measure’s status. The cloned measures retain all details from the original measures.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Enablement is available in <strong>Developer</strong> Edition with a limited number of add-ons. It is also available with Sales, Service, or the Salesforce Platform in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Einstein 1 Sales Edition</strong> Editions for an additional cost</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Enablement Lite is available with Sales in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Partner Enablement is available in <strong>Developer</strong> Edition with a limited number of add-ons. It is also available with Sales, Service, or the Salesforce Platform in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions for an additional cost. A <a href="https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&amp;language=en_US" target="_blank">supported PRM add-on license</a> is required.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16903e100">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16903e100 ">To clone measures:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16903e100 ">
              <p>Design and Deliver Enablement Programs</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Design and Deliver Enablement Lite
                Programs</p>
            </td>
          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Enablement Measures**.
2. From the Enablement Measures page, click the dropdown menu next to the measure that you want to clone.
3. Click **Clone**.
4. In the New Enablement Measure window, customize the new measure, and then save it.

The new measure is saved with a default status of draft. To make the new measure available for use in programs, activate it.

#### See Also

- [Outcomes, Milestones, and Measures](https://help.salesforce.com/s/articleView?id=sales.enablement_outcomes.htm&release=264.0.0&type=5 "Before you start assembling a program in Salesforce, identify your program goals, including the outcome you want users to achieve and the incremental milestones they complete along the way. And, learn how to define the criteria for measuring and tracking progress against your goals.")
- [Considerations for Creating and Editing Measures](https://help.salesforce.com/s/articleView?id=sales.enablement_measures_considerations.htm&release=264.0.0&type=5 "Work with your business operations expert and other Enablement team members to carefully identify the objects and fields you want to use for tracking job-related activity. Before you start creating or editing measures, review how you can safely modify prebuilt measures or measures that are already used in published programs. See how you can preview measures, handle invalid measures, and create more elaborate measures using related and custom objects.")
- [Create and Activate Enablement Measures](https://help.salesforce.com/s/articleView?id=sales.enablement_measures_create.htm&release=264.0.0&type=5 "Create measures that align with your company’s processes for tracking job-related activities. Specify the criteria for the object and fields that satisfy the activity you want to measure for Enablement program outcomes and milestones. Activate measures you create so that they’re available for use in programs.")