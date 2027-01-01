---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e341f35f32e83036044645dd9b213fd8ad886b28721d279b31f8483c0ad2e2e
title: "Flow Screen Component: Configure Rates"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_flowscreencmp_configure_rates.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_flowscreencmp_configure_rates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7fcbf0dee7608d0b438324c73dacc9cf30ddce485fe85679b6a4b6f76708b331
description: Users can configure the rate card for selected work types and service territories by using the Configure Rates component.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Flow Screen Component: Configure Rates

Users can configure the rate card for selected work types and service territories by using the Configure Rates component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;"><strong>Attribute</strong></td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;"><strong>Description</strong></td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;"><strong>Additional Information</strong></td>

          </tr>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Use underscores and alphanumeric characters without spaces. Begin the name
              with a letter, don’t end the name with an underscore, and don’t use two consecutive
              underscores.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p dir="ltr">Type: Input</p>
              <p dir="ltr">Data type: String</p>
              <p dir="ltr">Required: Yes</p>
              <p style="margin-bottom:0;" dir="ltr">Used in: Set Payment Rates</p>
            </td>

          </tr>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Base Price</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">The base cost of the service appointment. </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p dir="ltr">Type: Input</p>
              <p dir="ltr">Data type: String</p>
              <p dir="ltr">Required: Yes</p>
              <p style="margin-bottom:0;" dir="ltr">Used in: Set Payment Rates</p>
            </td>

          </tr>
          <tr class="">
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">Currency</td>

            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;">The currency of the base price.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p dir="ltr">Type: Input</p>
              <p dir="ltr">Data type: String</p>
              <p dir="ltr">Required: Yes</p>
              <p style="margin-bottom:0;" dir="ltr">Used in: Set Payment Rates</p>
            </td>

          </tr>
        </tbody>
      </table>