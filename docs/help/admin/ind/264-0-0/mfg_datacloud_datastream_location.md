---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d82918f8df7886561609f7c29b92adcba77adfe352acb76b39775cf5d60ed72
title: Manufacturing Cloud Mappings for Location
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_datacloud_datastream_location.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_datastream_location.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c07b8a5b960bbb38275b4e02f19b7c7cd9296d64091c863cc2c27c2031a5d53b
description: These data mappings are for the Location data source object that’s used with the Salesforce CRM connector. Use these mappings to store information about all customer, distributor, and supplier locations. You can customize the mappings to meet your needs.
products:
  - Manufacturing
release: "264"
---
# Manufacturing Cloud Mappings for Location

These data mappings are for the Location data source object that’s used with the Salesforce CRM connector. Use these mappings to store information about all customer, distributor, and supplier locations. You can customize the mappings to meet your needs.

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

Here are the default mappings for the data stream.

  
| Data Model Object Field | Data Model Object Field Type | Corresponding Source Object Field |
| --- | --- | --- |
| Close Date | DateTime | Close Date |
| Construction End Date | DateTime | Construction End Date |
| Construction Start Date | DateTime | Construction Start Date |
| Created Date | DateTime | Created Date |
| Description | Text | Description |
| External Source Id | Text | External Reference |
| Last Modified Date | DateTime | Last Modified Date |
| Latitude | Number | Latitude |
| Location Hierarchy Level | Number | Location Level |
| Location Id | Text | Location ID |
| Location Type | Text | Location Type |
| Longitude | Number | Longitude |
| Open Date | DateTime | Open Date |
| Owner | Text | Owner ID |
| Parent Location Id | Text | Parent Location ID |
| Possession Date | DateTime | Possession Date |
| Remodel End Date | DateTime | Remodel End Date |
| Remodel Start Date | DateTime | Remodel Start Date |
| Root Location | Text | Root Location ID |
| Time Zone | Text | Time Zone |