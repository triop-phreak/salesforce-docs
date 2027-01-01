---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f4c38d4aa7851bde5b7ed8e65c6a70675e142d2cd8fffe40f0d8e4d445b687b
title: Enable Opportunity Update Reminders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/customize_oppreminder.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.customize_oppreminder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8bf58536f85d63d46185a127f9c020c22d756f5488fc7df6eb16ebe0df918f62
description: Updated and accurate opportunities drive precise forecasts. Enable update reminders to let managers automatically send a report of the team’s open opportunities to their direct reports in the role hierarchy.
products:
  - Sales Cloud
release: "264"
---
# Enable Opportunity Update Reminders

Updated and accurate opportunities drive precise forecasts. Enable update reminders to let managers automatically send a report of the team’s open opportunities to their direct reports in the role hierarchy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d60393e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60393e75 ">To enable opportunity update reminders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60393e75 ">Customize Application OR Manage Users</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60393e75 ">To activate or deactivate opportunity update reminders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60393e75 ">Manage Users</td>

          </tr>
        </tbody>
      </table>

1. In Setup, use the Quick Find box to find **Update Reminders**.
2. Click **Edit**.
3. Select **Enable Update Reminders for My Organization**.
4. If you want to schedule opportunity update reminders for all users who have direct reports in the role hierarchy, select **Automatically Activate Reminders for Users with Direct Reports**.
5. Click **Save**.
6. If you didn’t select **Automatically Activate Reminders for Users with Direct Reports**, select which users can schedule opportunity update reminders. Any user with direct reports in the role hierarchy can be selected.
7. Click **Activate**.
8. Let the users you selected know that they can [start scheduling update reminders for their direct reports](https://help.salesforce.com/s/articleView?id=sales.user_reminder.htm&release=264.0.0&type=5 "To ensure that your team is keeping their opportunities up to date, create an email containing a report of your team’s open opportunities. Schedule automatic reminder emails to your direct reports.").

#### See Also

- [Considerations for Scheduling Opportunity Update Reminders](https://help.salesforce.com/s/articleView?id=sales.considerations_for_scheduling_reminders_to_update_opportunities.htm&release=264.0.0&type=5 "Review considerations for scheduling opportunity update reminders.")