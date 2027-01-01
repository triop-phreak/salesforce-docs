---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 830cd2ef2bdffc479e2892f1983608a22c50b023571e2ebb4ccf80865547324b
title: WideCard LWC Card Template (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_widecard_lwc_card_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_widecard_lwc_card_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: acfd9a69a7eb91bc150409fc1db8d781c88d1f981eb448ef073a6959451050da
description: For the managed package runtime, this page contains the WideCard LWC Card Template ReadMe for each Vlocity release.
products:
  - Omnistudio
release: "264"
---
# WideCard LWC Card Template (Managed Package)

For the managed package runtime, this page contains the WideCard LWC Card Template ReadMe for each Vlocity release.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

## Vlocity Insurance and Health Winter '20 and Vlocity CME Spring '20

The _WideCard LWC Card Template_ displays a card state template with a wide layout. The layout includes an image, has flyout functionality, has field tracking capability, and displays the status of the card state. The data fields display in an inline grid.

## Available WideCard Features

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d174933e62">
              <p style="margin-bottom:0;">Feature</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d174933e68">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d174933e62 ">
              <p style="margin-bottom:0;">fields</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d174933e68 ">
              <p style="margin-bottom:0;">By default, the title of the card is the first field configured. The remaining fields display as block elements.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d174933e62 ">
              <p style="margin-bottom:0;">actions</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d174933e68 ">
              <p style="margin-bottom:0;">By default, actions display below the fields.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d174933e62 ">
              <p style="margin-bottom:0;">session</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d174933e68 ">
              <p style="margin-bottom:0;">See Available <em>session</em> Variables on this page.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d174933e62 ">
              <p style="margin-bottom:0;">flyout</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d174933e68 ">
              <p style="margin-bottom:0;">By default, this template has a flyout. When a user clicks the expand icon, the configured flyout displays in a modal. To use a card without a flyout, use the <em>WideCardSlim LWC Card Template</em>instead.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Available session Variables

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d174933e163">
              <p style="margin-bottom:0;">Variable</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d174933e169">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d174933e163 ">
              <p style="margin-bottom:0;">img</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d174933e169 ">
              <p style="margin-bottom:0;">Sets the image url. For example, <code>/image-name.jpg</code>. URL can be relative or absolute.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d174933e163 ">
              <p style="margin-bottom:0;">status</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d174933e169 ">
              <p style="margin-bottom:0;">Defines the status of the card. Is hidden if null or empty.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Vlocity Insurance and Health Summer '19 and Vlocity CME Fall '19

The _WideCard LWC Card Template_ displays a card state template with a wide layout. The layout includes an image, has flyout functionality and displays the status of the card state. The data fields display in an inline grid.

## Available WideCard Features

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d174933e243">
              <p style="margin-bottom:0;">Feature</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d174933e249">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d174933e243 ">
              <p style="margin-bottom:0;">fields</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d174933e249 ">
              <p style="margin-bottom:0;">By default, the title of the card is the first field configured. The remaining fields display as blocks.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d174933e243 ">
              <p style="margin-bottom:0;">actions</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d174933e249 ">
              <p style="margin-bottom:0;">By default, actions display below the fields.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d174933e243 ">
              <p style="margin-bottom:0;">session</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d174933e249 ">
              <p style="margin-bottom:0;">See Available <em>session</em> Variables on this page.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d174933e243 ">
              <p style="margin-bottom:0;">flyout</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d174933e249 ">
              <p style="margin-bottom:0;">By default, this template has a flyout. When a user clicks the expand icon, the configured flyout displays in a modal. To use a card without a flyout, use the <em>WideCardSlim LWC Card Template</em> instead.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Available session Variables

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d174933e345">
              <p style="margin-bottom:0;">Variable</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d174933e351">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Variable" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d174933e345 ">
              <p style="margin-bottom:0;">img</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d174933e351 ">
              <p style="margin-bottom:0;">Sets the image url. For example, <code>&lt;image url&gt;</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Variable" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d174933e345 ">
              <p style="margin-bottom:0;">status</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d174933e351 ">
              <p style="margin-bottom:0;">Defines the status of the card. Is hidden if null or empty</p>
            </td>

          </tr>
        </tbody>
      </table>