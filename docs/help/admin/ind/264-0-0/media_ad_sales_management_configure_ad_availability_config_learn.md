---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55ab58aed0bda1ac06a2dadab53baf946698193be70acfbf67290a48f20f2754
title: How Ad Availability View Configuration Records Work
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_configure_ad_availability_config_learn.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_availability_config_learn.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 532714a750250d4dfcc4086a525d48b512d5e8a178131bbb96b69c79688d5a5d
description: Each Ad Availability View Configuration record consists of a few critical field values that dictate how each record drives the configuration of pages, tabs, modals, and buttons that media planners and sales reps interact with while working on media proposals and media plans.
products:
  - Media
release: "264"
---
# How Ad Availability View Configuration Records Work

Each Ad Availability View Configuration record consists of a few critical field values that dictate how each record drives the configuration of pages, tabs, modals, and buttons that media planners and sales reps interact with while working on media proposals and media plans.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Growth or Media Cloud - Advanced</td></tr></tbody></table>

## Key Ad Availability View Configuration Fields

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9807e64">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9807e67">What It Does</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d9807e64 ">Configuration Key</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d9807e67 ">A restricted set of values that decide which page, component, tab, model, or
              button a record is meant for.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d9807e64 ">Configuration Value</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d9807e67 ">
              <p>A JSON that decides either of these depending on the purpose of the record:</p>
              <ul>
                <li>The list of fields or quick actions to display on a page or modal.</li>

                <li>A configuration option is available for users.</li>

                <li>The resource to execute to get the data that must be displayed on a page,
                  component, tab, or model.</li>

                <li>The defaults for a page, component, tab, model, or button.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>