---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9deee182891456756faee7bb7fb0ce1965e6a917335d18c89abbe204088f7ddd
title: Set Up Auto Scheduling for Open-Ended Recurring Visits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_set_up_auto_scheduling_open_ended_recurring_visits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_set_up_auto_scheduling_open_ended_recurring_visits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 245dc6312036c394092c724c9f1c521c5d7588412879e5166df88777dfb8942a
description: Set up auto scheduling so that schedulers can schedule open-ended recurring home visits through the Home Healthcare Visit Scheduling agent. A scheduled batch job automatically schedules the next set of visits when current visits are near completion.
products:
  - Health
release: "264"
---
# Set Up Auto Scheduling for Open-Ended Recurring Visits

Set up auto scheduling so that schedulers can schedule open-ended recurring home visits through the Home Healthcare Visit Scheduling agent. A scheduled batch job automatically schedules the next set of visits when current visits are near completion.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, Home Health, and Agentforce for Health Cloud add-on licenses. Requires each user to have the Agentforce for Health Cloud add-on to access the agent action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d190773e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d190773e66 ">To create an agent</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d190773e66 ">
              <p>Manage AI Agents</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d190773e66 ">To add a subagent to an agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d190773e66 ">
              <p>Manage AI Agents AND Manage Agentforce Default Agent</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

A background batch job automatically schedules the next set of visits as an open-ended care service visit plan nears the end of its current schedule. Before setting up auto scheduling, [Create an agent from the Home Healthcare Visit Scheduling template](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_create_agent_for_home_hlthcr_vst_schd.htm&release=264.0.0&type=5 "Help your schedulers use Agentforce to schedule and manage home healthcare visits by creating an agent based on the Home Healthcare Visit Scheduling template.").

Add the Scheduling Inputs and Autoschedule Visits fields to the Care Service Visit Plan page layout. See [Customize Page Layouts](https://help.salesforce.com/s/articleView?id=platform.layouts_customize_ple.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter and then select **Home Health Settings**.
2. Under Set Up Agentforce for Home Health, go to the Turn on Auto Scheduling of Open-ended Recurring Visits step, and enable the setting.
3. Create a custom notification that alerts schedulers when the batch job fails to automatically schedule open-ended recurring visits.
    1. On the Home Health Settings page, under Set Up Agentforce for Home Health, click **New Custom Notification**.
    2. [Create a custom notification](https://help.salesforce.com/s/articleView?id=platform.notif_builder_custom.htm&type=5&language=en_US) named HomeHealthOpenEndedRecurringVisitsNotification.
4. Clone and activate the Start Recurring Visit Scheduling Batch Job flow to automate scheduling.
    1. On the Home Health Settings page, under Set Up Agentforce for Home Health, click **Go to Flow Builder**.
    2. In the Start Recurring Visit Scheduling Batch Job flow, click **Save As New Version**, and then click **Save**.
    3. On the Set a Schedule element, enter the Start Date, Start Time, and Frequency for the batch job. Review and update the flow elements as needed.
    4. Click **Activate**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note When you use the Home Healthcare Visit Scheduling agent to schedule both open-ended recurring visits and a set number of recurring visits for the same care service resource and work type, the agent can reuse the same care service visit plan. The later request can overwrite the plan’s scheduling inputs.