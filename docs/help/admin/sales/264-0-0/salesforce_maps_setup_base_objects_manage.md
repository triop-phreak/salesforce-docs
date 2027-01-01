---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52f355bb72ff82a2fc1d6c6b6a02b313c6fdb16b8c7e6ba9a62b927aa9a067b5
title: Select Which Objects Plot in Salesforce Maps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_setup_base_objects_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_base_objects_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a0c313bda93333336c6d73abe6934235e70a9606d70595c341ea295c7db0ccf
description: Salesforce Maps uses objects such as Account, Case, or Lead to plot records. Add each object that you want to visualize, and map its address and coordinate fields.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Select Which Objects Plot in Salesforce Maps

Salesforce Maps uses objects such as Account, Case, or Lead to plot records. Add each object that you want to visualize, and map its address and coordinate fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong> and <strong>Salesforce Classic</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d11376e78">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11376e78 ">To configure base objects:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11376e78 ">Customize Application</td>

        </tr>
      </tbody>
    </table>

## Add a Base Object

1. Enter Installed Packages in the Quick Find box, and then select **Installed Packages**.
2. Find the Salesforce Maps package, and then click **Configure**.
3. Select **Base Object** | **Create New**.
4. Select the object that you want to appear on the map.
5. Enter a name for this base object configuration so you can identify it later (for example, **Accounts by billing address**).
6. Select which address fields to use.
    - To use the object's address fields, select **This Object**.
    - To use the address fields of the object's parent record (for example, Case uses its related Account address), select the related object.
7. Select the standard or custom address and coordinate fields for Maps to reference (for example, the account billing address).
8. Save.

## Configure Address Inheritance from a Related Object

For records without their own address fields, such as Visit or Case, plot the record at a related parent's address. For example, a Visit appears on the map at its related Retail Store, or a Case appears at its related Account address.

1. Find the Salesforce Maps package, and then click **Configure**.
2. Select **Base Object**, and then select the base object for the records that you want to plot.
3. Select the address-location field (such as PlaceID or AccountID).
4. Select the related object that supplies the address (such as Retail Store or Account).
5. Select the address fields to plot from the related object, and then save.

## Edit an Existing Base Object

1. Find the Salesforce Maps package, and then click **Configure**.
2. Select **Base Object** | **Edit Existing**, and then select the object.
3. Update the address source (**This Object** or a related ID), coordinate field mappings, or the record type that the base object applies to.
4. Save.

Edits take effect immediately for newly plotted records.

## Next Steps

After you add your objects, [run geocoding](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_batch_geocode.htm&release=264.0.0&type=5 "Records plot on the map after they have a verified latitude and longitude. Salesforce Maps geocodes records by matching their address fields against a geocoding provider and writing the resulting coordinates back to the record.") to plot records on the map. Records plot only after they're geocoded.