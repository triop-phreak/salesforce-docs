---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16f717271a57ac086efd81ec07b6af66ecb8ee383a0682626d1e3d2c8764227d
title: Set Up Data 360 for Offer Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/offers_setup_data_kit.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.offers_setup_data_kit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ebc92814799f56b6332e4a2b8fbdee7436078d885b54b7e82fddcecb864ab9f
description: Install the Global Promotions Management data stream bundle to send data from Offer Management objects to Data 360.
products:
  - Marketing
release: "264"
---
# Set Up Data 360 for Offer Management

Install the Global Promotions Management data stream bundle to send data from Offer Management objects to Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Real-Time Offer Management and Data 360</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22034e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22034e67 ">To set up Data 360:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22034e67 ">Data Cloud Architect permission set</td>

          </tr>
        </tbody>
      </table>

Data 360 contains a list of unmapped DMOs for Offer Management objects. After you install the data stream bundle, DLOs with field mappings are added to Data 360 and associated with their corresponding DMOs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/images/icon_note.png)

Note To use Data Governance features, grant permissions to the listed objects per your chosen policy according to [Assign Data Access](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_access.htm&language=en_US). If you have more than one data space, you must grant access to objects in each data space. Object names in non default data spaces follow the convention of <DataSpace Prefix>\_<Object Name>.

1. Enable Data 360 and select a data space. Use Salesforce Go to do this automatically. If it's not automatically provisioned, manually enable Data 360 in the Salesforce org.
    
    See [Turn On Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&language=en_US).
2. Install the Global Promotions Management data stream bundle. You can do this from Salesforce Go's Setup flow (**Install Global Promotions Management Data Kit**) or manually.
    
    See [Create a Salesforce CRM Data Stream](https://help.salesforce.com/s/articleView?id=data.c360_a_create_crm_data_stream.htm&type=5&language=en_US).
3. Provide the Data Cloud Salesforce Connector permission set Read and View All Records access to the Offer Management objects.
    
    See [Enable Object and Field Permissions to Access Salesforce CRM in Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_enable_user_permissions_external_salesforce_org.htm&language=en_US).