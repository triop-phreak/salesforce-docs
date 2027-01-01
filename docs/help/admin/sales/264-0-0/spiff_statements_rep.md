---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b3c19d3b2f5b69c33e19527cddfa270667830ab90461fda4aea6220c18c7c77
title: Rep View of a Statement in Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_statements_rep.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_statements_rep.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 815e9334668c8444c2ec85ddd2ed144d7eb1f32b1a71d5f64377119e6ed8c781
description: Statements are specific to plans, and every rep on the plan sees the same information layout in their statements. If a rep has multiple plan assignments, they select a plan before they can view the statement for that plan.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Rep View of a Statement in Salesforce Spiff

Statements are specific to plans, and every rep on the plan sees the same information layout in their statements. If a rep has multiple plan assignments, they select a plan before they can view the statement for that plan.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

An individual rep can access only their own statements, but admins can access statements for all reps.

![A user's commission statement page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_statement_design_user.png)

Each plan has multiple calculations and fields used to generate commissions. Admins can add or remove calculations from statements.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_note.png)

Note If a statement's data exceeds 30 MB, Spiff can't display all the statement data on the page. Instead, the statement shows only summary metrics along with a message that the full data isn't available. To see all the statement's data, export the statement by using the Export Statement icon in the statement toolbar.

![Metrics on a user's commission statement](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_statement_design_metrics.png)

![Obligations on a user's commission statement](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_statement_design_obligations.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:20%">
        <col style="width:80%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62313e111">Item</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62313e114">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d62313e111 ">Statement metrics (1)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62313e114 ">Show data from all payout rules on the selected plan, rep, and
            period. By default, statements show metrics for commission breakdown,
            commission trend, and total commissions this period. Admins can remove
            metrics, add custom or prebuilt metrics, and rearrange their
            order.</td>

        </tr>
        <tr class="">
          <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d62313e111 ">Rule metrics (2)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62313e114 ">Show data from a specific payout rule. Up to five metric cards appear
            in a payout rule. Admins can customize the order of the rules and data
            and can create cards with custom messages.</td>

        </tr>
        <tr class="">
          <td data-label="Item" class="slds-cell-wrap" style="vertical-align:top;" headers="d62313e111 ">Obligations (3)</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62313e114 ">
            <p>Show commission amounts for specific deals. Multiple deals can
              contribute to the total commission for a rule. Obligations are
              commissionable events that apply to a rule. Each deal has its own row.
              To view record details and the logic that generated the commission
              amount, click a row. </p>
            <p>The payout rule table loads up to 10,000 rows.
            </p>
            <p style="margin-bottom:0;">Viewing the commission logic for individual deal commissions
              is available only for rules that calculate commission
              line-by-line.</p>
          </td>

        </tr>
      </tbody>
    </table>

Admins and reps can comment on any record shown on a payout rule and tag other users. You can also turn on ticket management so that individual users can submit requests for support on statements and obligations.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_note.png)

Note To search a payout rule table, type a term in the search bar and press Enter. The search applies to all records loaded in the table, and the row count in the footer updates to reflect the filtered results.