---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 143e07f3349a7d4939fd1907f6980305c443fac59b7b3bcba3e400d9626706ea
title: Automate Pricing Data Sync with a Scheduled Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_automate_pricing_data_sync.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_automate_pricing_data_sync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 604800a6949d95b32ff57f0a081a560925778b02da36844bba299f4cdf4c257b
description: Create a scheduled flow that refreshes your pricing decision tables on a regular cadence so that Revenue Cloud always uses current pricing data without requiring a manual sync.
products:
  - Revenue Cloud
release: "264"
---
# Automate Pricing Data Sync with a Scheduled Flow

Create a scheduled flow that refreshes your pricing decision tables on a regular cadence so that Revenue Cloud always uses current pricing data without requiring a manual sync.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d64916e82">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64916e82 ">To create and activate flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64916e82 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64916e82 ">To enable data sync:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64916e82 ">Salesforce Pricing Design Time</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64916e82 ">To ensure complete sync of decision tables:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64916e82 ">Assetize Order</td>

          </tr>
        </tbody>
      </table>

You can sync pricing data manually at any time by using the Sync Pricing Data button in Salesforce Pricing Setup. Optionally, you can also automate this process with a scheduled flow that calls the Refresh Decision Table action on a regular cadence. This ensures that decision tables stay current — for example, with a nightly refresh — without relying on an admin to run the sync after every pricing change.

Before you set up a scheduled sync, review these considerations.

Schedule refreshes during off-peak hours

Decision table refreshes consume processing resources. For orgs with large pricing catalogs (thousands of price book entries or complex tier structures), schedule the flow to run during off-peak hours when few users are actively creating quotes or orders. This minimizes the risk of pricing calculations reading stale data mid-refresh.

Pause automation during bulk data loads

Deactivate this flow before performing large data imports (for example, bulk product or price book entry loads). A refresh triggered mid-import can capture an incomplete data state. Run a manual sync after the import completes, then reactivate the flow.

Set up error notifications

If a Refresh Decision Table action fails — for example, because a decision table was deactivated or the hourly limit was reached — the flow fails without alerting anyone by default. In Flow Builder, add a fault path to the action or enable flow error email notifications in Setup so that admins are alerted to failures.

Verify successful refreshes

After activating the flow, confirm that decision tables are refreshing as expected. From Setup, navigate to the Decision Tables page and check the Last Refreshed timestamp. You can also review flow execution history in Setup under Process Automation.

## Set Up Automated Pricing Data Sync

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. Under Scheduled Automations, select **Schedule-Triggered Flow** and click **Create**.
4. Click **Set Schedule** on the Start element and configure the schedule.
    
    Set a start date, start time, and select **Daily** or **Weekly** from the Frequency dropdown. For most orgs, a daily frequency running during off-peak hours (for example, 2:00 AM) is sufficient. If your org serves users in multiple time zones, choose a window when the fewest users are actively generating quotes or orders. You can skip the optional Choose Object step.
5. Click the **+** icon between the Start and End elements, and select **Action**.
6. In the Search Actions field, search for and select **Refresh Decision Table**.
7. Enter a label for the action, and in the Decision Table API Name input field, enter the API name of the decision table to refresh.
    
    To refresh multiple decision tables, add a separate Refresh Decision Table action for each one.
8. Save the flow and click **Activate**.

The flow runs at the scheduled time and refreshes the specified decision tables. Pricing calculations in Revenue Cloud then use the updated data for all subsequent transactions.