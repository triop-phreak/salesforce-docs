---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1b0cdeb16ffef269cca0f583c0be1260c7f53ee271c2a866a1ab2050b957578
title: Retail Execution Visit Assistant Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_agentforce_visit_assistant_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_agentforce_visit_assistant_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 987834e57e4569792e92257cd37fb46a7f17778e40f46974673a9bdac64a5aec
description: Use the Retail Execution Visit Assistant agent template to set up your agent with preconfigured topics and actions. This template uses historical data—including orders, visits, customer tasks, and audits—to summarize visit and account performance, analyze compliance trends, and highlight product upsell opportunities.
products:
  - Consumer Goods
release: "264"
---
# Retail Execution Visit Assistant Template

Use the Retail Execution Visit Assistant agent template to set up your agent with preconfigured topics and actions. This template uses historical data—including orders, visits, customer tasks, and audits—to summarize visit and account performance, analyze compliance trends, and highlight product upsell opportunities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong>, and
                <strong>Unlimited</strong> editions with Consumer Goods
                Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on
                licenses.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

The Retail Execution Visit Assistant template includes these agent topics and their corresponding actions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d94884e73">Topics</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d94884e76">Purpose</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d94884e79">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Topics" class="slds-cell-wrap" style="vertical-align:top;" headers="d94884e73 ">Account Performance</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d94884e76 ">Summarizes account performance data.</td>

            <td data-label="Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d94884e79 ">
              <ul>
                <li>EmployeeCopilot__IdentifyRecordByName</li>

                <li>GetReAccountPerformanceData</li>

                <li>GetReOrdersByAccount</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Topics" class="slds-cell-wrap" style="vertical-align:top;" headers="d94884e73 ">Account Compliance</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d94884e76 ">Analyzes compliance trends based on customer tasks and visits.</td>

            <td data-label="Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d94884e79 ">
              <ul>
                <li>EmployeeCopilot__IdentifyRecordByName</li>

                <li>GetReVisitsByAccount</li>

                <li>GetReCustomerTasksByAccount</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Topics" class="slds-cell-wrap" style="vertical-align:top;" headers="d94884e73 ">Last Visit Summary</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d94884e76 ">Provides a summary of the most recent visit or visits within a date
              range.</td>

            <td data-label="Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d94884e79 ">
              <ul>
                <li>EmployeeCopilot__IdentifyRecordByName</li>

                <li>GetReVisitsByAccount</li>

                <li>GetReOrdersByVisit</li>

                <li>GetReCustomerTasksByAccount</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Topics" class="slds-cell-wrap" style="vertical-align:top;" headers="d94884e73 ">Product Upsell</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d94884e76 ">Highlights potential upsell opportunities.</td>

            <td data-label="Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d94884e79 ">
              <ul>
                <li>EmployeeCopilot__IdentifyRecordByName</li>

                <li>GetReVisitsByAccount</li>

                <li>GetReOrdersByAccount</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>