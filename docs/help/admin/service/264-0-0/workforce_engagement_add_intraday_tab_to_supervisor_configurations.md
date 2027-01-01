---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc11f4de79da654e0c582ae77bca3f3da37be6069aa6424be3f6df81d5a57946
title: Add Intraday Tab to Supervisor Configurations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/workforce_engagement_add_intraday_tab_to_supervisor_configurations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.workforce_engagement_add_intraday_tab_to_supervisor_configurations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd8aad495b7ab4e0881b55a0011d5043a514126194462eab1454e68573bd0572
description: Add the Intraday tab to supervisor configurations so supervisors can access intraday management metrics directly within Omni Supervisor.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Add Intraday Tab to Supervisor Configurations

Add the Intraday tab to supervisor configurations so supervisors can access intraday management metrics directly within Omni Supervisor.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Workforce Engagement</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23296e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23296e69 ">To configure Omni Supervisor settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23296e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Supervisor Configurations in the Quick Find box, and select **Supervisor Configurations**.
2. Edit an existing supervisor configuration or click **New**.
3. Locate **Define Visible Tabs**.
4. Select **Intraday** from Available Tabs, and click **Add** to move it to Selected Tabs.
5. Click **Save**.
6. To verify, go the Service Cloud Command Center (Omni Supervisor) in your App Launcher.
7. Refresh your browser page.
8. Confirm the new Intraday (UWM) tab displays across the top navigation bar alongside standard tabs (such as Wallboard, Service Reps, and Queues Backlog).