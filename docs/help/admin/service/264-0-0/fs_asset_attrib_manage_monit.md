---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a6b05d7b80272ed5f0f28871b898a818fcf6f62980e20763ef1c6f1f01761db
title: Manage Threshold Monitoring for Field Service Asset Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_asset_attrib_manage_monit.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_asset_attrib_manage_monit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89972f553a04409ceb964159805f0867bfc0747ec7d94c49f83b2ec656e7a96a
description: Set up monitoring based on recordset filter criteria defined for asset fields and asset attributes. Recordset Filter Criteria Monitoring uses the thresholds defined by recordset filter criteria for the fields and attributes to determine whether they’re within the defined thresholds.
products:
  - Field Service
release: "264"
---
# Manage Threshold Monitoring for Field Service Asset Attributes

Set up monitoring based on recordset filter criteria defined for asset fields and asset attributes. Recordset Filter Criteria Monitoring uses the thresholds defined by recordset filter criteria for the fields and attributes to determine whether they’re within the defined thresholds.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

1. **[Recordset Filter Criteria Monitoring and Thresholds](https://help.salesforce.com/s/articleView?id=service.fs_asset_attrib_manage_monit.htm&release=264.0.0&type=5)**  
    An asset manager can define recordset filter criteria monitors that monitor an asset by considering one or more asset fields and asset attributes filtered by recordset filter criteria.
2. **[Set Up Threshold Monitoring](https://help.salesforce.com/s/articleView?id=service.fs_asset_attrib_manage_monit.htm&release=264.0.0&type=5)**  
    Add the Threshold Monitoring Lightning web component to the asset record page.
3. **[Create Recordset Filter Criteria for Asset Fields and Attributes](https://help.salesforce.com/s/articleView?id=service.fs_asset_attrib_manage_monit.htm&release=264.0.0&type=5)**  
    Create recordset filter criteria based on asset fields or asset attributes. Then, add the recordset filter criteria to a recordset filter criteria monitor to monitor threshold compliance.
4. **[Create Thresholds](https://help.salesforce.com/s/articleView?id=service.fs_asset_attrib_manage_monit.htm&release=264.0.0&type=5)**  
    After creating the recordset filter criteria, add it to a recordset filter criteria monitor to monitor the threshold compliance of an asset’s fields and attributes.

## Recordset Filter Criteria Monitoring and Thresholds

An asset manager can define recordset filter criteria monitors that monitor an asset by considering one or more asset fields and asset attributes filtered by recordset filter criteria.

The recordset filter criteria monitor uses thresholds for the fields and attributes to determine whether the values comply with the filter definitions. You can, for example, define a threshold based on attributes such as engine temperature, engine pressure, engine oil level, engine air influx, and RPM. You can then monitor the engine for faults by monitoring these attributes.

### Example: Air Conditioning Unit (HVAC)

  
| Attribute Definition | Data Type | Unit of Measure |
| --- | --- | --- |
| Relative Humidity | Number | % |
| Temperature | Number | Degrees F |
| Air Direction | Picklist | Picklist values: up, down, right, left |

![Recordset Filter Criteria Monitor example for two HVACs](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_diagram_hvac_example.png)

The asset’s Attributes tab shows a card for each threshold defined for the asset. The cards show the compliance status of a threshold depending on whether it meets the recordset filter criteria conditions. If a recordset filter criteria condition is invalid, an Undetermined compliance status is shown on the threshold card.

## Set Up Threshold Monitoring

Add the Threshold Monitoring Lightning web component to the asset record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d178130e264">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d178130e264 ">To edit Lightning pages in the Lightning App Builder:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d178130e264 ">Customize Application</td>

              </tr>
            </tbody>
          </table>

1. From the object management settings for assets, go to Lightning Record Pages.
2. Select the relevant Lightning record page, and then click **Edit**.
3. In Lightning App Builder, create a custom tab and name it Attributes.
4. Drag the Threshold Monitoring component onto the canvas.
5. Save your work and activate the Lightning record page.

## Create Recordset Filter Criteria for Asset Fields and Attributes

Create recordset filter criteria based on asset fields or asset attributes. Then, add the recordset filter criteria to a recordset filter criteria monitor to monitor threshold compliance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d178130e357">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d178130e357 ">To view, create, and update recordset filter criteria:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d178130e357 ">View, create, and edit on Asset, Recordset Filter Criteria, and Recordset Filter
                  Criteria Rule AND View on Attribute Definition AND Delete on Recordset Filter Criteria
                  Rule</td>

              </tr>
            </tbody>
          </table>

1. From the App Launcher, find and select **Recordset Filter Criteria**.
2. Click **New** and enter a name and a description for the recordset filter criteria.
3. For Source Object, select **Recordset Filter Criteria Monitor**.
4. For Filtered Object, select **Asset**.
5. In the Conditions section, select the relevant option for when the recordset filter criteria is valid.
6. Add filter conditions.
7. Save the recordset filter criteria.

After you create a recordset filter criteria, recordset filter criteria rules for each asset field or asset attribute used in the recordset filter criteria are created for you.

## Create Thresholds

After creating the recordset filter criteria, add it to a recordset filter criteria monitor to monitor the threshold compliance of an asset’s fields and attributes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d178130e477">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d178130e477 ">To create, view, edit, or delete a recordset filter criteria monitor:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d178130e477 ">Create, Read, Update, or Delete on Recordset Filter Criteria</td>

              </tr>
            </tbody>
          </table>

1. From the App Launcher, find and select **Assets**.
2. Click the relevant asset record and open the Attributes tab. If you don’t see the Attributes tab, refresh the page.
3. Click **New Threshold** and enter a name and a description for the recordset filter criteria monitor.
4. Select a recordset filter criteria defined for the asset.
5. Save the recordset filter criteria monitor.

#### See Also

- [Find Object Management Settings](https://help.salesforce.com/s/articleView?id=platform.extend_click_find_objectmgmt_parent.htm&type=5&language=en_US)
- [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&type=5&language=en_US)
- [Add and Customize Tabs on Lightning Pages Using the Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages_add_tabs.htm&type=5&language=en_US)
- [Guidelines for Recordset Filter Criteria](https://help.salesforce.com/s/articleView?id=service.fs_rfc_considerations.htm&type=5&language=en_US)
- [Recordset Filter Criteria Fields](https://help.salesforce.com/s/articleView?id=service.fs_recordset_filter_criteria_fields.htm&type=5&language=en_US)