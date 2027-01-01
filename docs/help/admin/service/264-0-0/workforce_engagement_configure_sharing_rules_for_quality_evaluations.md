---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 073c21a1defe916c0245eb9a479981a176dcd2163ab8b62823382df5b9229167
title: Configure Sharing Rules for Quality Evaluations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/workforce_engagement_configure_sharing_rules_for_quality_evaluations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.workforce_engagement_configure_sharing_rules_for_quality_evaluations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 744a2959ffa35c5502c08e2c11be5a8a2ec5da94eb408688ad91dc421be325e8
description: Set up sharing rules to ensure that quality analysts have the necessary permissions to access and evaluate interactions owned by service representatives.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Configure Sharing Rules for Quality Evaluations

Set up sharing rules to ensure that quality analysts have the necessary permissions to access and evaluate interactions owned by service representatives.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.workforce_engagement_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the Salesforce user interfaces, editions, and add-ons that support Workforce Management and Quality Management">Supported Editions for Workforce Engagement Management</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d62855e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62855e60 ">To manage data sharing structures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62855e60 ">Quality Manager</td>

          </tr>
        </tbody>
      </table>

1. From **Setup**, in the **Quick Find box**, enter Sharing Settings.
2. In the Sharing Rules related list for Voice Calls, Messaging Sessions, or Cases, click **New**.
3. To set up sharing rules, provide these details, using Voice Call as an example:
    
    - Label: CallSharingNewRule
    - Rule Name: CallSharingNewRule
    - Rule Type: **Based on record owner**
    - Select records to be shared: Voice call owned by owners: Roles, APAC\_REP\_ROLE (This is the role associated with your reps.)
    - Select the users to share with: Share with: Roles, APAC\_QA\_ROLE (This is the role associated with the quality analyst for the rep team)
    - Select the level of access for the users: Access level: **Read Only**
4. Save your settings.
5. Repeat the previous steps for Messaging Session or Case.