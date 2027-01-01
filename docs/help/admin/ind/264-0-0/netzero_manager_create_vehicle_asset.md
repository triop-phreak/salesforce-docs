---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c64572025a42c3ee861ec1e9575f4c10e5848ff83e277c6d303628ef6c93f257
title: Add a Record for Each Vehicle Asset Emissions Source
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_create_vehicle_asset.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_vehicle_asset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a0dadb1571d39a67a8f3cd4ee2cc4076829db46b28b099fcd16d350b337f328
description: A vehicle, such as fleet vehicles, corporate aircraft, and company shuttle is considered a vehicle asset emissions source. When you create an energy use record with the fleet vehicle or private jet record type, you can associate the vehicle asset with the record to track carbon sources by region.
products:
  - Net Zero
release: "264"
---
# Add a Record for Each Vehicle Asset Emissions Source

A vehicle, such as fleet vehicles, corporate aircraft, and company shuttle is considered a vehicle asset emissions source. When you create an energy use record with the fleet vehicle or private jet record type, you can associate the vehicle asset with the record to track carbon sources by region.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15980e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15980e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15980e72 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_important.png)

Important Ensure that the vehicle asset emissions source record type is mapped to the picklist value in the corresponding configuration object. See [Set Up Record Types for Net Zero Cloud](https://help.salesforce.com/articleView?id=netzero_setup_record_types.htm&language=en_US).

1. From Vehicle Asset Emissions Sources, click **New**.
2. Select a record type and click **Next**.
3. To distinguish the vehicle, enter a name; for example, Salesforce Jet.
4. Select the account name of the company, its subsidiary, or its business unit.
    
    If you’re accounting for multiple companies in your organizational structure, specifying the account name for an emissions source helps to consolidate emissions from a particular operation.
5. Select the vehicle type.
6. If the asset is company owned, select **Company-Owned Asset**
    
    This value affects how scope 1 and scope 2 emissions are calculated. By default, if an asset is company owned, it’s a scope 1 emissions source. Otherwise, the asset is a scope 3 downstream emissions source.
7. Select values for the emissions factors that you want to calculate.
    
    - To get emissions factors from the use of other fuel types, select a value for other emissions factors.
    - To calculate emissions over the full fuel lifecycle for fuels, from extraction to end-of-life, select an other lifecycle emission factor set.
    
    The emissions factors carry over to any energy use records you create that are associated with this asset record.
8. Select the scope in carbon emissions scope allocation.
9. Select a business region.
    
    Your selection determines the filters in the Climate Action Dashboard (CRM Analytics dashboard).
10. Enter information for any optional fields.
11. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note
    
    From the Related tab, if you create any record, the asset is automatically related to that record.