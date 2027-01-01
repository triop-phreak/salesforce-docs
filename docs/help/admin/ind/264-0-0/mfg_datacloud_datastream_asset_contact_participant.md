---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6616ed833789044b35ed151966cd669be1051a5d74795cb3d47bb5468207732f
title: Manufacturing Cloud Mappings for Asset Contact Participant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_datacloud_datastream_asset_contact_participant.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_datastream_asset_contact_participant.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ac7378ab242dc74da150a1b21079ada6b22dd9c2fa25c98138d8cd53faaa408
description: Data mappings for the Asset Contact Participant data source object that’s used with the Salesforce CRM connector. Use these mappings to store information about the contacts related to an asset through its lifecycle, such as sales agents, service technicians, and warranty claim adjudicators. You can customize the mappings to meet your needs.
products:
  - Manufacturing
release: "264"
---
# Manufacturing Cloud Mappings for Asset Contact Participant

Data mappings for the Asset Contact Participant data source object that’s used with the Salesforce CRM connector. Use these mappings to store information about the contacts related to an asset through its lifecycle, such as sales agents, service technicians, and warranty claim adjudicators. You can customize the mappings to meet your needs.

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