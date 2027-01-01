---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 957a7e3d161a6722c84e018ff8555d3ef1580dbd092f7bdbda53f47f9d5a6979
title: Map Data From CRM Standard Object Sources to Data Model Objects (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_agent_sdr_analytics_setup_so_data_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_analytics_setup_so_data_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e42377d0b3d3e943fffd306becf4c0550708c846ef54dba56112719bc750e97
description: For each standard object you connected to Data 360 with a data stream, map the fields from the source object to fields on the Data 360 data model object.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Map Data From CRM Standard Object Sources to Data Model Objects (Beta)

For each standard object you connected to Data 360 with a data stream, map the fields from the source object to fields on the Data 360 data model object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions with Sales and the Agentforce Engagement and <span>Data 360</span> add-ons.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26707e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26707e72 ">To create data model objects in <span>Data 360</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26707e72 ">Data Cloud Admin</td>

          </tr>
        </tbody>
      </table>

1. On the Data Streams tab in the Data Cloud app, click the **Lead\_Home** data stream. The Lead\_Home detail page opens.
2. In the Data Mapping panel, to begin mapping the object fields, click Start next to the data space you are setting up. In most cases, this is the Default data space.
    
    The Lead\_Home Mapping page opens.
3. In the Select Objects panel, click the **Standard Data Model** tab.
4. Click **Standard Extended**.
5. In the Object Search field, enter Lead. Click the Plus (+) icon next to the Lead object. Click **Done**.
    
    The Lead\_Home data map opens.
6. Several mappings are already defined. You need to map additional fields that the dashboard requires. To add a mapping, first click the source object field in the left column, and then click the data model object field in the right column.
    
    Add or confirm each of these mappings for the Lead object:
    
    - Company → Company Name
    - Email → Contact Point Email
    - Converted Date → Converted Date
    - Converted Opportunity Id → Converted To Opportunity
    - Created Date → Created Date
    - Lead Id → Lead Id
    - Lead Source → Lead Source
7. Click **Save & Close**.
8. From the Data Streams tab, repeat the field mapping process for the User, Opportunity, and Opportunity Stage objects.
    
    Add or confirm these field mappings for each of the objects:
    
    - User
        - Full Name →
        - Username →
        - Id →
    - Opportunity
        - Id →
        - Opportunity Stage Id →
        - Total Amount →
    - Opportunity Stage
        - Id →
        - Api Name →
        - Master Label →
        - Sort Order →