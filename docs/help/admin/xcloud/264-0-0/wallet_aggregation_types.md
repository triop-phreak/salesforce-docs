---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 49de22344f04aef5cfaec47112009d37900d3f9632a6feefa43855d412aa87cd
title: Data Aggregation Types and Calculations in Digital Wallet
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_aggregation_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_aggregation_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 246420c8a42d57af55651ec00febf1643e898701c40fa63963cf41b461c5be48
description: Dig into the way Digital Wallet amasses and calculates your consumption data within each Digital Wallet card.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Data Aggregation Types and Calculations in Digital Wallet

Dig into the way Digital Wallet amasses and calculates your consumption data within each Digital Wallet card.

Depending on the Digital Wallet entitlements you have, your company can have a bucket of usage credits (for example, 500 SMS messages a month) or a set capacity of usage that you have to stay within (for example, 1 GB of file storage). Based on the way your contract is configured, the system uses a certain formula to amass and deduct the credits or capacity used for each Digital Wallet entitlement your org has. Let’s look at how this works.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/images/icon_note.png)

Note What counts as a raw usage event, a unit of usage, and a multiplier is different for every usage type. To find that information, check your [product's rate card](https://help.salesforce.com/s/articleView?id=xcloud.wallet_enabled_products_rate_cards.htm&release=264.0.0&type=5 "Consumption-based products that have been enabled in Digital Wallet have an associated consumption card on the Consumption Cards tab in Digital Wallet. You can also find links to each product’s rate card and information on what counts as usage (usage types)."). If units and multipliers aren’t shown in a rate card, it frequently means the value is 1.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1834e56">Aggregation Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1834e59">Formula</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1834e62">Explanation</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Aggregation Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d1834e56 ">SUM </td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d1834e59 ">
              <p>Raw Usage / Unit for Usage Type = Units Consumed</p>
              <p>Units Consumed x Multiplier
                = Credits Consumed for Usage Type</p>
              <p style="margin-bottom:0;">All the credits consumed for each usage type on a
                card are then added to get the total credits consumed on the card</p>
            </td>

            <td data-label="Explanation" class="slds-cell-wrap" style="vertical-align:top;" headers="d1834e62 ">
              <ul>
                <li>SUM usage calculations are processed and displayed multiple times a day.</li>

                <li>Because Digital Wallet syncs data from multiple sources, there can be delays in some
                  situations.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Aggregation Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d1834e56 ">MAX</td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d1834e59 ">
              <p>Usage is recorded multiple times a day</p>
              <p style="margin-bottom:0;">MAX usage value from the previous day shown in Digital Wallet</p>
            </td>

            <td data-label="Explanation" class="slds-cell-wrap" style="vertical-align:top;" headers="d1834e62 ">
              <ul>
                <li>MAX usage calculations processed daily</li>

                <li>Digital Wallet takes a snapshot of usage at multiple intervals throughout the day.</li>

                <li>The highest value for the previous day is displayed in Digital Wallet.</li>

                <li>Because data is being synced from multiple data points, it can take longer than
                  expected to process in certain situations.</li>

                <li>Your org is billed for the MAX value reached each month.</li>

                <li>Only if your MAX value for the month exceeds your set capacity is your org billed for
                  an overage.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>