---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 715f45de850c0a562ad9e2a5a9f73d5c1ac40b8da8125f1d10209ca555ffa188
title: Access and View the Consumption Insights Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_ootb_reports_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_ootb_reports_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4eea3ab1b82056cebf7806787aba4bbd7b4e9244579b962f1f7d38cb24e61872
description: The Digital Wallet Consumption Insights dashboard gives you an easy entry point to the out-of-the-box (predefined) reports that leverage standard consumption tags. These reports give you a granular view of your consumption by agent, action, and other consumption sources. Each dashboard widget shows a bar chart so you can quickly visualize consumption information, and has a link to its corresponding report.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Access and View the Consumption Insights Dashboard

The Digital Wallet Consumption Insights dashboard gives you an easy entry point to the out-of-the-box (predefined) reports that leverage standard consumption tags. These reports give you a granular view of your consumption by agent, action, and other consumption sources. Each dashboard widget shows a bar chart so you can quickly visualize consumption information, and has a link to its corresponding report.

Ways to access the reports:

- From Digital Wallet (Consumption Cards) home page, click **View Consumption Insights by Tags**.
- From Dashboards, select **Digital Wallet Consumption Insights by Tags** . If you don't see the dashboard listed, you can find it in its corresponding folder.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/images/icon_note.png)

Note The Digital Wallet dashboard doesn't count against your dynamic dashboard limit. You don’t incur any costs when viewing and refreshing the data associated with these reports.

If you didn't add the TenantEnrichedUsageEvent data lake object (DLO) to a data space, you see blank reports when you open the dashboard. If you click to view a report, you see this error message.

```
Can't find DLO TenantEnrichedUsageEvent. To view the data in a report, verify that it exists and is added 
to a dataspace.
```

