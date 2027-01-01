---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ef2a921df6625dcf8667c69f4b98811571d5bd4cce6100129a017068dcb32c4
title: Set Up Activity 360 for Einstein Activity Capture
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/einstein_sales_setup_activity_reporting.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.einstein_sales_setup_activity_reporting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17d3a784a743272fab6c2e3e463e50ae633850af55b42686ba8ab2b14b1642ad
description: Get set up to use Activity 360 reporting, Pipeline Inspection deal insights, and automated actions triggered by email insights. Prepare your Salesforce org to use standard reports so that sales managers can monitor their team’s activities across all channels, such as emails, email and call insights, or manually and automatically captured tasks.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Set Up Activity 360 for Einstein Activity Capture

Get set up to use Activity 360 reporting, Pipeline Inspection deal insights, and automated actions triggered by email insights. Prepare your Salesforce org to use standard reports so that sales managers can monitor their team’s activities across all channels, such as emails, email and call insights, or manually and automatically captured tasks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <strong>Einstein 1 Sales Edition</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Cloud Einstein, which is available in <strong>Performance</strong> and <strong>Unlimited</strong> Editions and for an extra cost in <strong>Enterprise</strong> Edition</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is included with Sales in <strong>Performance</strong> and <strong>Unlimited</strong> Editions and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service Cloud and Lightning Platform.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Revenue Intelligence, which is available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note We’re reorganizing the Einstein Activity Capture documentation. We’re moving some information around, but we aren’t deleting anything.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d165678e107">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d165678e107 ">To turn on Activity 360 Reporting:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d165678e107 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Complete these prerequisites before you set up Activity 360 reporting.

- Turn on Einstein Activity Capture and set up email capture.
- Make sure you have at least one user assigned to an active configuration to use Activity 360 features. See [Create a Configuration for Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_setup_create_configuration.htm&release=264.0.0&type=5 "Configurations determine which data gets captured and how it flows between Salesforce and your connected account. You create one configuration during the initial setup and you can add more to customize data capture and sync behavior for specific users or profiles. By default, Einstein Activity Capture syncs events and contacts bi-directionally, though you can edit these settings at any time.").
- To report on events, make sure you have at least one configuration for events that syncs in **Both Directions** or **Microsoft Exchange to Salesforce**.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Starting in Summer ’25, Activity 360 Reporting, Activity Metrics, and Activities Analytics Dashboard aren’t available unless previously set up. Additionally, data from these reporting tools that appear in other features, including Pipeline Inspection and Einstein Conversation Insights isn’t available unless configured before Summer ’25. If you’re already using Activity 360 Reporting, Activity Metrics, Activities Analytics Dashboard, or related data, you can continue to do so until these tools are retired. To explore email data added by Einstein Activity Capture after Summer ’25, make sure you [sync email as salesforce activity](https://help.salesforce.com/s/articleView?id=sales.eac_email_activity.htm&language=en_US) and use Salesforce Activity reports. See [Considerations for Sync Email as Activity](https://help.salesforce.com/s/articleView?id=sales.eac_email_activity_considerations.htm&type=5&language=en_US) and [Einstein Activity Capture Activity 360 Reporting, Activity Metrics, Activities Dashboard Upcoming Retirement](https://help.salesforce.com/s/articleView?id=004633781&type=1&language=en_US).

1. From Setup, enter einstein activity capture in the Quick Find box, and then select **Einstein Activity Capture**.
2. Go to the Settings tab.
3. Turn on **Activity 360 Reporting**.

After you turn on Activity 360 reporting, find out-of-the-box reports in the Reports tab and a prebuilt dashboard in the Dashboards tab.

To turn off Activity 360 reporting, contact Salesforce Customer Support.

#### See Also

- [Turn On Pipeline Inspection](https://help.salesforce.com/s/articleView?id=sales.pipeline_inspection_setup_enable.htm&type=5&language=en_US)
- [Turn On Automated Actions](https://help.salesforce.com/s/articleView?id=sales.hvs_setup_automated_actions.htm&type=5&language=en_US)