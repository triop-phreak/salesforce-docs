---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a23ab0e17abc6d585e8c6c2d6898aaaceb4a5fc78f4c808cfd8c0ab7b428250
title: Capture Compliance Activities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_engagement_execution_provider_compliance_capture_activities.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_engagement_execution_provider_compliance_capture_activities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ddf92ae5ad8ea897fb1082f1664c75a62d971f92d360b475fe1caf93260244d
description: On the Account Compliance tab, you see all account compliance records including the details about the cycles for each account compliance. Each account compliance has the compliance cycle list that is color-coded per the status of the cycle, such as upcoming, due soon, overdue. Create a visit if a cycle is upcoming or due soon, and record your observations for the visit's assessment task. If a compliance cycle reaches its end date without a completed visit, you can either create a visit or enter a reason to skip the visit.
products:
  - Life Sciences
release: "264"
---
# Capture Compliance Activities

On the Account Compliance tab, you see all account compliance records including the details about the cycles for each account compliance. Each account compliance has the compliance cycle list that is color-coded per the status of the cycle, such as upcoming, due soon, overdue. Create a visit if a cycle is upcoming or due soon, and record your observations for the visit's assessment task. If a compliance cycle reaches its end date without a completed visit, you can either create a visit or enter a reason to skip the visit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d204543e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d204543e68 ">To record compliance activities:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d204543e68 ">Life Sciences Field Sales Representative permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Account Compliance**.
    
    On a mobile device, go to the Account Compliance tab.
2. Select an account compliance record.
    
    All the compliance cycles for the account are shown.
3. Record your observations.
    1. To create a visit for a cycle that's due soon or upcoming, click **Create Visit**.
    2. Click the quick action to report compliance activities.
    3. Select the compliance program that you want to associate with the visit.
        
        You can see the fields based on the field set configured for the Assessment Task object. Enter the values or the required fields.
    4. Enter the details of the activity.
    5. Save your changes.
    6. Submit the visit.
        
        The status of the assessment task and the corresponding cycle of the associated compliance program changes to complete.
4. To skip a visit for a compliance cycle that reached its end date without a completed visit, perform these steps.
    1. Click **Skip Visit** for a cycle.
    2. Enter a reason for skipping the visit.
    3. Save your changes.
5. To stop cycles during an interruption, click **Stop Cycle**.
6. To resume cycles when a delivery resumes, click **Resume Cycle**.