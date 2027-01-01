---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d95d82510a2263b9d44c1749391908990d8cba5f531a69e7b3e0fc323c8bac9
title: Set Up Section Meeting Days for Advanced Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_set_up_meeting_days_for_advanced_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_meeting_days_for_advanced_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3c50137fd6d7a2db917d0acf1aeafec717e403440dfd039ec3514c184c0d267
description: Provide students with a search field based on section meeting days. To use the Section Meeting Days field in Advanced Search, grant field access and update the day-of-week fields on course offering schedule records by modifying a flow.
products:
  - Education
release: "264"
---
# Set Up Section Meeting Days for Advanced Search

Provide students with a search field based on section meeting days. To use the Section Meeting Days field in Advanced Search, grant field access and update the day-of-week fields on course offering schedule records by modifying a flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d147541e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d147541e71 ">To grant access to objects and fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d147541e71 ">Education Cloud Full Access</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d147541e71 ">To modify flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d147541e71 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

Before you start, [set up Advanced Search](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_advanced_search.htm&release=264.0.0&type=5 "Help students find course sections that meet their specific criteria by configuring Advanced Search. Then, make Advanced Search available on your Experience Cloud site.").

1. To make sure that students and staff can select meeting days in Advanced Search, give them access to the day-of-week fields on Course Offering Schedule.
    1. From Setup, find and select **Permission Sets**.
    2. Select the cloned version of a permission set that you assign to students and staff who use Course Search.
    3. Click **Object Settings**, select **Course Offering Schedules**, and then click **Edit**.
    4. For Field Permissions, select **Read Access** for Is Monday, Is Tuesday, Is Wednesday, Is Thursday, Is Friday, Is Saturday, and Is Sunday.
    5. Save your changes.
2. Modify the Student Information: Parse Recurrence Pattern flow to re-populate the day-of-week fields on existing course offering schedule records.
    1. From Setup, find and select **Flows**.
    2. Select **Student Information: Parse Recurrence Pattern**.
    3. Click **Save As New Flow**.
    4. Enter a label and API name.
    5. Click the **Start** element.
    6. In Set Entry Conditions, for Condition Requirements, select **None**.
        
        This change removes the formula in the original flow. Restore the formula after running the flow.
    7. Save and activate the flow.
3. Update all existing course offering schedule records to trigger the flow and bulk update the day-of-week fields.
    
    Use Data Loader, an Apex script, or another method of your choice.
4. Restore the entry conditions in the Start element after the bulk update completes.
    1. From Setup, find and select **Flows**.
    2. Select the version of the Student Information: Parse Recurrence Pattern flow that you modified.
    3. Click **Deactivate**.
    4. Click the **Start** element.
    5. In Set Entry Conditions, for Condition Requirements, select **Formula Evaluates to True**, and then enter the formula from the original flow.
    6. Save and activate the flow.