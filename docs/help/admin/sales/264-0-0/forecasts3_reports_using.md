---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e3ae08d862bc1f369826318184ea911083eabcb9bc1bbc156e708d1bd147b3f
title: Pipeline Forecasts Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/forecasts3_reports_using.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.forecasts3_reports_using.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e2a68f42a4495d3cd68966fe4fce8a97d2c25af4efa2becfc5f53b5cac0ac0b
description: Review guidelines for how to get the most from reports about forecasts.
products:
  - Sales Cloud
release: "264"
---
# Pipeline Forecasts Reports

Review guidelines for how to get the most from reports about forecasts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Performance</strong>, and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

- To determine whether forecasting reports are available, go to the Reports tab, and then click **New Report**. Select the folder in which your Salesforce admin has placed the forecasting report types. For example, many admins store Forecasting Items and Forecasting Quotas reports in a Forecasts folder. If you don’t see the fields or report type names described in this table, check with your admin.
- If a report that uses a specific forecast type doesn’t run, that forecast type was likely deleted. Check with your admin.
- Reports contain the latest information at the time when you run the report. If changes are in progress while the report is running, you can see a difference between your reports and the forecasts page.
- The data available to you in a report depends on what you have access to and can view in Salesforce Forecasting. For example, forecast managers can view adjustments, but someone who’s not a forecast manager running a similar report doesn’t see the adjusted forecasts in reports. A forecast can consist of a rollup of many users’ forecasts, so examine report results closely when using summary fields.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:37.17472118959108%">
        <col style="width:62.825278810408925%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22923e89">Report Element</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22923e92">How to See It</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Report Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d22923e89 ">A forecast summary from a specific user’s perspective.</td>

          <td data-label="How to See It" class="slds-cell-wrap" style="vertical-align:top;" headers="d22923e92 ">Create a Forecasting Item report, and add a filter using Owner: Full Name. Filter
            by the person’s name.</td>

        </tr>
        <tr class="">
          <td data-label="Report Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d22923e89 ">A forecast summary from a specific territory’s perspective.</td>

          <td data-label="How to See It" class="slds-cell-wrap" style="vertical-align:top;" headers="d22923e92 ">
            <p>Create a Forecasting Item or Forecasting Quotas report, and add a filter using
              Territory: Label. Filter by the territory’s name.</p>
            <p>Forecasting Item and Forecasting
              Quotas reports don’t include territory-based forecasts in either of these
              situations.</p>
            <ul>
              <li>You select the <strong class="uicontrol">My direct reports’ forecasting items</strong> or
                <strong class="uicontrol">My direct reports’ forecasting quotas</strong> filter.
              </li>
              <li>Both role-based and territory-based forecast types are enabled, and you select
                the <strong class="uicontrol">All forecasting items</strong> or <strong class="uicontrol">All forecasting
                  quotas</strong> filter.</li>
            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Report Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d22923e89 ">The sum of a person’s revenue opportunities, without adjustments.</td>

          <td data-label="How to See It" class="slds-cell-wrap" style="vertical-align:top;" headers="d22923e92 ">Include Owner Only Amount in your Forecasting Item report. For example, if you
            own two opportunities, each worth $10,000, the Owner Only Amount is $20,000. <span id="forecasts3_reports_using__ToViewTheSameInfo"><a name="forecasts3_reports_using__ToViewTheSameInfo"><!-- --></a>To view the same information for quantity (for role-based
              forecasts only)</span>, add Owner Only Quantity to the report.</td>

        </tr>
        <tr class="">
          <td data-label="Report Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d22923e89 ">The sum of a person’s owned revenue opportunities and the person’s subordinates’
            opportunities, without adjustments. Subordinates include everyone reporting up to a
            person in the forecast hierarchy. This amount is visible only on reports.</td>

          <td data-label="How to See It" class="slds-cell-wrap" style="vertical-align:top;" headers="d22923e92 ">Include Amount Without Adjustments in your Forecasting Item report. For example,
            if the sum of the amount of all opportunities that you own is $20,000, and the sum of
            the amount of your subordinates’ opportunities is $55,000, the Amount Without
            Adjustments is $75,000. To view the same information for quantity (for role-based
            forecasts only), add Quantity Without Adjustments to the report.</td>

        </tr>
        <tr class="">
          <td data-label="Report Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d22923e89 ">The forecast number as seen by the forecast owner. This number is the sum of the
            owner’s revenue opportunities and the owner’s subordinates’ opportunities, including
            adjustments made by the forecast owner on the owner’s or subordinates’ forecasts. It
            doesn’t include adjustments made by forecast managers above the owner in the forecast
            hierarchy.</td>

          <td data-label="How to See It" class="slds-cell-wrap" style="vertical-align:top;" headers="d22923e92 ">Include Amount Without Manager Adjustments in your Forecasting Item report. For
            example, Anne has an Amount Without Adjustments of $75,000, made up of $20,000 of her
            own opportunities and $55,000 of opportunities owned by Ben, her subordinate. She
            adjusts Ben’s amount to $65,000 for a total of $85,000. If you adjust Anne’s number
            from $85,000 to $100,000, you see $85,000 in Amount Without Manager Adjustments
            because that’s the amount Anne sees. Anne can’t see your adjustments because you’re
            her manager. To see the amount that includes your adjustment to $100,000, look at
            Forecast Amount. To view the same information for quantity (for role-based forecasts
            only), add Quantity Without Manager Adjustments to the report.</td>

        </tr>
        <tr class="">
          <td data-label="Report Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d22923e89 ">The revenue forecast from the forecast manager’s perspective and the sum of the
            owner’s and subordinates’ opportunities, including all forecast adjustments.</td>

          <td data-label="How to See It" class="slds-cell-wrap" style="vertical-align:top;" headers="d22923e92 ">Include Forecast Amount in your Forecasting Item report. For example, you’re a
            forecast manager and have another forecast manager reporting to you who has an Amount
            Without Manager Adjustment totaling $85,000. If you adjust the forecast to $100,000,
            the Forecast Amount is $100,000. To view the same information for quantity (for
            role-based forecasts only), add Forecast Quantity to the report.</td>

        </tr>
        <tr class="">
          <td data-label="Report Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d22923e89 ">Whose forecasts have adjustments made to them.</td>

          <td data-label="How to See It" class="slds-cell-wrap" style="vertical-align:top;" headers="d22923e92 ">Include Has Adjustment in your Forecasting Item report. <span id="forecasts3_reports_using__HasAdjustCkBoxExample"><a name="forecasts3_reports_using__HasAdjustCkBoxExample"><!-- --></a>For example, if you make a manager adjustment to one of
              your subordinate’s forecasts, this checkbox is selected. If your subordinate adjusts
              one of their subordinate’s forecasts, this checkbox is selected. However, unless you
              have the View All Data permission, if your forecast manager adjusts your forecast,
              this checkbox remains deselected. You don’t have access to your forecast manager’s
              adjustment information.</span> Also add Has Owner Adjustment. <span id="forecasts3_reports_using__HasOwnerAdjustCkBoxExample"><a name="forecasts3_reports_using__HasOwnerAdjustCkBoxExample"><!-- --></a>If forecast users adjust their own forecasts, this
              checkbox is selected.</span></td>

        </tr>
        <tr class="">
          <td data-label="Report Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d22923e89 ">Quota detail for your forecasts.</td>

          <td data-label="How to See It" class="slds-cell-wrap" style="vertical-align:top;" headers="d22923e92 ">Create a Forecasting Quotas report. For example, depending on how your Salesforce
            admin set up the report type, you can include fields, such as the full name of the
            quota owner and territory. Then you can filter by your own name to see quotas that you
            created and their related accounts, owners, and territories.</td>

        </tr>
        <tr class="">
          <td data-label="Report Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d22923e89 ">How forecasts today compare with earlier forecasts.</td>

          <td data-label="How to See It" class="slds-cell-wrap" style="vertical-align:top;" headers="d22923e92 ">Create a Forecast with Historical Trending report, and then compare the value of
            the Forecast Amount field at the beginning of the month with its value at the end of
            the month, sorted by owner. To create the report, switch to Salesforce Classic. You
            can run the report in Lightning Experience and Salesforce Classic.</td>

        </tr>
        <tr class="">
          <td data-label="Report Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d22923e89 ">Results for your direct reports only.</td>

          <td data-label="How to See It" class="slds-cell-wrap" style="vertical-align:top;" headers="d22923e92 ">When creating a forecasting report, choose <strong class="uicontrol">My Direct
              Reports’</strong>
            <var>&lt;item name&gt;</var> from the Show Me (Lightning Experience) or
            Show (Salesforce Classic) menu. The report shows results only for role-based forecast
            types.
          </td>

        </tr>
        <tr class="">
          <td data-label="Report Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d22923e89 ">Which type of forecast the results are from.</td>

          <td data-label="How to See It" class="slds-cell-wrap" style="vertical-align:top;" headers="d22923e92 ">Refer to the Forecasting Type: API Name field in the report results. This field
            is included in the default page layout for Forecasting Item and Forecasting Quota
            reports.</td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Preparing Sales Leaders to Report on Forecasts](https://help.salesforce.com/s/articleView?id=analytics.forecasts3_reports_crt_understand.htm&type=5&language=en_US)
- [Creating a Forecasting Custom Report Type](https://help.salesforce.com/s/articleView?id=analytics.forecasts3_reports_crts.htm&type=5&language=en_US)