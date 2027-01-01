---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e93de43a9f94c7caf6513c2dc1a3429827958e6047ba282ad673f73e1adf0974
title: Schedule Home Healthcare Visits with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_home_health_schedule_visits_agentforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_home_health_schedule_visits_agentforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bcea753f71c2ef45454f65b3c2b5eb117815b3f5286a9807c5e48e8cc791276e
description: Use Agentforce to schedule and manage home healthcare visits in one conversation, without navigating multiple pages and steps.
products:
  - Health
release: "264"
---
# Schedule Home Healthcare Visits with Agentforce

Use Agentforce to schedule and manage home healthcare visits in one conversation, without navigating multiple pages and steps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, Home Health, and Agentforce for Health Cloud add-on licenses. Requires each user to have the Agentforce for Health Cloud add-on to access the agent action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d176349e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d176349e66 ">To schedule home healthcare visits:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d176349e66 ">
              <p>Context Service Runtime</p>
              <p>AND</p>
              <p>Data Cloud User</p>
              <p>AND</p>
              <p>Health Cloud Foundation</p>
              <p>AND</p>
              <p>Home Health Assistive Agent</p>
              <p>AND</p>
              <p>Manage Home Health</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Prompt Template User</p>
            </td>

          </tr>
        </tbody>
      </table>

To schedule visits without Agentforce, see [Schedule Visits with Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_schedule_visits.htm&release=264.0.0&type=5 "Schedulers can schedule visits for their patients by using the New Home Visit button on the patient’s record page. You can schedule a start-of-care visit for an initial assessment, or a set of recurring visits in bulk for the service you’re providing.").

1. In the App Launcher, find and select **Home Health**.
2. On the Accounts tab, open the patient's record page.
3. Open the Agentforce panel, and select the agent for Home Healthcare Visit Scheduling if it isn't selected by default.
4. In the Agentforce panel, enter your scheduling request.
5. When prompted by the agent, provide the scheduling inputs.

Agentforce automatically creates the care service visit plan containing your home healthcare visit details.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note If you can't see the agent or can't complete your request, reach out to your Salesforce admin. For more information, see [Create an Agent for Home Healthcare Visit Scheduling](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_create_agent_for_home_hlthcr_vst_schd.htm&release=264.0.0&type=5 "Help your schedulers use Agentforce to schedule and manage home healthcare visits by creating an agent based on the Home Healthcare Visit Scheduling template.").