---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f55ad4df9c01e1509e515ea288c35fdcffe7d3a11f073166b271752f2f50e271
title: Promotion P&L View Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_concept_configure_promotion_summary_sheet.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_concept_configure_promotion_summary_sheet.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11b18d19cdc12bea028443b545935ac6061e42057362f57e8a211441e5b4c441
description: Configure which KPIs and product levels appear in the Promotion P&L view by setting up a KPI set, KPI definitions, sales org calendar settings, and each key account manager's assigned KPI subsets.
products:
  - Consumer Goods
release: "264"
---
# Promotion P&L View Configuration

Configure which KPIs and product levels appear in the Promotion P&L view by setting up a KPI set, KPI definitions, sales org calendar settings, and each key account manager's assigned KPI subsets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
              Cloud is enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

The Promotion P&L view shows the weekly values of a promotion's key performance indicators (KPIs) for each week of the promotion period and the total value for the entire promotion period. To configure the KPIs that you want to show, associate a KPI set with the promotion template.

## Filtering Promotion P&L View

Use these filters to filter KPIs and product groups that appear in the Promotion P&L view.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th class="slds-cell-wrap" scope="col" id="d63122e67">Filter Name </th>
            <th class="slds-cell-wrap" scope="col" id="d63122e69">Description</th>
          </tr></thead>
          <tbody><tr class="">
            <td class="slds-cell-wrap" data-label="Filter Name" headers="d63122e67">Product Level</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d63122e69">Selects the product hierarchy level that appears in the Promotion P&amp;L view. You
              can select only the product levels assigned to the relevant promotion template and the
              product value.<div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> The Promotion P&amp;L view is sorted based on the selected product levels
                    per their hierarchy. For example, if the selected levels are Category and Product, the grid
                    is first sorted at the category level and then at the product level. If the selected level
                    is Product, the grid is sorted at the product level.</div>
                </div>
              </div>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Filter Name" headers="d63122e67">KPI Set </td>
            <td class="slds-cell-wrap" data-label="Description" headers="d63122e69">Shows information based on KPI subset.<p>You can select only one KPI subset from the
                filter at a time. After filtered, the Promotion P&amp;L view shows the KPIs that are part of
                the KPI set related to the promotion template and belong to the subset selected in this
                filter.</p>
            </td>
          </tr>
        </tbody></table>

## Define Your KPI Definitions

Define the KPIs that must be shown in the Promotion P&L view. These settings are relevant:

- Description
- Enabled
- Sort
- Total Calculation Cumulative
- Value Type
- Total Calculation Rule
- Aggregation Rule
- Distribution Type
- Merge Rule

## Create a KPI Set

Create a KPI set with usage set to Promotion, and add the KPI definitions to the KPI set. When you add KPI definitions to a KPI set, specify a subset. For example, Planning, Monitoring, or Finance.

After the KPI set configuration is updated, the configuration of individual KPI definitions included in the KPI set are added to the KPI set.

## Update User Settings

You must assign one or more KPI subsets to the key account manager using the KPI Subsets field in User Settings.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note

Only the KPI subsets assigned to the key account manager can be selected while filtering the Promotion P&L view.

## Update Sales Org Settings

These settings are relevant for promotion calculation:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap">First Day of the Week</td><td class="slds-cell-wrap">Defines the first day of the week.</td></tr><tr class=""><td class="slds-cell-wrap">First Week of the Year:</td><td class="slds-cell-wrap">Defines the first week of the year.</td></tr><tr class=""><td class="slds-cell-wrap">Week Day Share Profile:</td><td class="slds-cell-wrap">Defines the weekday share profile that is selected for the sales org.</td></tr><tr class=""><td class="slds-cell-wrap">Account Product List Type:</td><td class="slds-cell-wrap">Determines whether a global or time-dependent account product list is used for account planning.</td></tr><tr class=""><td class="slds-cell-wrap">Used Reference Date:</td><td class="slds-cell-wrap">Defines the date used as a reference to resolve the product hierarchy in the account plan view.</td></tr><tr class=""><td class="slds-cell-wrap">Sales Organization Cluster:</td><td class="slds-cell-wrap">Specifies the cluster to which the sales org belongs. Sales orgs are associated with a cluster to facilitate creation of cluster-specific dynamic queues for the promotion calculation process.</td></tr></tbody></table>