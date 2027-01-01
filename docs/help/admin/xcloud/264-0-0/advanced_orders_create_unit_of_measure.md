---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d84fa0dad1af8467e9104b8f277f4111d607c67f65d2500f9acc184e2bd444e6
title: Create Unit of Measure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/advanced_orders_create_unit_of_measure.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_create_unit_of_measure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69136dea143213d3ddb775dcda1b226772043788ac593c6ac71839beded30419
description: A unit of measure quantifies the consumption of a usage resource.
release: "264"
---
# Create Unit of Measure

A unit of measure quantifies the consumption of a usage resource.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.advanced_orders_editions_permissions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions</a></p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2371e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2371e76 ">To create unit of measure records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2371e76 ">Order Capture for Manufacturing</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Units of Measure**.
2. Click **New**.
3. Enter a name, a unique unit code (for example, EA, CS12, or PAL), and a description.
4. To group the unit of measure under a class, select a unit of measure class.
5. To show the unit of measure in a specific order in a list, enter a sequence number.
6. Enter a conversion factor that converts the value of the unit of measure into the default unit of measure of the unit of measure class.
7. Select a type of measurement.
    
    You can add values to the type picklist. See [Add or Edit Picklist Values](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&language=en_US&type=5).
8. Select a status.
    
    - **Draft**: Indicates that this record is still open for modifications. This is the default value.
    - **Active**: Indicates that the record is active and available for product packaging and order capture calculations.
    - **Inactive**: Indicates that the record isn't in use.
9. Save your changes.