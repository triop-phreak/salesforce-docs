---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15f47f7cb4a20fc234833811240ba6bdc95a5f8c8da0bf4103df990cccfead65
title: Key Performance Indicators (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_claims_policy_analytics_metrics.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_claims_policy_analytics_metrics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 53e828be4bd5a31752993a68109fcf8a0dddcddab39be1cb630aa6e80a590fab
description: Learn the definitions and calculations of key metrics shown in Insurance Claims and Policy Analytics.
products:
  - Financial Services
release: "264"
---
# Key Performance Indicators (Managed Package)

Learn the definitions and calculations of key metrics shown in Insurance Claims and Policy Analytics.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions where <span>Financial Services Cloud</span> for Insurance is enabled and Vlocity Insurance is installed</td></tr></tbody></table>

This table lists the key metrics and their calculations.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d120400e71">Metric</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d120400e74">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d120400e77">Calculation</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Claims Open Tasks</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Number of claims-related open tasks.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">
              <p>Count of records in the Task object, where:</p><a name="fsc_claims_policy_analytics_metrics__ul_cgt_1sv_mtb"><!-- --></a>
              <ul id="fsc_claims_policy_analytics_metrics__ul_cgt_1sv_mtb">
                <li>The value of the Related To field is either Claim or Claim Coverage.</li>
                <li>The value of the Status field isn’t Completed.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Open Tasks by Due Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Claims-related open tasks grouped by due date.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">
              <p>Claims-related open tasks grouped by these due date groups:</p><a name="fsc_claims_policy_analytics_metrics__ul_gg3_cxc_ntb"><!-- --></a>
              <ul id="fsc_claims_policy_analytics_metrics__ul_gg3_cxc_ntb">
                <li>Overdue</li>
                <li>Due today</li>
                <li>Due tomorrow</li>
                <li>Due in 3–4 days</li>
                <li>Due in 4–7 days</li>
                <li>Due after this week</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Open Tasks by Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Open tasks grouped by task type.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">Open Tasks grouped by the values in the Type field in the Task object.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Open Tasks by Priority</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Open tasks grouped by priority.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">Open Tasks grouped by the values in the Priority field in the Task
              object.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Open Claims</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Number of open claims.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">
              <p>Count of values in the Claim Number field from the Claim object, where:</p><a name="fsc_claims_policy_analytics_metrics__ul_rhl_fsv_mtb"><!-- --></a>
              <ul id="fsc_claims_policy_analytics_metrics__ul_rhl_fsv_mtb">
                <li>The value of the Closed field is False.</li>
                <li>Claim Number and Closed are fields in the Claim object.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Open Claims by Open Duration</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Open claims by the duration for which they’re open.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">
              <p>Days between Initiation Date and today, where:</p><a name="fsc_claims_policy_analytics_metrics__ul_lb4_3sv_mtb"><!-- --></a>
              <ul id="fsc_claims_policy_analytics_metrics__ul_lb4_3sv_mtb">
                <li>The value of the Closed field is False.</li>
                <li>Initiation Date and Closed are fields in the Claim object.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Average Claim Settling Time</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Average time taken to settle a claim.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">
              <p>Average of days between Finalized Date and Initiation Date for all claims,
                where:</p><a name="fsc_claims_policy_analytics_metrics__ul_dxb_lsv_mtb"><!-- --></a>
              <ul id="fsc_claims_policy_analytics_metrics__ul_dxb_lsv_mtb">
                <li>The value of the Closed field is True.</li>
                <li>A value exists in the Finalized Date field.</li>
                <li>Finalized Date, Initiation Date, and Closed are fields in the Claim object.
                </li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Open Claims by Status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Open claims grouped by status.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">Open Claims grouped by the values in the Status field in the Claim
              object.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Open Claims by Loss Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Open claims grouped by loss type.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">Open Claims grouped by the values in the Loss Type field in the Claim
              object.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Open Tasks</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Number of open tasks related to insurance policies or quotes.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">
              <p>Count of records in the Task object, where:</p><a name="fsc_claims_policy_analytics_metrics__ul_rkx_nsv_mtb"><!-- --></a>
              <ul id="fsc_claims_policy_analytics_metrics__ul_rkx_nsv_mtb">
                <li>The value of Related To field is either Insurance Policy or Quote.</li>
                <li>The value of the Status field isn’t Completed.</li>
                <li>Related To and Status are fields in the Task object.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Open Tasks by Due Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Insurance policy or quote-related open tasks grouped by due date.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">
              <p>Insurance Policy or Quote-related open tasks grouped by these due dates:</p><a name="fsc_claims_policy_analytics_metrics__ul_hg3_cxc_ntb"><!-- --></a>
              <ul id="fsc_claims_policy_analytics_metrics__ul_hg3_cxc_ntb">
                <li>Overdue</li>
                <li>Due today</li>
                <li>Due tomorrow</li>
                <li>Due in 3–4 days</li>
                <li>Due in 4–7 days</li>
                <li>Due after this week</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Open Tasks by Priority</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Open tasks grouped by priority.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">Open tasks grouped by the values in the Priority field.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Open Quotes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Number of open quotes.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">
              <p>Count of records in the Quote object, where:</p><a name="fsc_claims_policy_analytics_metrics__ul_yqy_qsv_mtb"><!-- --></a>
              <ul id="fsc_claims_policy_analytics_metrics__ul_yqy_qsv_mtb">
                <li>The End Date field doesn’t have a value or the End Date field value is greater
                  than or equal to today.</li>
                <li>The Status field value isn’t Issued, Rejected, or Denied.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Open Quotes by Open Duration Groups</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Open quotes grouped by the open duration groups.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">
              <p>Open quotes grouped by these open duration groups:</p><a name="fsc_claims_policy_analytics_metrics__ul_ig3_cxc_ntb"><!-- --></a>
              <ul id="fsc_claims_policy_analytics_metrics__ul_ig3_cxc_ntb">
                <li>Quotes open for less than 2 days</li>
                <li>Quotes open for 2–7 days</li>
                <li>Quotes open for 1–2 weeks</li>
                <li>Quotes open for 3–4 weeks</li>
                <li>Quotes open for more than 4 weeks</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Open Quotes by Open Duration</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Open quotes by open duration.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">
              <p>Open quotes grouped by the duration between the Effective Date and today,
                where:</p><a name="fsc_claims_policy_analytics_metrics__ul_zhp_vsv_mtb"><!-- --></a>
              <ul id="fsc_claims_policy_analytics_metrics__ul_zhp_vsv_mtb">
                <li>The value of the Status field isn’t Issued, Rejected, or Denied.</li>
                <li>Effective Date and Status are fields in the Quote object.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Quoted Commission</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Commission amount for an open quote.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">Sum of the Commission Amount field values for all open quotes.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Policies Up For Renewal</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Number of policies that are up for renewal in the selected duration.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">
              <p>Count of records in the Insurance Policy object, where:</p><a name="fsc_claims_policy_analytics_metrics__ul_nbc_xsv_mtb"><!-- --></a>
              <ul id="fsc_claims_policy_analytics_metrics__ul_nbc_xsv_mtb">
                <li>The value of the Final Renewal Date field is in the selected duration. If the
                  Final Renewal Date doesn’t have a value, the Renewal Date field is
                  considered.</li>
                <li>The value of the Status field isn’t Terminated, Canceled, or Customer
                  Rejected.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Days to Renewal</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Number of days before the policy renewal due date.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">
              <p>Duration in days between the Final Renewal Date and today.</p>
              <p style="margin-bottom:0;">When the Final
                Renewal Date field doesn’t have a value: Duration in days between the Renewal Date
                and today. Final Renewal Date and Renewal Date are fields in the Insurance Policy
                object.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Gross Written Premium</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Total gross written premium of all policies.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">Sum of the Gross Written Premium values in the Insurance Policy object.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Earned Commissions</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Total commission amount from insurance policies.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">
              <p>Sum of the Total Commission Amount field values in the Insurance Policy object,
                where:</p><a name="fsc_claims_policy_analytics_metrics__ul_nwz_2tv_mtb"><!-- --></a>
              <ul id="fsc_claims_policy_analytics_metrics__ul_nwz_2tv_mtb">
                <li>The value of the Effective Date field is in the selected duration.</li>
                <li>Total Commission Amount and Effective Date are fields in the Insurance Policy
                  object.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Quote Conversion Rate</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Percentage of quotes converted to policies.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">(Count of records in the Insurance Policy object with a value in the Source
              Quote field)/(Count of records in the Quote object) * 100, where the value of the
              Effective Date field is in the selected duration.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Policy Renewal Rate</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Percentage of policies renewed.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">
              <p>Policies Renewed * 100/(Policies Renewed + Policies Not Renewed)</p>
              <p>Policies
                Renewed: Count of Insurance Policy records where the Final Renewal Date or Renewal
                Date field value is in the selected duration, and a value exists in the Date
                Renewed field.</p>
              <p style="margin-bottom:0;">Policies Not Renewed: Count of Insurance Policy records where
                the Final Renewal Date field value or Renewal Date field value is in the selected
                duration. The Date Renewed field doesn’t have a value and the Status field value
                is Terminated, Cancelled, or Customer Rejected.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Quote Conversion Rate based on Amount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Percentage of quotes converted to policies based on premium.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">(Sum of Gross Written Premium of Insurance Policy records with a value in the
              Source Quote field)/(GWP of all Quotes) * 100, where the value of the Effective Date
              field is in the selected duration.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Policy Renewal Rate based on GWP</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Percentage of policies renewed based on premium.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">
              <p>(Sum of Gross Written Premium of Policies Renewed * 100)/(Sum of Gross Written
                Premium of Policies Renewed + Sum of Gross Written Premium of Policies Not
                Renewed)</p>
              <p>Policies Renewed: Count of Insurance Policy records where the Final
                Renewal Date or Renewal Date field value is in the selected duration, and a value
                exists in the Date Renewed field.</p>
              <p style="margin-bottom:0;">Policies Not Renewed: Count of Insurance
                Policy records where the Final Renewal Date field value or Renewal Date field
                value is in the selected duration. The Date Renewed field doesn’t have a value and
                the Status field value is Terminated, Cancelled, or Customer Rejected.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Open Tasks by Open Duration</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Open tasks grouped by the duration for which they’re open.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">
              <p>Open tasks grouped by these open duration groups:</p><a name="fsc_claims_policy_analytics_metrics__ul_jg3_cxc_ntb"><!-- --></a>
              <ul id="fsc_claims_policy_analytics_metrics__ul_jg3_cxc_ntb">
                <li>Open for less than 2 days</li>
                <li>Open for 2–7 days</li>
                <li>Open for 1–2 weeks</li>
                <li>Open for 3–4 weeks</li>
                <li>Open for more than 4 weeks</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Open Claims by Severity</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Open claims grouped by severity.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">Open Claims grouped by the values in the Severity field in the Claim
              object.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Tasks Related to Quotes or Policies</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Number of open tasks related to insurance policies or quotes.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">
              <p>Count of records in the Task object, where:</p><a name="fsc_claims_policy_analytics_metrics__ul_nkd_jtv_mtb"><!-- --></a>
              <ul id="fsc_claims_policy_analytics_metrics__ul_nkd_jtv_mtb">
                <li>The value of Related To field is either Insurance Policy or Quote, and the
                  value of the Status field isn’t Completed.</li>
                <li>Related To and Status are fields in the Task object.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Total Policies</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Total number of insurance policies.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">Count of records in the Insurance Policy object, where the value of the
              Effective Date field is in the selected duration.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Endorsed Policies</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Total number of endorsed policies.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">
              <p>Count of records in the Insurance Policy object, where:</p><a name="fsc_claims_policy_analytics_metrics__ul_hym_ntv_mtb"><!-- --></a>
              <ul id="fsc_claims_policy_analytics_metrics__ul_hym_ntv_mtb">
                <li>The value of the Effective Date field is in the selected duration.</li>
                <li>A value exists in the Prior Policy field.</li>
              </ul>
              <p style="margin-bottom:0;">.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">GWP from New Businesses</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Total gross written premium from new insurance policies.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">
              <p>Sum of the Gross Written Premium values in the Insurance Policy object,
                where:</p><a name="fsc_claims_policy_analytics_metrics__ul_s1g_ptv_mtb"><!-- --></a>
              <ul id="fsc_claims_policy_analytics_metrics__ul_s1g_ptv_mtb">
                <li>The value of the Effective Date field is in the selected duration.</li>
                <li>The Renewed Policy field value is False.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Policies from New Businesses</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Number of policies from new businesses.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">
              <p>Count of records in the Insurance Policy object, where:</p><a name="fsc_claims_policy_analytics_metrics__ul_w5y_qtv_mtb"><!-- --></a>
              <ul id="fsc_claims_policy_analytics_metrics__ul_w5y_qtv_mtb">
                <li>The value of the Effective Date field is in the selected duration.</li>
                <li>A value doesn't exist in the Prior Policy field.</li>
                <li>The Renewed Policy field value is False.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Total GWP</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Total gross written premium of the policies in the selected duration.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">Sum of the values in the Gross Written Premium field in the Insurance Policy
              object, where the value of the Effective Date field is in the selected
              duration.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Total Quotes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Total number of quotes in the selected duration.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">
              <p>Count of records in the Quote object, where:</p><a name="fsc_claims_policy_analytics_metrics__ul_fwm_vtv_mtb"><!-- --></a>
              <ul id="fsc_claims_policy_analytics_metrics__ul_fwm_vtv_mtb">
                <li>The value of the Effective Date field is in the selected duration.</li>
                <li>The value of the Status field is Issued, Rejected, or, Denied.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Total Quoted Premium</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Total premium amount quoted in the selected duration.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">
              <p>Sum of the values in the Total Premium field in the Quote object, where:</p><a name="fsc_claims_policy_analytics_metrics__ul_ep4_xtv_mtb"><!-- --></a>
              <ul id="fsc_claims_policy_analytics_metrics__ul_ep4_xtv_mtb">
                <li>The value of the Effective Date field is in the selected duration.</li>
                <li>The value of the Status field is Issued, Rejected, or Denied.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Average Quoted Premium</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Average of the premium amounts quoted.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">(Sum of Total Premium values in the Quote object) / (Count of records in the
              Quote object)</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Average GWP</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Average gross written premium of policies in the selected duration.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">(Sum of Gross Written Premium values in the Insurance Policy object) / (Count
              of records in the Insurance Policy object), where the value of the Effective Date
              field is in the selected duration.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">New Claims</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Number of new claims in the selected duration.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">Count of values in the Claim Number field from the Claim object, where the
              value of Initiation Date is in the selected duration.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Pending Claims</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Number of claims pending settlement. These claims are carried forward from a
              previous period to the current period.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">Count of values in the Claim Number field from the Claim object, where the
              value of the Closed field is False in the selected duration.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Closed Claims</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Number of claims closed in the selected duration.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">
              <p>Count of values in the Claim Number field from the Claim object, where:</p><a name="fsc_claims_policy_analytics_metrics__ul_k5p_d5v_mtb"><!-- --></a>
              <ul id="fsc_claims_policy_analytics_metrics__ul_k5p_d5v_mtb">
                <li>The value of the Finalized Date field is in the selected duration.</li>
                <li>The Closed field value is True.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Claim Closure Rate</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Percentage of claims closed in the selected duration.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">(Claims Closed) / (New Claims + Pending Claims) * 100</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Total Amount Paid</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Total amount paid to customers.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">Total Loss Amount + Total Expense Paid</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Total Loss Amount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Total amount paid for losses in the selected duration.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">
              <p>Sum of the values in the Adjusted Amount field in the Claim Coverage Payment
                Detail object, where:</p><a name="fsc_claims_policy_analytics_metrics__ul_dtk_f5v_mtb"><!-- --></a>
              <ul id="fsc_claims_policy_analytics_metrics__ul_dtk_f5v_mtb">
                <li>The value of the Type field is Loss. </li>
                <li>A lookup to Claim Payment Summary exists and the value of Payment Date is in
                  the selected duration.</li>
                <li>Type and Claim Payment Summary are fields in the Claim Coverage Payment Detail
                  object.</li>
                <li>Payment Date is a field in the Claim Payment Summary object.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Total Expense Paid</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Total expenses paid in the selected duration.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">
              <p>Sum of the values in the Adjusted Amount field in the Claim Coverage Payment
                Detail object, where:</p><a name="fsc_claims_policy_analytics_metrics__ul_lww_j5v_mtb"><!-- --></a>
              <ul id="fsc_claims_policy_analytics_metrics__ul_lww_j5v_mtb">
                <li>The value of the Type field is Expense.</li>
                <li>A lookup to Claim Payment Summary exists and the value of Payment Date is in
                  the selected duration.</li>
                <li>Type and Claim Payment Summary are fields in the Claim Coverage Payment Detail
                  object.</li>
                <li>Payment Date is a field in the Claim Payment Summary object.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Current Loss Reserve</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Total losses incurred that are pending payment.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">Sum of the values in the Loss Reserve Amount field in the Claim Coverage
              object, where the value of the Closed field is False in the Claim ID lookup.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Current Expense Reserve Amount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Total expenses incurred that are pending payment.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">Sum of the values in the Expense Reserve Amount field in the Claim Coverage
              object, where the value of the Closed field is False in the Claim ID lookup.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Loss Ratio</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Losses incurred due to claims as a percentage of the premiums earned.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">(Total Loss Paid + Total Expense Paid) / Earned Premium</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Earned Premium</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Total premium earned in the selected duration.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">
              <p>(Total Premium / Policy Term) * (Date Y - Date X)</p>
              <p>Total Premium = Sum of the
                values in the Term Premium field in the Insurance Policy Coverage
                object.</p>
              <p>Policy Term = (The value of the Expiration Date field in the
                Insurance Policy object) - (The value of the Effective Date field in the Insurance
                Policy object).</p>
              <p>Here's how Date X and Date Y are calculated:</p><a name="fsc_claims_policy_analytics_metrics__ul_kg3_cxc_ntb"><!-- --></a>
              <ul id="fsc_claims_policy_analytics_metrics__ul_kg3_cxc_ntb">
                <li>When the effective date is in the selected duration and the expiration date is
                  greater than or equal to the end date of the selected duration:<a name="fsc_claims_policy_analytics_metrics__ul_lg3_cxc_ntb"><!-- --></a>
                  <ul id="fsc_claims_policy_analytics_metrics__ul_lg3_cxc_ntb">
                    <li>Date X = Effective Date</li>
                    <li>Date Y = End date of the selected duration</li>
                  </ul>
                </li>
                <li>When the effective date is less than or equal to the start of the selected
                  duration and the expiration date is in the selected duration:<a name="fsc_claims_policy_analytics_metrics__ul_mg3_cxc_ntb"><!-- --></a>
                  <ul id="fsc_claims_policy_analytics_metrics__ul_mg3_cxc_ntb">
                    <li>Date X = Start date of the selected duration</li>
                    <li>Date Y = Expiration Date</li>
                  </ul>
                </li>
                <li>When the effective date is less than or equal to the start of the selected
                  duration and the expiration date is greater than or equal to the end date of the
                  selected duration:<a name="fsc_claims_policy_analytics_metrics__ul_ng3_cxc_ntb"><!-- --></a>
                  <ul id="fsc_claims_policy_analytics_metrics__ul_ng3_cxc_ntb">
                    <li>Date X = Start date of the selected duration</li>
                    <li>Date Y = End date of the selected duration</li>
                  </ul>
                </li>
                <li>When the effective date and expiration date are in the selected duration:<a name="fsc_claims_policy_analytics_metrics__ul_og3_cxc_ntb"><!-- --></a>
                  <ul id="fsc_claims_policy_analytics_metrics__ul_og3_cxc_ntb">
                    <li>Date X = Effective Date</li>
                    <li>Date Y = Expiration Date</li>
                  </ul>
                </li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Settlement Ratio</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Percentage of claims settled in the selected duration.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">
              <p>Approved Claims / Total Closed Claims</p>
              <p>Approved Claims = Count of records in
                the Claims object where Finalized Date in the selected duration and Closed is
                True. The claim has at least one corresponding record in the Claim Coverage
                Payment Detail object where: </p><a name="fsc_claims_policy_analytics_metrics__ul_mcy_fwc_ntb"><!-- --></a>
              <ul id="fsc_claims_policy_analytics_metrics__ul_mcy_fwc_ntb">
                <li>Type is Loss</li>
                <li>Adjusted Amount is greater than 0</li>
                <li>A value exists in the Claim Payment Summary field</li>
              </ul>
              <p style="margin-bottom:0;">Closed Claims = Count of records in the Claims object where Finalized Date
                is in the selected duration and Closed is True.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Open Tasks by Open Duration</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Open tasks grouped by the duration for which they’re open.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">
              <p>Open tasks grouped by these open duration groups:</p><a name="fsc_claims_policy_analytics_metrics__ul_gvd_d2w_mtb"><!-- --></a>
              <ul id="fsc_claims_policy_analytics_metrics__ul_gvd_d2w_mtb">
                <li>Open for less than 2 days</li>
                <li>Open for 2–7 days</li>
                <li>Open for 1–2 weeks</li>
                <li>Open for 3–4 weeks</li>
                <li>Open for more than 4 weeks</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Open Claims by Severity</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Open claims grouped by severity.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">Open Claims grouped by the values in the Severity field in the Claim
              object.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Tasks Related to Quotes or Policies</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Number of open tasks related to insurance policies or quotes.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">
              <p>Count of records in the Task object, where:</p><a name="fsc_claims_policy_analytics_metrics__ul_fbj_k2w_mtb"><!-- --></a>
              <ul id="fsc_claims_policy_analytics_metrics__ul_fbj_k2w_mtb">
                <li>The value of the Related To field is either Insurance Policy or Quote, and the
                  value of the Status field isn’t Completed.</li>
                <li>Related To and Status are fields in the Task object.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Total Policies</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Total number of insurance policies.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">Count of records in the Insurance Policy object, where the value of the
              Effective Date field is in the selected duration.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Endorsed Policies</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Total number of endorsed policies.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">
              <p>Count of records in the Insurance Policy object, where:</p><a name="fsc_claims_policy_analytics_metrics__ul_cvt_p2w_mtb"><!-- --></a>
              <ul id="fsc_claims_policy_analytics_metrics__ul_cvt_p2w_mtb">
                <li>The value of the Effective Date field is in the selected duration.</li>
                <li>A value exists in the Prior Policy field.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">GWP from New Businesses</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Total gross written premium from new insurance policies.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">
              <p>Sum of the Gross Written Premium values in the Insurance Policy object,
                where:</p><a name="fsc_claims_policy_analytics_metrics__ul_p54_s2w_mtb"><!-- --></a>
              <ul id="fsc_claims_policy_analytics_metrics__ul_p54_s2w_mtb">
                <li>The value of the Effective Date field is in the selected duration.</li>
                <li>The Renewed Policy field value is False.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Policies from New Businesses</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Number of policies from new businesses.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">
              <p>Count of records in the Insurance Policy object, where:</p><a name="fsc_claims_policy_analytics_metrics__ul_dxf_v2w_mtb"><!-- --></a>
              <ul id="fsc_claims_policy_analytics_metrics__ul_dxf_v2w_mtb">
                <li>The value of the Effective Date field is in the selected duration.</li>
                <li>A value doesn't exist in the Prior Policy field.</li>
                <li>The Renewed Policy field value is False.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Total GWP</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Total gross written premium of the policies in the selected duration.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">Sum of the values in the Gross Written Premium field in the Insurance Policy
              object, where the value of the Effective Date field is in the selected
              duration.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Total Quotes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Total number of quotes in the selected duration.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">
              <p>Count of records in the Quote object, where:</p><a name="fsc_claims_policy_analytics_metrics__ul_izp_z2w_mtb"><!-- --></a>
              <ul id="fsc_claims_policy_analytics_metrics__ul_izp_z2w_mtb">
                <li>The value of the Effective Date field is in the selected duration.</li>
                <li>The value of the Status field is Issued, Rejected, or Denied.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Total Quoted Premium</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Total premium amount quoted in the selected duration.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">
              <p>Sum of the values in the Total Premium field in the Quote object, where:</p><a name="fsc_claims_policy_analytics_metrics__ul_q1y_bfw_mtb"><!-- --></a>
              <ul id="fsc_claims_policy_analytics_metrics__ul_q1y_bfw_mtb">
                <li>The value of the Effective Date field is in the selected duration.</li>
                <li>
                  <p dir="ltr">The value of the Status field is Issued, Rejected, or Denied.</p>
                </li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Average Quoted Premium</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Average of the premium amounts quoted.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">(Sum of Total Premium values in the Quote object) / (Count of records in the
              Quote object)</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Average GWP</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Average gross written premium of policies in the selected duration.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">(Sum of Gross Written Premium values in the Insurance Policy object) / (Count
              of records in the Insurance Policy object), where the value of the Effective Date
              field is in the selected duration.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">New Claims</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Number of new claims in the selected duration.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">Count of the values in the Claim Number field from the Claim object, where the
              value of Initiation Date is in the selected duration.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Pending Claims</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Number of claims pending settlement. These claims are carried forward from a
              previous period to the current period.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">Count of the values in the Claim Number field from the Claim object, where the
              value of Closed field is False in the selected duration.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Closed Claims</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Number of claims closed in the selected duration.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">
              <p>Count of the values in the Claim Number field from the Claim object, where:</p><a name="fsc_claims_policy_analytics_metrics__ul_ex4_kfw_mtb"><!-- --></a>
              <ul id="fsc_claims_policy_analytics_metrics__ul_ex4_kfw_mtb">
                <li>The value of the Finalized Date field is in the selected duration.</li>
                <li>The Closed field value is True.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Claim Closure Rate</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Percentage of claims closed in the selected duration.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">(Claims Closed) / (New Claims + Pending Claims) * 100</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Total Amount Paid</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Total amount paid to customers.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">Total Loss Amount + Total Expense Paid</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Total Loss Amount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Total amount paid for losses in the selected duration.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">
              <p dir="ltr">Sum of the values in the Adjusted Amount field in the Claim Coverage
                Payment Detail object, where:</p><a name="fsc_claims_policy_analytics_metrics__ul_abl_rfw_mtb"><!-- --></a>
              <ul id="fsc_claims_policy_analytics_metrics__ul_abl_rfw_mtb">
                <li>The value of the Type field is Loss.</li>

                <li>A lookup to Claim Payment Summary exists and the value of Payment Date is in
                  the selected duration.</li>

                <li>Type and Claim Payment Summary are fields in the Claim Coverage Payment Detail
                  object. </li>

                <li>
                  <p dir="ltr">Payment Date is a field in the Claim Payment Summary object.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Total Expense Paid</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Total expenses paid in the selected duration.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">
              <p>Sum of the values in the Adjusted Amount field in the Claim Coverage Payment
                Detail object, where:</p><a name="fsc_claims_policy_analytics_metrics__ul_ilp_vfw_mtb"><!-- --></a>
              <ul id="fsc_claims_policy_analytics_metrics__ul_ilp_vfw_mtb">
                <li>The value of the Type field is Expense.</li>
                <li>A lookup to Claim Payment Summary exists and the value of Payment Date is in
                  the selected duration.</li>
                <li>Type and Claim Payment Summary are fields in the Claim Coverage Payment Detail
                  object. </li>
                <li>Payment Date is a field in the Claim Payment Summary object.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Current Loss Reserve</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Total losses incurred that are pending payment.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">Sum of the values in the Loss Reserve Amount field in the Claim Coverage
              object, where the value of the Closed field is False in the Claim ID lookup.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Current Expense Reserve Amount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Total expenses incurred that are pending payment.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">Sum of the values in the Expense Reserve Amount field in the Claim Coverage
              object, where the value of the Closed field is False in the Claim ID lookup.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Loss Ratio</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Losses incurred due to claims as a percentage of the premiums earned.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">(Total Loss Paid + Total Expense Paid) / Earned Premium</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Earned Premium</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Total premium earned in the selected duration.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">
              <p>(Total Premium / Policy Term) * (Date Y - Date X)</p>
              <p>Total Premium = Sum of the values in the Term Premium field in the Insurance
                Policy Coverage object.</p>
              <p>Policy Term = (The value of the Expiration Date field in the Insurance Policy
                object) - (The value of the Effective Date field in the Insurance Policy
                object).</p>
              <p>Here's how Date X and Date Y are calculated :</p><a name="fsc_claims_policy_analytics_metrics__ul_syz_fgw_mtb"><!-- --></a>
              <ul id="fsc_claims_policy_analytics_metrics__ul_syz_fgw_mtb">
                <li>When the effective date is in the selected duration and the expiration date is
                  greater than or equal to the end date of the selected duration:<a name="fsc_claims_policy_analytics_metrics__ul_jdy_ggw_mtb"><!-- --></a>
                  <ul id="fsc_claims_policy_analytics_metrics__ul_jdy_ggw_mtb">
                    <li>Date X = Effective Date</li>
                    <li>Date Y = End date of the selected duration</li>
                  </ul>
                </li>

                <li>
                  <p dir="ltr">When the effective date is less than or equal to the start of the
                    selected duration and the expiration date is in the selected duration:</p>
                  <a name="fsc_claims_policy_analytics_metrics__ul_kb3_jgw_mtb"><!-- --></a>
                  <ul id="fsc_claims_policy_analytics_metrics__ul_kb3_jgw_mtb">
                    <li>Date X = Start date of the selected duration</li>

                    <li>Date Y = Expiration Date</li>

                  </ul>

                </li>

                <li>When the effective date is less than or equal to the start of the selected
                  duration and the expiration date is greater than or equal to the end date of the
                  selected duration:<a name="fsc_claims_policy_analytics_metrics__ul_wdp_lgw_mtb"><!-- --></a>
                  <ul id="fsc_claims_policy_analytics_metrics__ul_wdp_lgw_mtb">
                    <li>Date X = Start date of the selected duration</li>
                    <li>Date Y = End date of the selected duration</li>
                  </ul>
                </li>

                <li>
                  <p dir="ltr">When the effective date and expiration date are in the selected
                    duration:</p>
                  <a name="fsc_claims_policy_analytics_metrics__ul_xv2_4gw_mtb"><!-- --></a>
                  <ul id="fsc_claims_policy_analytics_metrics__ul_xv2_4gw_mtb">
                    <li>Date X = Effective Date</li>

                    <li>Date Y = Expiration Date</li>

                  </ul>

                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Settlement Ratio</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Percentage of claims settled in the selected duration.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">
              <p>Approved Claims / Total Closed Claims</p>
              <p>Approved Claims = Count of records in the Claims object where Finalized Date is
                in the selected duration and Closed is True. The claims object has at least one
                corresponding record in the Claim Coverage Payment Detail object, where:</p><a name="fsc_claims_policy_analytics_metrics__ul_anj_lwc_ntb"><!-- --></a>
              <ul id="fsc_claims_policy_analytics_metrics__ul_anj_lwc_ntb">
                <li>Type is Loss</li>

                <li>Adjusted Amount is greater than 0</li>

                <li>A value exists in the Claim Payment Summary field.</li>

              </ul>
              <p style="margin-bottom:0;" dir="ltr">Closed Claims = Count of records in the Claims object where Finalized
                Date is in the selected duration and Closed is True.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Sales by State</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Total gross written premium amount of all policies by the billing
              state.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">Sum of Gross Written Premium from Insurance Policy, where effective date is in
              the selected duration grouped by InsurancePolicy.NameInsured.BillingState.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">GWP from Renewals</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Total gross written premium amount from the renewed policies.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">
              <p>Sum of Gross Written Premium of Policies Renewed, where:</p><a name="fsc_claims_policy_analytics_metrics__ul_oxy_wgw_mtb"><!-- --></a>
              <ul id="fsc_claims_policy_analytics_metrics__ul_oxy_wgw_mtb">
                <li>The Final Renewal Date or Renewal Date field value is in the selected
                  duration.</li>
                <li>A value exists in the Date Renewed field.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">GWP Growth</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Percentage of growth in gross written premium amount based on duration.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">(Sum of GWP from Insurance Policy where effective date is in the selected
              duration - Sum of GWP from Insurance Policy where effective date is in the Compare
              To duration)/Sum of GWP from Insurance Policy, where effective date is in the
              Compare To duration * 100</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">GWP by New Business</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Total gross written premium amount from the new policies.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">Sum of GWP from Insurance Policy, where Effective Date is in the selected
              duration and Renewed Policy is False.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Policies by Cancellation Reason</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Number of canceled policies based on cancellation reason</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">Number of policies where Canceled date is within the selected duration and is
              grouped by Cancelation Reason Type.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Claims Total Paid </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Total claim amount paid to the customers</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">Total Loss Paid + Total Expense Paid</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Tasks </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Number of completed tasks by insurance policy or quote.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">Count of Tasks related to Insurance Policy or Quote, where task status is
              Completed.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Tasks by Week</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Number of completed tasks for the insurance policy or quote in a week</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">Count of Tasks related to Insurance Policy or Quote, where task status is
              Completed and is grouped week-wise based on CompletedDateTime.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e71 ">Total Paid</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e74 ">Total amount paid to the customers.</td>

            <td data-label="Calculation" class="slds-cell-wrap" style="vertical-align:top;" headers="d120400e77 ">Total Loss Paid + Total Expense Paid</td>

          </tr>
        </tbody>
      </table>