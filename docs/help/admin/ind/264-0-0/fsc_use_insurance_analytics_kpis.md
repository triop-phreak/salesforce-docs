---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c589ea96982bbf81b08d94cf9dc42ca0901064394cf92cb06ca95c14f4a532e
title: Key Performance Indicators (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_use_insurance_analytics_kpis.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_use_insurance_analytics_kpis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c8859d93b2087ed4b03f9f870869e8ecd46c762994ded260b2d06bbef307cc1
description: Learn the definitions and calculations of key metrics shown in Analytics for Insurance dashboards.
products:
  - Financial Services
release: "264"
---
# Key Performance Indicators (Managed Package)

Learn the definitions and calculations of key metrics shown in Analytics for Insurance dashboards.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an extra charge in <strong>Professional</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions that have <span>Financial Services Cloud</span> for Insurance enabled.</td></tr></tbody></table>

This table lists the key metrics and their calculations.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:19.120458891013385%">
          <col style="width:26.19502868068834%">
          <col style="width:35.5640535372849%">
          <col style="width:19.120458891013385%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d186186e73">Metric</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d186186e76">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d186186e79">Calculation</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d186186e82">Available in Dashboards</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Total Gross Written Premium</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Total gross written premium of all active insurance policies.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Sum of all Gross Written Premium field values in the Insurance Policy object.
              </p>
              <p style="margin-bottom:0;">Filters applied: The value of the Active field in the Insurance Policy object is
                True.</p>
            </td>

            <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e82 ">
              <ul>
                <li>Agent Home</li>

                <li>Upsell/Cross-sell</li>

                <li>Product Analysis</li>

                <li>My Customers</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Customers</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Total number of policy owners.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Count of unique values in the Name Insured field in the Insurance Policy
                object.</p>
              <p style="margin-bottom:0;">Filter applied: The value of the Active field in the Insurance Policy object is
                True.</p>
            </td>

            <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e82 ">
              <ul>
                <li>Agent Home</li>

                <li>Claims</li>

                <li>My Book of Business</li>

                <li>Agent Manager: Team Book of Business</li>

                <li>Customer Interaction</li>

                <li>My Customers</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Households</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Total number of households.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Count of records in the Account object.</p>
              <p style="margin-bottom:0;">Filter applied: Account Record Type field
                value is Household.</p>
            </td>

            <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e82 ">
              <ul>
                <li>Agent Home</li>

                <li>Household Analysis</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Upcoming Renewals</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Number of upcoming policy renewals.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Count of records in the Insurance Policy object.</p>
              <p style="margin-bottom:0;">Filters applied: Final Renewal Date
                field value is in the next 30 days. When there’s no value in the Final Renewal Date field,
                then the records with Renewal Date field value in the next 30 days are
                considered.</p>
            </td>

            <td data-label="Available in Dashboards" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d186186e82 ">Agent Home</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Policies for the Best-Selling Product</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Number of policies associated with the best-selling product.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">Count of Insurance policy records grouped by Product field values.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Average Number of Policies per Product</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Unique policies for each product.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">Unique insurance policy records grouped by Product field values.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Open Claims</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Total number of open claims.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Count of records in the Claim object.</p>
              <p style="margin-bottom:0;">Filters applied: The value of the Closed field
                is False.</p>
            </td>

            <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e82 ">
              <ul>
                <li>Agent Home</li>

                <li>Claims</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Total Activities</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Total number of tasks and events created in a month.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Count of records in Task and Event objects.</p>
              <p style="margin-bottom:0;">Filter applied: Created Date value is in
                the current month.</p>
            </td>

            <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e82 ">
              <ul>
                <li>Agent Home</li>

                <li>Agent Manager: Team Book of Business</li>

                <li>Customer Interaction</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Closed Won Amount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Total amount from closed won opportunities.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Sum of all Amount field values in the Opportunity object.</p>
              <p style="margin-bottom:0;">Filters applied: The value
                of the Close Date field is in the current fiscal quarter, IsWon is True, and IsClose is
                True.</p>
            </td>

            <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e82 ">
              <ul>
                <li>Agent Home</li>

                <li>Agent Manager Home</li>

                <li>Sales Manager Home</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Open Leads or Referrals</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Total number of leads that are open.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Count of records in the Lead object.</p>
              <p>Filters applied:</p>
              <ul>
                <li>The value of the Lead Status field isn’t Closed - Converted or Closed - Not
                  Converted.</li>
                <li>Converted Date field value isn’t in the duration between Created Date and today.</li>
              </ul>
            </td>

            <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e82 ">
              <ul>
                <li>Agent Home</li>

                <li>Customer Acquisition</li>

                <li>My Book of Business</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Opportunity Size</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Potential premium amount from upselling or cross-selling a coverage.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>(Count of values in the Name Insured ID field in the Insurance Policy Coverage object)
                * (Average premium amount for the coverage)</p>
              <p style="margin-bottom:0;">Customers of Policy Type 1 but not Policy Type
                2 * Avg premium of Policy Type 2</p>
            </td>

            <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e82 ">
              <ul>
                <li>Agent Home</li>

                <li>Upsell/Cross-Sell</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Policies</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Total insurance policies.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Total records in the Insurance Policy object.</p>
              <p style="margin-bottom:0;">Filters applied: The value of the
                Active field is True.</p>
            </td>

            <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e82 ">
              <ul>
                <li>Agent Home</li>

                <li>My Book of Business</li>

                <li>Agent Manager: Team Book of Business</li>

                <li>Upsell/Cross-Sell</li>

                <li>Household Analysis</li>

                <li>My Customers</li>

                <li>Product Analysis</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Policies with Open Claims</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Number of insurance policies with open claims.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Count of unique values in the Policy Number field in the Claim object.</p>
              <p style="margin-bottom:0;">Filter
                applied: The value of the Closed field in Claim object is False.</p>
            </td>

            <td data-label="Available in Dashboards" class="slds-cell-wrap" rowspan="17" style="vertical-align:top;" headers="d186186e82 ">Claims</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Total Estimated Claim Amount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Total estimated amount for claims.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Sum of all values in the Estimated Amount field in the Claim object.</p>
              <p style="margin-bottom:0;">Filter applied:
                The value of the Closed field in Claim object is True.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Average Estimated Claim Amount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Average of the estimated claims amount.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Average of the Estimated Amount field value in the Claim object</p>
              <p style="margin-bottom:0;">Filter applied: The
                value of the Closed field in Claim object is True.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Average Days to Close</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Average number of days taken for processing a claim.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">Average (Days between Initiation Date and coalesce (Finalized Date, today))</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Claims Open for More Than Last 3 Months Average</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Number of claims that open for more than the average of the last 3 months processing
              time.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Count of open claims where the duration between the Initiation Date and today is more
                than the average of the duration between Finalized Date and Initiation Date.</p>
              <p>Filters
                applied: The value of the Finalized Date field is in the last 3 months and the value of the
                Closed field is False.</p>
              <p>Initiation Date, Finalized Date, and Closed are fields in the
                Claim object.</p>
              <p style="margin-bottom:0;">The average is calculated for claims of a policy type.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Open Claims by Processing Time</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Open claims grouped by their processing time and status.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Open claims grouped by processing time and status.</p>
              <ul>
                <li>On Track</li>
                <li>Approaching Avg Processing Time for Policy Type</li>
                <li>1–10 days behind the average</li>
                <li>More than 10 days behind the average</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Claims by Estimated Amount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Open claims grouped by the estimated amounts.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Sum of Estimated Amount field values grouped by the Claim Number field values in the
                Claim object.</p>
              <p style="margin-bottom:0;">Filter applied: The value of the Closed field is False</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Claims by Gross Written Premium</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Open claims grouped by their gross written premium.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Sum of Gross Written Premium field values grouped by the Claim Number field values in
                the Claim object.</p>
              <p style="margin-bottom:0;">Filter applied: The value of the Closed field is False.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Processing Age Status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Status of the claim process.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <ul>
                <li>On Track</li>

                <li>Approaching Avg Processing Time for Policy Type</li>

                <li>1–10 days behind the average</li>

                <li>More than 10 days behind the average</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Policies with Claims</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Policies with Claims</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Count of unique values in the Policy Number field in the Claim object.</p>
              <p>Filters
                applied: The value of Closed field is True, and Approved Amount value is greater than
                0.</p>
              <p style="margin-bottom:0;">Policy Number, Closed, and Approved Amount are fields in the Claim
                object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Average Approved Claim Amount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Average amount approved for claims.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>(Sum of all values in the Approved Amount field) / (Count of values in the Approved
                Amount field)</p>
              <p>Filters applied: The value of Closed field is True, and Approved Amount
                value is greater than 0.</p>
              <p style="margin-bottom:0;">Approved Amount and Closed are fields in the Claim
                object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Finalized Claims</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Total number of finalized claims.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">Count of records in the Claim object where a value exists in the Finalized Date
              field.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Claims Severity</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Claims grouped by severity.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">Claims grouped by the Severity field values from the Claim object.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Premium Bucket</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Gross written Premium groups that are based on the premium amount ranges.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Gross written premium groups.</p>
              <ul>
                <li>&lt;200</li>
                <li>200–500</li>
                <li>501–700</li>
                <li>701–1000</li>
                <li>1001–1500</li>
                <li>1501–2500</li>
                <li>2501–5000</li>
                <li>&gt;5000</li>
                <li>NA</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Rejected Claim Amount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Total rejected claim amount.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Sum of Estimated Amount field values in the Claim object.</p>
              <p style="margin-bottom:0;">Filters applied: The value
                of Approved Amount field is either 0 or null. The value of the Closed field is
                True.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Customers with Rejected Claims</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Number of customers with rejected claims.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Count of values in the Policy Owner Name field in the Policy object. </p>
              <p style="margin-bottom:0;">Filters
                applied: Closed field value is True, and Approved Amount field doesn’t have a value or the
                value is 0.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Approval Rate</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Percentage of claims that are approved.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">(Count of records in the Claim object with Approved Amount greater than 0, Initiation
              Date is in the selected period, and IsClosed is True) / (Count of records in the Claim
              object with Approved Amount greater than 0, Initiation Date is in the selected period, and
              IsClosed is True) + (Count of records in the Claim object with Approved Amount is 0 or Null,
              Initiation Date is in the selected period, and IsClosed is True)</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Processing Time in Days</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Number of days for processing a claim.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">Days between InitiationDate and FinalisedDate; and if FinalisedDate is null then Days
              between InitiationDate and now() </td>

            <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e82 ">
              <ul>
                <li>Claims</li>

                <li>Customer Acquisition</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Approved Claims</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Total number of approved claims.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Count of records in the Claim object.</p>
              <p style="margin-bottom:0;">Filters applied: The value of Closed field is
                True, and Approved Amount value is greater than 0. </p>
            </td>

            <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e82 ">
              <ul>
                <li>Claims</li>

                <li>My Book of Business</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Approved Claim Amount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Total amount approved for claims.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Sum of all values in the Approved Amount field in the Claim object.</p>
              <p style="margin-bottom:0;">Filters applied:
                The value of Closed field is True, and Approved Amount value is greater than 0.</p>
            </td>

            <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e82 ">
              <ul>
                <li>Claims</li>

                <li>My Book of Business</li>

                <li>Agent Manager: Team Book of Business</li>

                <li>Household Analysis</li>

                <li>My Customers</li>

                <li>Product Analysis</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Loss Ratio</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Total claims in relation to the total premiums earned.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Total Claim Amount / Total Premium Earned</p>
              <p><strong>Total Claims</strong>: Sum of all values in
                the Amount field in the Financial Account Transaction object.</p>
              <p>Filters applied:
                Transaction Type is Credit, Transaction Status is Posted, Transaction Date is in the
                selected duration, and a value exists in the Insurance policy field.</p>
              <p><strong>Total Premium
                  Earned</strong>: Sum of all values in the Amount field in the Financial Account Transaction
                object.</p>
              <p style="margin-bottom:0;">Filters applied: Transaction Type is Debit, Transaction Status is Posted,
                Transaction Date is in the selected duration, and a value exists in the Insurance policy
                field.</p>
            </td>

            <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e82 ">
              <ul>
                <li>Claims</li>

                <li>My Book of Business</li>

                <li>Household Analysis</li>

                <li>My Customers</li>

                <li>Product Analysis</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Claims</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Total number of claims in the selected duration.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">Count of records in the Claim object.</td>

            <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e82 ">
              <ul>
                <li>Claims</li>

                <li>My Book of Business</li>

                <li>Agent Manager: Team Book of Business</li>

                <li>Household Analysis</li>

                <li>My Customers</li>

                <li>Product Analysis</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Age Group</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Age group of the customer.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Customer age groups.</p>
              <ul>
                <li>&lt;18</li>
                <li>18–29</li>
                <li>30–49</li>
                <li>50–69</li>
                <li>&gt;69</li>
                <li>NA</li>
              </ul>
            </td>

            <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e82 ">
              <ul>
                <li>Claims</li>

                <li>Customer Acquisition</li>

                <li>My Customers</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Avg Age of Open Leads and Referrals (Days)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Average duration for which the leads and referrals are open.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Average (Days between Created Date field value and today)</p>
              <p>Filters applied: The value
                of the Lead Status field isn’t Closed - Converted or Closed - Not Converted. And Status
                isn’t Null.</p>
              <p style="margin-bottom:0;">Created Date is a field in the Lead object.</p>
            </td>

            <td data-label="Available in Dashboards" class="slds-cell-wrap" rowspan="21" style="vertical-align:top;" headers="d186186e82 ">Customer Acquisition</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Oldest Lead or Referral Age (Days)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Age of the oldest lead or referral.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Max (Days between Created Date field value and today)</p>
              <p>Filters applied: The value of
                the Lead Status field isn’t Closed - Converted or Closed - Not Converted. And Status isn’t
                Null.</p>
              <p style="margin-bottom:0;">Created Date is a field from the Lead object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Newest Lead or Referral Age (Days)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Age of the newly added lead or referral.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Min (Days between Created Date field value and today)</p>
              <p>Filters applied: The value of
                the Lead Status field isn’t Closed - Converted or Closed - Not Converted. And Status isn’t
                Null.</p>
              <p style="margin-bottom:0;">Created Date is a field from the Lead object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Leads without Activity</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Leads that don’t have activities.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Count of records in the Lead object grouped based on the days between Last Activity
                Date and today.</p>
              <p style="margin-bottom:0;">When there’s no value in the Last Activity Date field, the records are
                grouped based on the days between Created Date and today.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Leads by Age Group</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Leads grouped based on their age.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">Records in the Lead object are grouped based on the duration between Created Date and
              today.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Days Since Last Activity</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Number of days since the last activity on the lead.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Days between Last Activity Date field value and today.</p>
              <p>When there’s no value in the
                Last Activity Date field: Days between Created Date field value and today.</p>
              <p style="margin-bottom:0;">Created
                Date and Last Activity Date are fields from the Lead object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Potential Value Range</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Potential value ranges for leads.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Value Ranges:</p>
              <ul>
                <li>&lt;100 K</li>
                <li>100K-250K</li>
                <li>250K-500K</li>
                <li>More than 500 K</li>
                <li>Not Set</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Lead Age</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">The age of the lead in days.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Number of days between the Created Date field value and today.</p>
              <p style="margin-bottom:0;">Created Date is a
                field from the Lead object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Potential Value</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">The potential value of the lead.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">Value of the Potential field in the Lead object.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Referrer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Name of the person who referred the customer.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">The value of the External Referrer or Internal Referrer field in the Contact
              object.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Referrer Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">The type of referrer.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">If the value of the External Referrer field in the Contact object isn’t Null, then
              Referrer Type is External. If the value of the Internal Referrer field in the Contact object
              isn’t Null, then Referrer Type is Internal.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Closed Leads and Referrals</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Number of leads and referrals that are closed.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Count of records in the Lead object.</p>
              <p style="margin-bottom:0;">Filters applied: The value of the Lead Status
                field isn’t Closed - Converted or Closed - Not Converted.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Internal Referrers</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Number of internal users who referred customers.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">Count of values in the Internal Referrer field in the Contact object.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">External Referrers</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Number of external contacts who referred other customers.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">Count of values in the External Referrer field in the Contact object.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Total Leads</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Total number of leads.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">Count of records in the Lead object.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Processed Leads</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Number of leads that have been processed.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Count of records in the Lead object.</p>
              <p style="margin-bottom:0;">Filters applied: The value of the Lead Status
                field isn’t Closed - Converted or Closed - Not Converted.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Converted Leads</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Number of leads that have been converted.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Count of records in the Lead object.</p>
              <p style="margin-bottom:0;">Filters applied: Converted field value is
                True</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Disqualified Leads</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Number of Leads that aren’t qualified.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Count of records in the Lead object.</p>
              <p style="margin-bottom:0;">Filters applied: The value of the Lead Status
                field is Closed - Not Converted.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Avg Number of Interactions Before Conversion</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Average number of interactions with the customers before a lead is converted.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Average (number of times an event is generated by the Converted Contact ID or Lead ID
                from the Lead object)</p>
              <p>Filters applied: Converted field value is True, and Activity Date
                value is greater than or equal to the Converted Date field value.</p>
              <p style="margin-bottom:0;">Converted Contact
                ID, Lead ID, Converted, Activity Date, and Converted Date are fields from the Lead
                object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Avg Number of Days for Conversion</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Average number of days to convert a lead.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">Number of days between the Created Date and the Conversion DateTime field values in
              the Lead object.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Expressed Interest</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">The product that the customer is interested in.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">Value of the Expressed Interest field in the Lead object.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Customer Interactions</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Number of interactions with the customer.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">Number of times an event is generated by the Converted Contact ID or Lead ID from the
              Lead object.</td>

            <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e82 ">
              <ul>
                <li>Customer Acquisition</li>

                <li>Agent Manager: Team Book of Business</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Lead Conversion Rate</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">The percentage of leads that are converted.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">Number of converted leads / Number of processed leads</td>

            <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e82 ">
              <ul>
                <li>Customer Acquisition</li>

                <li>My Book of Business</li>

                <li>Agent Manager: Team Book of Business</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Processing Time</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">The time taken to process a lead.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">Number of days between the Created Date and the Activity Date in the Lead
              object.</td>

            <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e82 ">
              <ul>
                <li>Claims</li>

                <li>Customer Acquisition</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Gross Written Premium (GWP)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Total gross written premium of insurance policies.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Sum of all Gross Written Premium field values in the Insurance Policy
                object.</p>
              <p>Filters applied: Active field value is True, and the Effective Date field value
                is in the selected period.</p>
              <p style="margin-bottom:0;">Active and Effective Date are fields from the Insurance
                Policy object.</p>
            </td>

            <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e82 ">
              <ul>
                <li>My Book of Business</li>

                <li>Agent Manager: Team Book of Business</li>

                <li>Upsell/Cross-Sell</li>

                <li>My Customers</li>

                <li>Product Analysis</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Customers</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Total number of customers.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">Count of values in the Name Insured field from the Insurance Policy object.</td>

            <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e82 ">
              <ul>
                <li>Claims</li>

                <li>My Book of Business</li>

                <li>Agent Manager: Team Book of Business</li>

                <li>Upsell/Cross-Sell</li>

                <li>Customer Interaction</li>

                <li>My Customers</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Active Policies</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Number of active insurance policies.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Count of records in the Insurance Policy object.</p>
              <p style="margin-bottom:0;">Filter applied: IsActive is True in
                the Insurance Policy object.</p>
            </td>

            <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e82 ">My Book of Business</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Policies In Force</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Number of active insurance policies.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Count of records in the Insurance Policy object.</p>
              <p style="margin-bottom:0;">Filter applied: IsActive is True in
                the Insurance Policy object.</p>
            </td>

            <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e82 ">
              <ul>
                <li>My Book of Business</li>

                <li>Product Analysis</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">New Business Policies</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Number of new insurance policies in a selected period.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Count of records in the Insurance Policy object.</p>
              <p style="margin-bottom:0;">Filters applied: Effective Date is
                in the selected Period, IsActive is True, and IsRenewedPolicy is False.</p>
            </td>

            <td data-label="Available in Dashboards" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d186186e82 ">
              <ul>
                <li>My Book of Business</li>

                <li>Agent Manager: Team Book of Business</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">New Business GWP</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Total gross written premium of new insurance policies.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Sum of all values in the Gross Written Premium field in the Insurance Policy
                object.</p>
              <p style="margin-bottom:0;">Filters applied: Effective Date is in the selected Period, IsActive is True, and
                IsRenewedPolicy is False.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Policies Canceled</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Total number of policies canceled in a selected period.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">Count of unique records in the Insurance Policy object. Filter applied: Cancellation
              Date is in the selected period. </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Renewal Rate</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Percentage of policies renewed.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>(Policies Renewed) / (Policies Renewed + Policies Not Renewed) * 100</p>
              <p><strong>Policies
                  Renewed</strong>: Count of unique records in the Insurance Policy object where Date Renewed or
                Previous Renewal Date is in the selected period, and IsActive is True.</p>
              <p style="margin-bottom:0;"><strong>Policies
                  Not Renewed</strong>: (Count of unique records in the Insurance Policy object where Final
                Renewal Date is in the selected period, Date Renewed field has a value, and IsActive is
                True) - (Count of unique records in the Insurance Policy object where Previous Renewal Date
                is in the selected period, IsActive is True, and Prior Policy field has a
                value)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Customer Retention Rate</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Percentage of customers retained.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">(Count of Person Account records with at least one active policy at the end of the
              selected period) / (Count of Person Account records with at least one active policy 1 day
              before the start date of the selected period) * 100</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Win Rate</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Win Rate</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">(Count of records in the Opportunity object where Stage is Closed Won) / (Total count
              of records in the Opportunity object)</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Policies Renewed</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Total number of policies renewed in a selected period.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Count of unique records in the Insurance Policy object.</p>
              <p style="margin-bottom:0;">Filter applied: Date Renewed
                is in the selected period.</p>
            </td>

            <td data-label="Available in Dashboards" class="slds-cell-wrap" rowspan="16" style="vertical-align:top;" headers="d186186e82 ">My Book of Business</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Claims Filed</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Number of claims filed in a selected duration.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">Count of records in the Claim object where Initiation Date is in the selected
              period.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Customers with Claims</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Number of customers who filed claims.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">Count of Policy Owner field values in the Claim object. Filter applied: Initiation
              Date is in the selected period. </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Open Opportunities' Amount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Total amount from open opportunities.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Sum of all values in the Amount field from the Opportunity object.</p>
              <p style="margin-bottom:0;">Filter applied:
                IsClosed is False</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Open Opportunities</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Total number of open opportunities.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Count of records in the Opportunity object.</p>
              <p style="margin-bottom:0;">Filter applied: IsClosed is
                False</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Average Age of Closed Leads (Days)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Average age of the closed deals.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Duration between Created Date and today.</p>
              <p style="margin-bottom:0;">Filter applied: Status is Closed -
                Converted</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Average Age of Opportunities (Days)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Average age of opportunities.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">Duration between Created Date and today.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Coverages</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Total number of active insurance policy coverages.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Count of records in the Insurance Policy Coverage object.</p>
              <p style="margin-bottom:0;">Filter applied: IsActive
                is True in the Insurance Policy object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Total Premium Amount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Total premium amount for the insurance policy coverages.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">Sum of all values in the Premium Amount field in the Insurance Policy Coverage
              object.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Policy Start Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Date when the policy is created.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">Value of the Created Date field in the Insurance Policy object.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Policy Renewal Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Renewal date of the insurance policy.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">Value of the Renewal Date field in the Insurance Policy object.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Total Revenue</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Total revenue from insurance products.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">Sum of values in the Total Revenue field from the FS(INS) - Product Earnings and Fees
              Insurance dataset.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Total Commissions</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Total commissions earned.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">Sum of values in the Total Commissions field from the FS(INS) - Product Earnings and
              Fees Insurance dataset.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Total Fees</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Total fee collected.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">Sum of values in the Total Fees field from the FS(INS) - Product Earnings and Fees
              Insurance dataset.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Total Premiums</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Total premiums from insurance policies.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">Sum of values in the Total Premiums field from the FS(INS) - Product Earnings and Fees
              Insurance dataset.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Snapshot Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Date when the snapshot was taken.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">Value of the Snapshot Date field in the FS(INS) - Product Earnings and Fees Insurance
              dataset.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Policy Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Name of the insurance policy.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">Policy Name field value in the Insurance Policy object.</td>

            <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e82 ">
              <ul>
                <li>Claims</li>

                <li>My Book of Business</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Coverage Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Name of the insurance policy coverage.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">Value of the Coverage Name field from the Insurance Policy Coverage object.</td>

            <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e82 ">
              <ul>
                <li>My Book of Business</li>

                <li>Upsell/Cross-sell</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Policy Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Type of the insurance policy.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">Value of the Policy Type field in the Insurance Policy object.</td>

            <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e82 ">
              <ul>
                <li>Claims</li>

                <li>My Book of Business</li>

                <li>Agent Manager: Team Book of Business</li>

                <li>Upsell/Cross-Sell</li>

                <li>Household Analysis</li>

                <li>Product Analysis</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Policy Owner</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Name of the person who owns the policy.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">Value of the Name Insured field in the Insurance Policy object.</td>

            <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e82 ">
              <ul>
                <li>Claims</li>

                <li>My Book of Business</li>

                <li>Agent Manager: Team Book of Business</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Plan Tier</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Category of the insurance plan.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">Value of the Plan Tier field in the Insurance Policy object.</td>

            <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e82 ">
              <ul>
                <li>My Book of Business</li>

                <li>Upsell/Cross-Sell</li>

                <li>Product Analysis</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Product</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Name of the insurance product.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">Value of the Product field in the Insurance Policy object.</td>

            <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e82 ">
              <ul>
                <li>Claims</li>

                <li>My Book of Business</li>

                <li>Agent Manager: Team Book of Business</li>

                <li>Product Analysis</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Premium Frequency</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Frequency of the premium amount payment.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">Value of the Premium Frequency field in the Insurance Policy object.</td>

            <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e82 ">Upsell/Cross-sell</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Activities</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Number of tasks and events.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">Count of records in the Task object + Count of records in the Event object.</td>

            <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e82 ">
              <ul>
                <li>Agent Home</li>

                <li>Agent Manager: Team Book of Business</li>

                <li>Customer Interaction</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Activity Appointments</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Number of appointments.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">Count of Task and Event records where the TaskSubtype is Task.</td>

            <td data-label="Available in Dashboards" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d186186e82 ">Agent Manager: Team Book of Business</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Activity Emails</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Number of emails.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">Count of Task and Event records where the TaskSubtype is Email.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Activity Calls</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Number of calls.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">Count of Task and Event records where the TaskSubtype is Call.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Opportunities Created</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Total number of opportunities created in a selected period.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Count of records in the Opportunity object.</p>
              <p style="margin-bottom:0;">Filters applied: Created Date is in the
                selected period, and IsClosed is False.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Closed Won Opportunities</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Total number of opportunities won in a selected period.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Count of records in the Opportunity object.</p>
              <p style="margin-bottom:0;">Filters applied: Closed Date is in the
                selected period, IsWon is True, and IsClosed is False.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Average Number of Days Before Opportunity is Closed Won</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Average number of days before an opportunity is closed won.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">Average of duration between Created Date and Close Date.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Renewed Policies</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Total number of policies renewed in a selected period.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">
              <p>Count of unique policies in the Insurance Policy object.</p>
              <p style="margin-bottom:0;">Filters applied: Date
                Renewed or Previous Renewal Date is in the selected period, and IsActive is
                True.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Avg Number of Days Before First Customer Interaction</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Average number of days before interacting with the customer for the first
              time.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">Duration between Created Date and Activity Date.</td>

            <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e82 ">
              <ul>
                <li>Customer Acquisition</li>

                <li>Agent Manager: Team Book of Business</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e73 ">Agent</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e76 ">Name of the policy agent.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e79 ">Value of the User Name field or the Contact Name field in the Producer object.</td>

            <td data-label="Available in Dashboards" class="slds-cell-wrap" style="vertical-align:top;" headers="d186186e82 ">
              <ul>
                <li>Agent Manager: Team Book of Business</li>

                <li>Upsell/Cross-Sell</li>

                <li>Customer Interaction</li>

                <li>My Customers</li>

                <li>Household Analysis</li>

                <li>Product Analysis</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>