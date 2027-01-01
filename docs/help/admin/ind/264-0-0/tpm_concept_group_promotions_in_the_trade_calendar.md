---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b08cf0cba3d2a49a845ddc8435d9bfc8b9bc5f9b07f530281b36742bc8755429
title: Group Promotions and Events in the Trade Calendar View
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_group_promotions_in_the_trade_calendar.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_group_promotions_in_the_trade_calendar.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1696bb2a92bbabae284c49e0b032f4db43327574a0577c41a6847ba559461d47
description: The system sorts and shows promotions and events in one row based on the value selected in the Group By filter of the Trade Calendar view.
products:
  - Consumer Goods
release: "264"
---
# Group Promotions and Events in the Trade Calendar View

The system sorts and shows promotions and events in one row based on the value selected in the Group By filter of the Trade Calendar view.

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

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <thead class="slds-text-title_caps ">
          <tr><th class="slds-cell-wrap" scope="col" id="d122367e58">Filter</th>
          <th class="slds-cell-wrap" scope="col" id="d122367e61">Description</th>
        </tr></thead>
        <tbody><tr class="">
          <td class="slds-cell-wrap" data-label="Filter" headers="d122367e58">By Slogan</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d122367e61">
            <p>The system groups and shows promotions in a single row if the Slogan, Anchor
              (Customer or Customer Set), and Promotion Template attributes of the promotion are
              identical.</p>
            <p>The promotions are sorted by the Sort value of the promotion templates. The
              promotions for each promotion template are then sorted alphabetically by the
              slogan.</p>
          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Filter" headers="d122367e58">By Group Text</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d122367e61">
            <p>The system groups and shows promotions in a single row if the Group Text and
              Promotion Template attributes of the promotion are identical.</p>
            <p>The promotions are sorted by the Sort value of the promotion templates. The
              promotions for each promotion template are then sorted alphabetically by the
              slogan.</p>
          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Filter" headers="d122367e58">By Customer</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d122367e61">
            <p>The system groups promotions by customer and then by the selected product levels. The
              sidebar shows a tree structure. The customers are shown in the first level. Expand the
              customer level to see the sublevels (product levels). </p>
            <p>Promotions can appear in a row even if they’re created using different promotion
              templates if they’re anchored to the same customer and are relevant for a particular
              product level. </p>
            <p>The system sorts customer names first by trade org hierarchy and then alphabetically.
              Under each customer, the system sorts product levels in the order defined while
              grouping promotions by customer. The system alphabetically sorts products in each
              product level by Product Description 1.</p>
          </td>
        </tr>
        <tr class="">
          <td class="slds-cell-wrap" data-label="Filter" headers="d122367e58">By Product</td>
          <td class="slds-cell-wrap" data-label="Description" headers="d122367e61">
            <p>The system groups promotions by product levels and then by the selected customers.
              The sidebar shows a tree structure. The products are shown in the first level. Expand
              the customer level to see the sublevels (customers).</p>
            <p>Promotions can appear in a row even if they’re created using different promotion
              templates if they’re anchored to the same customer and are relevant for a particular
              product level. </p>
            <p>The system sorts customers first by trade org hierarchy and then alphabetically. The
              system alphabetically sorts products under each product level by Product Description
              1.</p>
          </td>
        </tr>
      </tbody></table>

If promotions are grouped by slogan or group text, and two grouped promotion's periods overlap, the promotion with the later start date appears in the next row within the group unless the same slot is free in a higher row within the same group. If promotions are grouped by customer or product, the Gantt bar for the overlapping period appears gray. For the lowest product level, the promotion with the later start date appears in the next row within the same group.

Trade Calendar doesn't refresh when the view is grouped by group text or slogan and you save your changes after clicking Copy or Derive from the launchpad.

When you select an existing slogan or group text, the promotion appears in the existing group. When you select a new slogan or group text, the new group appears at the top of the calendar.

## Group Events in the Trade Calendar View

Events appear at the top of the trade calendar. If you group promotions by slogan, the system groups events by slogan and then sorts them alphabetically by the slogan. Otherwise, the system groups events by group text and sorts them alphabetically by the group text. The events with group text appear before the events without group text.