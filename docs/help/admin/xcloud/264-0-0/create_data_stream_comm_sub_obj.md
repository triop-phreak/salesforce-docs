---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6db117b281838ef0f5e7e7f59a493995184012fc11de80e1d1f474865ceeadc9
title: Create a Data Stream for the Communication Subscriptions Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/create_data_stream_comm_sub_obj.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.create_data_stream_comm_sub_obj.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a6d90892ee247f5603f70a0f9adfd77ef5c423de198b7f1188c9ce78e15ace1
description: Map the fields of the Communication Subscriptions object that you want to ingest into Data 360.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Create a Data Stream for the Communication Subscriptions Object

Map the fields of the Communication Subscriptions object that you want to ingest into Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Requires the Salesforce Privacy Center license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3828e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3828e71 ">To use Preference Manager:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3828e71 ">Use Preference Manager</td>

          </tr>
        </tbody>
      </table>

1. In Data 360, click **Data Streams,** and then click **CommSubscription\_Home**.
2. On the Data Stream detail page, under Data Mapping, click **Start**.
    
    The Data 360 field mapping canvas opens.
3. Under Data Model Entities, click **Select Objects**, and then select **Communication Subscription**.
4. Map the fields.
    
    Some data model object fields might already be mapped to the data lake object fields. Review the existing mappings and map any other fields required for your data stream. At minimum, you must map these fields.
    
    - Communication Subscription Primary Key to Communication Subscription Primary Key
    - Name to Name
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/images/icon_note.png)
    
    Note To use Data Governance features, grant permissions to the listed objects according to [Assign Data Access](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_access.htm&type=5&language=en_US). If you have more than one data space, you must grant access to objects in each data space. Object names in non default data spaces follow the convention of <DataSpace Prefix>\_<Object Name>.
5. Save your work.

![CommSubscription\_Home page showing the required field mappings with the Communication Subscription data model object.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/data_protection_and_privacy/images/CommSubscription_map.png)

#### See Also

- [Create a Salesforce CRM Data Stream](https://help.salesforce.com/s/articleView?id=data.c360_a_create_crm_data_stream.htm&type=5&language=en_US)
- [Data Mapping](https://help.salesforce.com/s/articleView?id=data.c360_a_data_mapping.htm&type=5&language=en_US)