---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12164784abae6c1b1536b09305e6a88cd1f39f69fadd3d33b8af0db20f1adc57
title: Manufacturing Cloud Mappings for Asset Account Participant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_datacloud_datastream_asset_participant.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_datastream_asset_participant.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cfd26f30d1d5c4888e493abdebabe817f678529c044d1e98165f0d9398fc1c8d
description: These data mappings are for the Asset Account Participant data source object that’s used with the Salesforce CRM connector. Use these mappings to store information about accounts related to an asset through its lifecycle, such as distributors, suppliers, and customers. You can customize the mappings to meet your needs.
products:
  - Manufacturing
release: "264"
---
# Manufacturing Cloud Mappings for Asset Account Participant

These data mappings are for the Asset Account Participant data source object that’s used with the Salesforce CRM connector. Use these mappings to store information about accounts related to an asset through its lifecycle, such as distributors, suppliers, and customers. You can customize the mappings to meet your needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

Here are the predefined field mappings for the data stream.

  
| Data Model Object Field | Data Model Object Field Type | Corresponding Source Object Field |
| --- | --- | --- |
| Asset | Text | Asset ID |
| Asset Participant Id | Text | Asset Account Participant |
| From Date | DateTime | Effective Start Date |
| Participant Id | Text | Account ID |
| To Date | DateTime | Effective End Date |