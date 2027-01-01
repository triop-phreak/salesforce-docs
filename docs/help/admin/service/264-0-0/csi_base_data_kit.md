---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc0ddd96fb7ea69cbd2431c425332bac830d350f35afce7520c5db47b8ecb482
title: Install the Base Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/csi_base_data_kit.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.csi_base_data_kit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2970c3e28b8b34790874ed95f7af80d0468b578f9253dd7ccbe366ee773b0b7
description: Set up your data kit components to access Customer Signals Intelligence features. The base data kit automatically installs the essential data mappings and object relationships.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Install the Base Data Kit

Set up your data kit components to access Customer Signals Intelligence features. The base data kit automatically installs the essential data mappings and object relationships.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with <span>Data 360</span> enabled and the Customer Signals Intelligence add-on</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d614e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d614e74 ">To install the base data kit:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d614e74 ">Data Cloud Admin permission set</td>

          </tr>
        </tbody>
      </table>

Make sure you’ve [provided required permissions](https://help.salesforce.com/s/articleView?id=service.csi_update_vad_perms.htm&release=264.0.0&type=5 "To ingest objects and fields into Data 360, update the Data Cloud Connector permission set in your org .") for objects in the Salesforce Data Connector permission set.

1. From Setup, use Quick Find to go to Customer Signals Intelligence.
2. Under Set Up the Basics, in Install the Data Kit, click **Install**.