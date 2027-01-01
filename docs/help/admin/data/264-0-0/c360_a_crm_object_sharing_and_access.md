---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f6201db2429cdc0fbc445f496a7208effe21e2ee1934f4ed8e230ad7064c12a
title: Set Object Sharing Access for Salesforce CRM
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_crm_object_sharing_and_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_crm_object_sharing_and_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1e07833c6988bd26a7b1e12b44de10631311c15b83bc595b058ae926897debd
description: Sharing access for certain objects, such as QuickTextUsage and MacroUsage, are set to Private by default. To ingest these objects into Data 360, change the organization-wide access to Public.
products:
  - Data 360
release: "264"
---
# Set Object Sharing Access for Salesforce CRM

Sharing access for certain objects, such as QuickTextUsage and MacroUsage, are set to Private by default. To ingest these objects into Data 360, change the organization-wide access to Public.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d86037e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86037e63 ">To set default sharing access</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86037e63 ">
              <p>System admin profile OR </p>
              <p style="margin-bottom:0;">Data Cloud Architect permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Sharing Settings, and then select **Sharing Settings**.
2. Click **Edit** in the Organization-Wide Defaults area.
3. Set the Default Internal Access of the object to **Public Read Only**.