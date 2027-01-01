---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 02c9470e8f0146731ff11c6dd8b11b4d6c355ee80275f261805941f6fbea7b78
title: Create Units of Measure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/um_create_units_of_measure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.um_create_units_of_measure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4300dfeaadd62a6df479733a7094c96217f9e066d256ecfa236e291d3670e970
description: A unit of measure quantifies the consumption of a usage resource. You can define units of measure to support a wide range of usage resources. For example, a unit of measure can be time-based, volume-based, transaction-based, or count-based.
products:
  - Revenue Cloud
release: "264"
---
# Create Units of Measure

A unit of measure quantifies the consumption of a usage resource. You can define units of measure to support a wide range of usage resources. For example, a unit of measure can be time-based, volume-based, transaction-based, or count-based.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d228533e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d228533e61 ">To create usage product grant binding policies:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d228533e61 ">Usage Management Designer</td>
          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Units of Measure**.
2. Click **New**.
3. Enter a name, a unique identifier code, and a description.
    
    The Unit Code field must exactly match the currency ISO code configured in your org settings, such as USD. Mismatched casing or spelling hides rate cards during selling without an error message.
4. To group the unit of measure under a class, select a unit of measure class.
5. If necessary, to show the unit of measure in a specific order in a list, enter a sequence number.
6. Enter a conversion factor that converts the value of the unit of measure into the default unit of measure of the unit of measure class.
7. Select a type of measurement.
    
    You can add new values to the type picklist. See [Add or Edit Picklist Values](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&type=5&language=en_US).
8. Select a status.
    
    |  |  |
    | --- | --- |
    | Draft | Indicates that this record is still open for modifications. This is the default value. |
    | Active | Indicates that Usage Management is using this record for resource consumption calculations and you can make limited modifications. |
    | Inactive | Indicates that the record is not in use. |
9. Save your changes.

#### See Also

- [Create a Unit of Measure Class](https://help.salesforce.com/s/articleView?id=ind.um_create_unit_of_measure_class.htm&release=264.0.0&type=5 "Unit of measure class defines the groupings of units of measure (UOM). For example, the Currency unit of measure class groups various currencies, such as euros, dollars, and rupees.")