---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5feee58b52491692c193b1b9c2ce559117bcc3f9ea75679688f34026f8cea204
title: Validate Data Streams and Field Mappings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_referral_management_tableau_next_validate_data_streams.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_tableau_next_validate_data_streams.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb42baf483b020d1393d3fa0194a44118c9d48a0096eaee53ffa65e443c9964b
description: To confirm the data kit deployed cleanly, verify each data stream and its field mappings before you install the app template.
products:
  - Health
release: "264"
---
# Validate Data Streams and Field Mappings

To confirm the data kit deployed cleanly, verify each data stream and its field mappings before you install the app template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d54453e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54453e66 ">To view data streams and their field mappings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54453e66 ">Data Cloud Admin </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Data Streams**.
2. Confirm that each of the eight data streams shows a successful status.
3. For each data stream, open the data-mapping option and confirm that the fields are mapped.