---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb24ce1f9424c287aaa92f13dee66804582a7de29f49b4bf1685ef51e8d299ad
title: Data Dependencies Based on Source System
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_data_migration_scenarios.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_data_migration_scenarios.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 022c44f844ef85812e46a786c467ecaf78af2d1288cb47f66e3aa6d7913d2982
description: Data migration requirements for Revenue Cloud vary based on your source system and migration path. Before you migrate data, identify and document your migration path because each path carries unique data dependencies and field requirements.
products:
  - Revenue Cloud
release: "264"
---
# Data Dependencies Based on Source System

Data migration requirements for Revenue Cloud vary based on your source system and migration path. Before you migrate data, identify and document your migration path because each path carries unique data dependencies and field requirements.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Overlooking these distinctions is a primary cause of asset errors after migration. To maintain downstream functional integrity, make sure that your migration strategy is agreed upon and fully documented before execution.

Understand the specific data dependencies involved if you’re migrating from Salesforce CPQ or Salesforce Billing, or both.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d104324e50">Migration Source</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d104324e53">Migration Target</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d104324e56">Data Dependencies</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Migration Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d104324e50 ">Salesforce CPQ</td>

          <td data-label="Migration Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d104324e53 "><span>Revenue Cloud</span> excluding Billing features</td>

          <td data-label="Data Dependencies" class="slds-cell-wrap" style="vertical-align:top;" headers="d104324e56 ">
            <p>Focus on migrating historical asset data to support the amendment, renewal, and cancellation
              logic in <span>Revenue Cloud</span>. See <a href="https://help.salesforce.com/s/articleView?id=ind.rev_asset_migration.htm&amp;release=264.0.0&amp;type=5" title="Migrate existing asset data to Revenue Cloud by either generating assets from historical initial-sale orders, or by directly creating asset data. We recommend that you start by migrating orders so that a complete history of all the prior purchases is available in Revenue Cloud. Having this history enables accurate amendments, renewals, cancellations, and billing after the previous order system is decommissioned.">Migrate Asset Data to Revenue Cloud</a>.</p>
            <p style="margin-bottom:0;">Typically, invoicing is handled through a manual finance process or a CPQ-to-ERP export. Moving
              to <span>Revenue Cloud</span> creates an opportunity to automate that process, going
              from a signed order to a posted invoice without manual intervention or external
              system dependencies.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Migration Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d104324e50 ">Salesforce CPQ and Salesforce Billing</td>

          <td data-label="Migration Target" class="slds-cell-wrap" style="vertical-align:top;" headers="d104324e53 "><span>Revenue Cloud</span> including Billing features</td>

          <td data-label="Data Dependencies" class="slds-cell-wrap" style="vertical-align:top;" headers="d104324e56 ">
            <p>Apart from migrating historical asset data, this migration also requires a
              comprehensive migration of billing transaction history or an additional mapping for
              billing schedules to ensure accurate invoice generation in <span>Revenue Cloud</span>.</p>
            <p style="margin-bottom:0;"> See <a href="https://help.salesforce.com/s/articleView?id=ind.rev_asset_migration.htm&amp;release=264.0.0&amp;type=5" title="Migrate existing asset data to Revenue Cloud by either generating assets from historical initial-sale orders, or by directly creating asset data. We recommend that you start by migrating orders so that a complete history of all the prior purchases is available in Revenue Cloud. Having this history enables accurate amendments, renewals, cancellations, and billing after the previous order system is decommissioned.">Migrate Asset Data to Revenue Cloud</a> and <a href="https://help.salesforce.com/s/articleView?id=ind.rev_billing_migration_flow.htm&amp;release=264.0.0&amp;type=5" title="If you were using your legacy system for billing and want to preserve the full billing history in Revenue Cloud, generate billing schedules and billing schedule groups for the previously billed periods in Revenue Cloud.">Migrate Billing Data to Revenue Cloud</a>.</p>
          </td>

        </tr>
      </tbody>
    </table>