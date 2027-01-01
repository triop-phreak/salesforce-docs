---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e87df8cb07038f101d3ce0a9368fe227bf772bb761dd2d31e59693d6b65f19d1
title: Create a Data Stream for the Engagement Channel Types Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/create_data_stream_eng_chan.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.create_data_stream_eng_chan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5c2cc62f30e8584eda27c495554a0e9f681883cb5fe6de68f5412533a1af4ca
description: Map the fields of the Engagement Channel Types object that you want to ingest into Data 360.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Create a Data Stream for the Engagement Channel Types Object

Map the fields of the Engagement Channel Types object that you want to ingest into Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Requires the Salesforce Privacy Center license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2948e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2948e71 ">To use Preference Manager:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2948e71 ">Use Preference Manager</td>

          </tr>
        </tbody>
      </table>

1. In Data 360, click **Data Streams**, and then click **EngagementChannelType\_Home**.
2. On the Data Stream detail page, under Data Mapping, click **Start**.
    
    The Data 360 field mapping canvas opens.
3. Under Data Model Entities, click **Select Objects**, and then select **Engagement Channel Type**.
4. Map the fields.
    
    Some data model object fields might already be mapped to the data lake object fields. Review the existing mappings and map any other fields required for your data stream. At minimum, you must map these fields.
    
    - Engagement Channel Type Primary Key to Engagement Channel Type Primary Key
    - Contact Point Type to Contact Point Type
    - Name to Name
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/images/icon_note.png)
    
    Note To use Data Governance features, grant permissions to the listed objects according to [Assign Data Access](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_access.htm&type=5&language=en_US). If you have more than one data space, you must grant access to objects in each data space. Object names in non default data spaces follow the convention of <DataSpace Prefix>\_<Object Name>.
5. Save your work.

![EngagementChannelType\_Home page showing the required field mappings with the Engagement Channel Type object.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/data_protection_and_privacy/images/EngagementChannelType_map.png)

#### See Also

- [Create a Salesforce CRM Data Stream](https://help.salesforce.com/s/articleView?id=data.c360_a_create_crm_data_stream.htm&type=5&language=en_US)
- [Data Mapping](https://help.salesforce.com/s/articleView?id=data.c360_a_data_mapping.htm&type=5&language=en_US)