---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71b99d6f7fff18f28a3e05c7d9a732685df4b6d5d6c70c7f19aee7d1032a8e09
title: Track Field History in Net Zero Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_setup_track_field_history_in_net_zero_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_setup_track_field_history_in_net_zero_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e634095ab75b74d63c4640f3a0e27ab8387e13963a0bd7d4dac821767a970784
description: For auditing purposes, track value changes for key Net Zero Cloud fields in carbon footprints, energy use records, and annual emissions inventory. These fields are used in carbon calculations and lookups. Track the value changes by setting up field history tracking.
products:
  - Net Zero
release: "264"
---
# Track Field History in Net Zero Cloud

For auditing purposes, track value changes for key Net Zero Cloud fields in carbon footprints, energy use records, and annual emissions inventory. These fields are used in carbon calculations and lookups. Track the value changes by setting up field history tracking.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Net Zero Cloud Starter or Growth license and the Field Audit Trail or Salesforce Shield add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4162e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4162e79 ">To set up the fields to track:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4162e79 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4162e79 ">To view setup pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4162e79 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4162e79 ">To enable <span>Net Zero Cloud</span> features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4162e79 ">Manage <span>Net Zero Cloud</span> Settings</td>

          </tr>
        </tbody>
      </table>

1. To calculate carbon emissions related to the energy use data, turn on Manage Carbon Accounting.
    
    See [Enable Net Zero Cloud Features](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_add_netzero_settings.htm&type=5&language=en_US).
2. To track object field history, turn on field history tracking in the field history tracking settings.
    
    See [Field History Tracking](https://help.salesforce.com/s/articleView?id=xcloud.security_field_history_tracking.htm&type=5&language=en_US).
3. To track the history of key object fields in the Net Zero Cloud objects, from Setup, find and select **Field History Tracking**, and then turn on Set Net Zero Cloud Defaults.

To archive fields for longer retention time, Net Zero Cloud objects are compatible with Field Audit Trail.

- **[Default Net Zero Cloud Object Fields to Track](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_default_net_zero_cloud_object_fields_to_track.htm&release=264.0.0&type=5)**  
    Turn on Set Net Zero Cloud Defaults to enable tracking on the key Net Zero Cloud objects and fields for carbon footprint, assets, and annual emissions inventory, and other objects that are listed in this section. Manually select tracking for additional objects and fields or disable tracking by deselecting the objects and fields that are selected by default. If you turn off Set Net Zero Cloud Defaults, you disable tracking for only the objects and fields that are selected for tracking by default. The objects and fields that you manually select aren't affected.

#### See Also

- [Salesforce Shield](https://www.salesforce.com/platform/shield/)
- [Field Audit Trail](https://help.salesforce.com/s/articleView?id=xcloud.field_audit_trail.htm&type=5&language=en_US)