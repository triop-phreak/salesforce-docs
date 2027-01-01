---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9115f92b3805f05701082ea08b0ec0ac3a87aa6534597d17dbc8c7d70f51fa58
title: Configure an Omniscript's Currency Code
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_configure_an_omniscript_s_currency_code_9255.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_configure_an_omniscript_s_currency_code_9255.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0c9d311aea1b604891c3cb2fe9d8a3f6704c033fdb595e4ca44fd7704d3da2b
description: Override an org's default currency in an Omniscript by setting the Omniscript's Currency Code.
products:
  - Omnistudio
release: "264"
---
# Configure an Omniscript's Currency Code

Override an org's default currency in an Omniscript by setting the Omniscript's Currency Code.

By default, Omniscript uses an org's default currency in single currency orgs and a user's currency in multi-currency orgs. Use one of the options in this table to override the default Currency Code.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91982e40">
              <p style="margin-bottom:0;">Org Currency</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91982e46">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91982e52">
              <p style="margin-bottom:0;">Example</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Org Currency" class="slds-cell-wrap" style="vertical-align:top;" headers="d91982e40 ">
              <p style="margin-bottom:0;">Single Currency</p>
            </td>

            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d91982e46 ">
              <p style="margin-bottom:0;">From Omniscript Setup, click <strong class="uicontrol">Currency Code</strong> and
                select a Currency from the dropdown list.</p>
            </td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d91982e52 ">
              <p style="margin-bottom:0;"><strong class="uicontrol">Currency Code</strong> = JPY</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Org Currency" class="slds-cell-wrap" style="vertical-align:top;" headers="d91982e40 ">
              <p style="margin-bottom:0;">Multi-Currency</p>
            </td>

            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d91982e46 ">
              <p style="margin-bottom:0;">Dynamically pass in the Currency Code from a URL using the
                OmniScriptCurrencyCode parameter.</p>
            </td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d91982e52 ">
              <p style="margin-bottom:0;">&amp;<code>c__OmniScriptCurrencyCode=JPY</code>
              </p>
            </td>

          </tr>
        </tbody>
      </table>