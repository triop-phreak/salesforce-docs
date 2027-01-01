---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8613102cc7084f6512f9ccb63c60c89534e3e04bce61acb8a36aa902320fd725
title: Create a Lead Process for Lead Distribution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_lead_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_lead_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5896d75e5a59540792a634ed89f47ccf3f570372deabcb3f319925241a2000c9
description: A lead process allows you to define or customize status values or stages for leads.
products:
  - Experiences
release: "264"
---
# Create a Lead Process for Lead Distribution

A lead process allows you to define or customize status values or stages for leads.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46944e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46944e70 ">To create processes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46944e70 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Create a process called Lead Distribution and define the statuses that the lead can be in. When you select status values for a process, think of all the stages a lead goes through in the process.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_tip.png)

Tip To use more values than the primary process record provides, [customize the Lead Status picklist values](https://help.salesforce.com/articleView?id=editing_picklists_for_record_types_and_business_processes.htm&language=en_US) for leads before you create the lead process.

1. From Setup, enter Processes in the Quick Find box.
2. To [create a lead process](https://help.salesforce.com/articleView?id=creating_multiple_business_processes.htm&language=en_US), such as for lead distribution, select **Lead Processes**.
3. Select the stages best suited to the lead and your business needs.
4. Save the process.