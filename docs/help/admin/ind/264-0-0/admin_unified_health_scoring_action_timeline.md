---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cfdb2a963313665760f10fbc1744423ac94499c410382ac237c9bafe90130ab6
title: Configure an Actions Timeline
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_unified_health_scoring_action_timeline.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_unified_health_scoring_action_timeline.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa6a1b50b5a3a6b9b60c1b60d54d90232a44f93acb89baf385be73ffd3d121f4
description: Use the Enhanced Timeline component to visually represent your users’ healthcare interventions with their patients or members chronologically.
products:
  - Health
release: "264"
---
# Configure an Actions Timeline

Use the Enhanced Timeline component to visually represent your users’ healthcare interventions with their patients or members chronologically.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d166267e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d166267e60 ">To configure a Timeline</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d166267e60 ">Read and Edit access for objects you’re including on the Timeline</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d166267e60 ">To add the Timeline component to a record page</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d166267e60 ">Health Cloud Admin permission set</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d166267e60 ">Customize Application</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d166267e60 ">Edit access for the page layout of the object to which you’re adding the
              component</td>

          </tr>
        </tbody>
      </table>

The chronological view, together with the score history graph on the Score Details for Unified Health Scoring component, helps users understand how their interventions affect a patient or member’s health. Configure this view by creating a timeline for the Account object with the Health Score Action Log object as the related object.

1. [Enable Enhanced Timeline and create a timeline configuration](https://help.salesforce.com/s/articleView?id=ind.timeline_client_information.htm&type=5&language=en_US).
    
    For Timeline Object Name, select Account. For Related Object, select Health Score Action Log.
2. [Add the new timeline to an Account record page](https://help.salesforce.com/s/articleView?id=ind.timeline_salesforce_users.htm&type=5&language=en_US).
    
    For the best experience, we recommend placing the timeline next to the Score Details for Unified Health Scoring component.