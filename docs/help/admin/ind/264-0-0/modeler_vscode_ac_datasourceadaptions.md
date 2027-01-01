---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fdddb094413e856a7801c9658b4486714e501dd617222f2671e23d71a750c9df
title: DataSource Adaptions for Timezone Handling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_ac_datasourceadaptions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ac_datasourceadaptions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7e07f765ae45cdbed4c978c97e2a1a2a9d1c860f8895468faa668246c9aba7c
description: Because of timezone handling changes, the Consumer Goods Cloud Mobile App Framework considers the baseType of a property to initiate conversion of DataSource UTC value to an ANSI date.
products:
  - Consumer Goods
release: "264"
---
# DataSource Adaptions for Timezone Handling

Because of timezone handling changes, the Consumer Goods Cloud Mobile App Framework considers the baseType of a property to initiate conversion of DataSource UTC value to an ANSI date.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

The baseType attribute in the parameter section of the DataSource triggers the conversion from ANSI to unixepoch. The conversion happens only if the data from the data source is a unixepoch date.

The table provides information about the baseType attribute added as part of timezone handling changes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d76344e70">Attribute</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d76344e73">Attribute Values</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d76344e76">Attribute Sample</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d76344e70 ">baseType</td>

          <td data-label="Attribute Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d76344e73 ">
            <ul>
              <li>Date</li>

              <li>DateTime</li>

            </ul>
          </td>

          <td data-label="Attribute Sample" class="slds-cell-wrap" style="vertical-align:top;" headers="d76344e76 ">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/cg_modeler_attribute_sample.png" alt="attribute sample"></span>
          </td>

        </tr>
      </tbody>
    </table>