Add the TenantEnrichedUsageEvent DLO to a data space, as indicated in [Prepare to View Digital Wallet Out-of-the Box Reports](https://help.salesforce.com/s/articleView?id=xcloud.wallet_ootb_reports_prepare.htm&release=264.0.0&type=5 "As part of Data Cloud provisioning, the Consumption Insights dashboard is installed. This Data 360 dashboard contains several predefined (out-of-the-box) reports that were built using standard consumption tags. How you complete the configuration to view the reports depends on if you're a new or existing Data 360 customer.").

## What If the Dashboard Doesn’t Contain Any Data?

In rare cases, you see that the reports don’t contain any data when you launch the View Consumption Insights by Tags dashboard. Also, you see this message in each report: `This report can no longer be edited or run. Your administrator has disabled all reports for the custom object, or its relationships have changed`.

You can fix the issue by deleting the dashboard and reports so they can be reinstalled. Carefully follow the steps in Salesforce Help: [Troubleshoot Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_troubleshoot.htm&release=264.0.0&type=5 "Find solutions and guidance for common issues you can encounter when using Digital Wallet and its associated features.").

## What If a Report Has No Data?

Some widgets in the View Consumption Insight by Tags dashboard are empty if their corresponding reports contain no data. A report with no data can occur if your company isn’t using a referenced feature or product, or if you haven’t added the required DLO to a data space.

When data is available, refresh the entire dashboard or a specific report.

## Can I Modify the Provided Reports?

Not recommended. Instead, modify and then use Save As to create a new report. This way, when we update any of the provided reports, you receive those changes, and our changes are independent from yours.

## Filters for Time Period and Environment Type

Two drop-downs at the top of the dashboard enable you to filter the dashboard and reports by time period (all, 30-, 60-, and 90-days) and environment type (production or sandbox).

## Consumption by Agent

The Consumption by Agent report shows how many credits each agent is consuming. The report breaks down the data by usage type and environment type (sandbox and production). It also shows you from which consumption card usage is being drawn.

The X-axis, Sum of Units Consumed, corresponds to the Credits Consumed value in the Digital Wallet Consumption Card page. The Y-axis, Root Resource ID Or API Name, corresponds to the agent (listed as the Agent API name) that is consuming the credits.

The report contains these filters:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d14941e140">Filter</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d14941e143">Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Filter" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14941e140 ">Dataspace</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14941e143 ">
              <p>The data space associated with the proper DLO, usually, the
                TenantEnrichedUsageEvent DLO. The purpose of this filter is to ensure that you’ve
                associated the DLO with a data space but isn't used for reporting consumption data
                for the data space. </p>
              <p>If you have multiple data spaces, the first one is listed
                based on alphabetical order. Click to select a different data space from the
                drop-down list.</p>
              <p style="margin-bottom:0;">To create a report that filters consumption by data space,
                see <a href="https://help.salesforce.com/s/articleView?id=xcloud.wallet_custom_report_dcr_dataspace.htm&amp;release=264.0.0&amp;type=5" title="Build a Data 360 report that breaks down consumption by data space by using the Additional Info data space attribute. If you use multiple data spaces, you can create reports to see granular consumption data based on how you partitioned that data. Data is often partitioned by region, business unit, geography, or security requirements. This method shows you how to create a calculated field from the Consumption Insights Extended data model object (DMO). You don’t incur any costs to use this method.">Create a Report on Usage by Data Space Using Our DMO</a> and <a href="https://help.salesforce.com/s/articleView?id=xcloud.wallet_custom_report_tabnext_dataspace.htm&amp;release=264.0.0&amp;type=5" title="Build a Tableau Next report that breaks down consumption by data space by using the Additional Info data space attribute. If you use multiple data spaces, you can create reports to see granular consumption data based on how you partitioned that data. Data is often partitioned by region, business unit, geography, or security requirements.">Create a Tableau Next Viz on Usage by Data Space</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Filter" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14941e140 ">Root Resource Type equals BotDefinition</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14941e143 ">Shows data for Einstein Bots or Agentforce Agents. </td>

          </tr>
          <tr class="">
            <td data-label="Filter" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14941e140 ">Root Resource ID Or Api Name not equal to ""</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14941e143 ">Rows without data aren't displayed.</td>

          </tr>
          <tr class="">
            <td data-label="Filter" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14941e140 ">Entitlement Org ID</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14941e143 ">The 18-digit ID of the org that holds the entitlements from which the reported
              usage is drawn.</td>

          </tr>
        </tbody>
      </table>

Click **View Report (Consumption by Agent)** to view report details.

## Flex Credits Consumption by Action

The Flex Credits by Action report shows how each agent action is consuming Flex Credits. The report breaks down the data by usage type and environment type (sandbox and production).

The X-axis, Sum of Units Consumed, corresponds to Credits Consumed in Digital Wallet. The Y-axis, Resource ID Or API Name, corresponds to agent actions listed on the Flex Credits consumption card in Digital Wallet.

The report contains these filters:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d14941e242">Filter</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d14941e245">Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Filter" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14941e242 ">Dataspace</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14941e245 ">
              <p>The data space associated with the proper DLO, usually, the
                TenantEnrichedUsageEvent DLO. The purpose of this filter is to ensure that you’ve
                associated the DLO with a data space but isn't used for reporting consumption data
                for the data space. </p>
              <p>If you have multiple data spaces, the first one is listed
                based on alphabetical order. Click to select a different data space from the
                drop-down list.</p>
              <p style="margin-bottom:0;">To create a report that filters consumption by data space,
                see <a href="https://help.salesforce.com/s/articleView?id=xcloud.wallet_custom_report_dcr_dataspace.htm&amp;release=264.0.0&amp;type=5" title="Build a Data 360 report that breaks down consumption by data space by using the Additional Info data space attribute. If you use multiple data spaces, you can create reports to see granular consumption data based on how you partitioned that data. Data is often partitioned by region, business unit, geography, or security requirements. This method shows you how to create a calculated field from the Consumption Insights Extended data model object (DMO). You don’t incur any costs to use this method.">Create a Report on Usage by Data Space Using Our DMO</a> and <a href="https://help.salesforce.com/s/articleView?id=xcloud.wallet_custom_report_tabnext_dataspace.htm&amp;release=264.0.0&amp;type=5" title="Build a Tableau Next report that breaks down consumption by data space by using the Additional Info data space attribute. If you use multiple data spaces, you can create reports to see granular consumption data based on how you partitioned that data. Data is often partitioned by region, business unit, geography, or security requirements.">Create a Tableau Next Viz on Usage by Data Space</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Filter" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14941e242 ">Resource Type equals GenAiFunctionDefinition</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14941e245 ">Shows data for agent actions.</td>

          </tr>
          <tr class="">
            <td data-label="Filter" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14941e242 ">Resource ID Or API Name not equal to ""</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14941e245 ">Rows without data aren't shown.</td>

          </tr>
          <tr class="">
            <td data-label="Filter" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14941e242 ">Entitlement Org ID</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14941e245 ">The 18-digit ID of the org that holds the entitlements from which the reported
              usage is drawn.</td>

          </tr>
        </tbody>
      </table>

Click **View Report (Credits Consumption by Action)** to view report details.

## Consumption by Feature

The Consumption by Feature report shows the consumption for each feature. The report breaks down the data by usage type and environment type (sandbox and production).

The X-axis, Sum of Units Consumed, corresponds to consumption used in Digital Wallet. The Y-axis represents the consumption tag value for Feature Developer Name.

The report contains these filters:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d14941e343">Filter</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d14941e346">Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Filter" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14941e343 ">Dataspace</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14941e346 ">
              <p>The data space associated with the proper DLO, usually, the
                TenantEnrichedUsageEvent DLO. The purpose of this filter is to ensure that you’ve
                associated the DLO with a data space but isn't used for reporting consumption data
                for the data space. </p>
              <p>If you have multiple data spaces, the first one is listed
                based on alphabetical order. Click to select a different data space from the
                drop-down list.</p>
              <p style="margin-bottom:0;">To create a report that filters consumption by data space,
                see <a href="https://help.salesforce.com/s/articleView?id=xcloud.wallet_custom_report_dcr_dataspace.htm&amp;release=264.0.0&amp;type=5" title="Build a Data 360 report that breaks down consumption by data space by using the Additional Info data space attribute. If you use multiple data spaces, you can create reports to see granular consumption data based on how you partitioned that data. Data is often partitioned by region, business unit, geography, or security requirements. This method shows you how to create a calculated field from the Consumption Insights Extended data model object (DMO). You don’t incur any costs to use this method.">Create a Report on Usage by Data Space Using Our DMO</a> and <a href="https://help.salesforce.com/s/articleView?id=xcloud.wallet_custom_report_tabnext_dataspace.htm&amp;release=264.0.0&amp;type=5" title="Build a Tableau Next report that breaks down consumption by data space by using the Additional Info data space attribute. If you use multiple data spaces, you can create reports to see granular consumption data based on how you partitioned that data. Data is often partitioned by region, business unit, geography, or security requirements.">Create a Tableau Next Viz on Usage by Data Space</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Filter" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14941e343 ">Feature Developer Name not equal to ""</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14941e346 ">Rows without data aren't shown.</td>

          </tr>
          <tr class="">
            <td data-label="Filter" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14941e343 ">Entitlement Org ID</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14941e346 ">The 18-digit ID of the org that holds the entitlements from which the reported
              usage is drawn.</td>

          </tr>
        </tbody>
      </table>

Click **View Report (Consumption by Feature)** to view report details.

## Consumption by Sources

The Consumption by Source report shows consumption levels across sources. The X-axis, Sum of Units Consumed, corresponds to Credits Consumed in Digital Wallet. The report breaks down the data by usage type and environment type (sandbox and production).

The Y-axis, Resource ID Or API Name, corresponds to the resource type consuming the credits, for example, agent actions.

The report contains these filters:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d14941e435">Filter</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d14941e438">Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Filter" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14941e435 ">Dataspace</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14941e438 ">
              <p>The data space associated with the proper DLO, usually, the
                TenantEnrichedUsageEvent DLO. The purpose of this filter is to ensure that you have
                associated the DLO with a data space but isn't used for reporting consumption data
                for the data space. </p>
              <p>If you have multiple data spaces, the first one is listed
                based on alphabetical order. Click to select a different data space from the
                drop-down list.</p>
              <p style="margin-bottom:0;">To create a report that filters consumption by data space,
                see <a href="https://help.salesforce.com/s/articleView?id=xcloud.wallet_custom_report_dcr_dataspace.htm&amp;release=264.0.0&amp;type=5" title="Build a Data 360 report that breaks down consumption by data space by using the Additional Info data space attribute. If you use multiple data spaces, you can create reports to see granular consumption data based on how you partitioned that data. Data is often partitioned by region, business unit, geography, or security requirements. This method shows you how to create a calculated field from the Consumption Insights Extended data model object (DMO). You don’t incur any costs to use this method.">Create a Report on Usage by Data Space Using Our DMO</a> and <a href="https://help.salesforce.com/s/articleView?id=xcloud.wallet_custom_report_tabnext_dataspace.htm&amp;release=264.0.0&amp;type=5" title="Build a Tableau Next report that breaks down consumption by data space by using the Additional Info data space attribute. If you use multiple data spaces, you can create reports to see granular consumption data based on how you partitioned that data. Data is often partitioned by region, business unit, geography, or security requirements.">Create a Tableau Next Viz on Usage by Data Space</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Filter" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14941e435 ">RootResourceIdOrApiName not equal to ""</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14941e438 ">Rows without data aren't shown.</td>

          </tr>
          <tr class="">
            <td data-label="Filter" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14941e435 ">Entitlement Org ID</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14941e438 ">The 18-digit ID of the org that holds the entitlements from which the reported
              usage is drawn.</td>

          </tr>
        </tbody>
      </table>

Click **View Report (Consumption by Sources)** to view report details.

## Consumption by Usage Type

The Consumption by Usage Type report shows the consumption for each usage type across your Consumption Cards. The report breaks down the data by environment type (sandbox and production), and shows you from which consumption card usage is being drawn.

The X-axis, Sum of Units Consumed, corresponds to usage consumed in Digital Wallet. The Y-axis, Usage Type Developer Name, corresponds to the usage type name listed on the Consumption Card in Digital Wallet.

The report contains these filters:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d14941e527">Filter</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d14941e530">Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Filter" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14941e527 ">Dataspace</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14941e530 ">
              <p>The data space associated with the proper DLO, usually, the
                TenantEnrichedUsageEvent DLO. The purpose of this filter is to ensure that you’ve
                associated the DLO with a data space but isn't used for reporting consumption data
                for the data space. </p>
              <p>If you have multiple data spaces, the first one is listed
                based on alphabetical order. Click to select a different data space from the
                drop-down list.</p>
              <p style="margin-bottom:0;">To create a report that filters consumption by data space,
                see <a href="https://help.salesforce.com/s/articleView?id=xcloud.wallet_custom_report_dcr_dataspace.htm&amp;release=264.0.0&amp;type=5" title="Build a Data 360 report that breaks down consumption by data space by using the Additional Info data space attribute. If you use multiple data spaces, you can create reports to see granular consumption data based on how you partitioned that data. Data is often partitioned by region, business unit, geography, or security requirements. This method shows you how to create a calculated field from the Consumption Insights Extended data model object (DMO). You don’t incur any costs to use this method.">Create a Report on Usage by Data Space Using Our DMO</a> and <a href="https://help.salesforce.com/s/articleView?id=xcloud.wallet_custom_report_tabnext_dataspace.htm&amp;release=264.0.0&amp;type=5" title="Build a Tableau Next report that breaks down consumption by data space by using the Additional Info data space attribute. If you use multiple data spaces, you can create reports to see granular consumption data based on how you partitioned that data. Data is often partitioned by region, business unit, geography, or security requirements.">Create a Tableau Next Viz on Usage by Data Space</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Filter" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14941e527 ">Entitlement Org ID</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14941e530 ">The 18-digit ID of the org that holds the entitlements from which the reported
              usage is drawn.</td>

          </tr>
          <tr class="">
            <td data-label="Filter" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14941e527 ">Usage Type Developer Name</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d14941e530 ">Excludes information for usage types that don't calculate accumulated usage
              using the SUM aggregation type. Examples of excluded usages types include
              DataCloud_Storage and DataCloud_RealTimeProfiles, which are tracked using the MAX
              aggregation type.</td>

          </tr>
        </tbody>
      </table>

Click **View Report (Consumption by Usage Type)** to view report details.

#### See Also

- [_Salesforce Help_: Dynamic Dashboards](https://help.salesforce.com/s/articleView?id=analytics.dashboards_dynamic_overview.htm&language=en_US)
- [_Object Reference_: BotDefinition](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_botdefinition.htm)
- [_Object Reference_: GenAiFunctionDefinition](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_genaifunctiondefinition.htm)
- [_Salesforce Help_: Data 360 Reportable Resource References](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_resource_references.htm&language=en_US)