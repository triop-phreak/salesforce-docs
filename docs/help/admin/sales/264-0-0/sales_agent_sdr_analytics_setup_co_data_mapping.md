---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c0580ae59b1b0abb48ec431e36283bd1b1b0d9cdfd473aaf507113cb39019af
title: Map Data From CRM Custom Object Sources to Data Model Objects (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_agent_sdr_analytics_setup_co_data_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_analytics_setup_co_data_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57e352a032a703b66eda8635e5909e09b0df79c539de3a55d86484d2f2e4eb02
description: For each custom object you connected to Data 360 with a data stream, map the fields from the source object to fields on the Data 360 data model object.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Map Data From CRM Custom Object Sources to Data Model Objects (Beta)

For each custom object you connected to Data 360 with a data stream, map the fields from the source object to fields on the Data 360 data model object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions with Sales and the Agentforce Engagement and <span>Data 360</span> add-ons.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13117e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13117e72 ">To create data model objects in <span>Data 360</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13117e72 ">Data Cloud Admin</td>

          </tr>
        </tbody>
      </table>

1. On the Data Streams tab in the Data Cloud app, click the **ActionCadence\_Home** data stream.
    
    The ActionCadence\_Home detail page opens.
2. In the Data Mapping panel, to begin mapping the object fields, click Start next to the data space you are setting up. In most cases, this is the Default data space.
    
    The ActionCadence\_Home Mapping page opens.
3. In the Data Model Entities panel, click **Select Objects**.
4. In the Select Objects panel, click the **Custom Data Model** tab.
5. Click **New Custom Object**.
6. On the New Custom Object screen, enter ActionCadence for the Object Label. Click **Save**.
    
    The ActionCadence data map opens.
7. Several mappings are already defined. You need to map additional fields that the dashboard requires. To add a mapping, first click the source object field in the left column, and then click the data model object field in the right column.
    
    Add each of these mappings for the Action Cadence object:
    
    - Id → Id
    - Type → Type
8. Click **Save & Close**. Then click **Refresh**.
9. From the Data Streams tab, repeat the field mapping process for the Action Cadence Tracker, Action Cadence Step, and Action Cadence Step Tracker objects.
    
    Add or confirm these field mappings for each of the objects:
    
    - Action Cadence Tracker
        - Action Cadence Id → Action Cadence Id
        - Id →
        - Completion Reason → Completion Reason
        - Created By Id → Created By Id
        - Created Date → Created Date
        - State → State
        - Completion Disposition → Completion Disposition
        - Target Id → Target Id
    - Action Cadence Step
        - Id → Id
        - Template Id → Template Id
    - Action Cadence Step Tracker
        - Action Cadence Id → Action Cadence Id
        - Action Cadence Step → Action Cadence Step
        - Step Title → Step Title
        - Id → Id
        - Action Cadence Tracker Id → Action Cadence Tracker Id
        - Created Date → Created Date
        - Scheduled Start DateTime → Scheduled Start DateTime
        - State → State
        - Target Id → Target Id