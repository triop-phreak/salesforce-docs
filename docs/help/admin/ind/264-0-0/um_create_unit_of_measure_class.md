---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ccacf96780d924cd6689d315afe8be7bb63f92e76c6f0d610bd41559055b3ba6
title: Create a Unit of Measure Class
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/um_create_unit_of_measure_class.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.um_create_unit_of_measure_class.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0e502eeb89cc23fc289da0732669b32f1d0af4d59f775bba64889373a5b6e4c
description: Unit of measure class defines the groupings of units of measure (UOM). For example, the Currency unit of measure class groups various currencies, such as euros, dollars, and rupees.
products:
  - Revenue Cloud
release: "264"
---
# Create a Unit of Measure Class

Unit of measure class defines the groupings of units of measure (UOM). For example, the Currency unit of measure class groups various currencies, such as euros, dollars, and rupees.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d213176e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d213176e61 ">To create a usage product grant binding policies:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d213176e61 ">Usage Management Designer</td>
          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Unit of Measure Classes**.
2. Click **New**.
3. Enter a name, a unique identifier code, and a description.
4. If necessary, select a default unit of measure.
    
    If you don’t select a default unit of measure, Salesforce uses the unit of measure within this class as the default unit for all conversions. If no unit of measure is available, create a new record.
5. Select a type.
    
    |  |  |
    | --- | --- |
    | Usage | For measuring consumption in non-currency units, such as API calls, GB, or hours. |
    | Currency | For measuring consumption value in currency, such as USD or EUR. |
    | Token | For measuring redeemable credits. |
    
    When you select a Unit of Measure, align the category with the Unit of Measure class. For example, the Data class uses the Usage category, with GB, MB, and TB as the units associated with the usage type. The Currency class includes units such as USD, INR, and EUR and requires the Currency category because it represents currency types.
6. Select a status.
    
    |  |  |
    | --- | --- |
    | Draft | Indicates that this record is still open for modifications. This is the default value. |
    | Active | Indicates that Usage Management is using this record for resource consumption calculations and you can make limited modifications. |
    | Inactive | Indicates that the record is not in use. |
7. Save your changes.

#### See Also

- [Create Units of Measure](https://help.salesforce.com/s/articleView?id=ind.um_create_units_of_measure.htm&release=264.0.0&type=5 "A unit of measure quantifies the consumption of a usage resource. You can define units of measure to support a wide range of usage resources. For example, a unit of measure can be time-based, volume-based, transaction-based, or count-based.")