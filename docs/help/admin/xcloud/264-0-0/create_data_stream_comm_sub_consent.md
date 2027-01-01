---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a35d038f5acae12747afbd3012989ca8e2f15c61ffaa94424f738e6d6675a0bb
title: Create a Data Stream for the Communication Subscription Consent Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/create_data_stream_comm_sub_consent.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.create_data_stream_comm_sub_consent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5c5c5bad216fb71002d1f294616acbe2fc426de2e0cc3784d4947fdd1b1f058
description: Map the fields of the Communication Subscription Consent object that you want to ingest into Data 360.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Create a Data Stream for the Communication Subscription Consent Object

Map the fields of the Communication Subscription Consent object that you want to ingest into Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Requires the Salesforce Privacy Center license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12309e71">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12309e71 ">To use Preference Manager:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12309e71 ">Use Preference Manager</td>

          </tr>
        </tbody>
      </table>

To ingest into Data 360 information about the Communication Subscription Consent object from your Salesforce CRM system, you map the fields that you want to ingest to the Communication Subscription Consent data model object.

1. In Data 360, click **Data Streams**, and then click **CommSubscriptionConsent\_Home**.
2. On the Data Stream detail page for CommSubscriptionConsent\_Home, under Data Mapping, click **Start**.
    
    The Data 360 field mapping canvas opens.
3. Under Data Model Entities, click **Select Objects**, and then select **Communication Subscription Consent**.
4. Map the fields.
    
    Some data model object fields might already be mapped to the data lake object fields. Review the existing mappings and map any other fields required for your data stream. At minimum, you must map these fields.
    
    - Communication Subscription Primary Key to Communication Subscription Primary Key
    - Name to Name
    - Contact Point Value to Contact Point Value
    - Privacy Consent Status with the API name ssot\_\_ConsentStatus\_\_c to Consent Status (There is more than one data lake object field for Consent Status. If you aren’t streaming Privacy Consent Status from a source that requires a separate Consent Status Id to be mapped, you can map Privacy Consent Status to both Consent Status DMO fields, for simplicity).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/images/icon_note.png)
    
    Note To use Data Governance features, grant permissions to the listed objects according to [Assign Data Access](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_access.htm&type=5&language=en_US). If you have more than one data space, you must grant access to objects in each data space. Object names in non default data spaces follow the convention of <DataSpace Prefix>\_<Object Name>.
5. Save your work.

![CommSubscriptionConsent\_Home page showing the required field mappings with the Communication Subscription Consent Type object.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/data_protection_and_privacy/images/CommSubConsent_map.png)

#### See Also

- [Create a Salesforce CRM Data Stream](https://help.salesforce.com/s/articleView?id=data.c360_a_create_crm_data_stream.htm&type=5&language=en_US)
- [Data Mapping](https://help.salesforce.com/s/articleView?id=data.c360_a_data_mapping.htm&type=5&language=en_US)