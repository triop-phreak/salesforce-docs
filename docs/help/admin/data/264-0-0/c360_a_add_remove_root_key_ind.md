---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f659094230b1057e8febd8940f662c0bdeccc0bd17cc845b7768900bc06ae3aa
title: Add or Remove Root Key Indicators in DMO Metadata
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_add_remove_root_key_ind.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_add_remove_root_key_ind.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a529469fe300c37a22dd0893b1f8de5b20292a9174aacabda2b085f4859127a3
description: Root Key is the primary key of the primary data model object (DMO) of the data graph. In a data graph, a root key is the main identifier. It is also the initial access point for data retrieval. This is the primary key of the primary DMO.
products:
  - Data 360
release: "264"
---
# Add or Remove Root Key Indicators in DMO Metadata

Root Key is the primary key of the primary data model object (DMO) of the data graph. In a data graph, a root key is the main identifier. It is also the initial access point for data retrieval. This is the primary key of the primary DMO.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d156550e63">User Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d156550e63 ">To add or remove root key indicators in DMO metadata:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d156550e63 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Adding a metadata indicator for objects with a root key simplifies the computation process by identifying and using the root key in incoming data. This eliminates unnecessary lookups during refresh runs.

If the metadata indicator is unavailable, the refresh process defaults to the traditional computation method. For example, in a data graph structure, the primary DMO is Customer DMO, with Website Engagement and Case Details as child DMOs.The Website Engagement Data Model Object (DMO) contains the customer ID which happens to be the root key. You can tag this customer ID as the root key. The Website Engagement DMO uses the metadata directly, specifically the embedded root key to streamline the data graph computation. However, the Case Details DMO still relies on the legacy computation process for querying.

When creating or editing a data graph, you can indicate a field as a root key. To manage the root key indicator in the DMO's metadata, follow these steps:

1. Navigate to the object that isn’t directly related to the primary DMO and select the ‌field.
2. Click **Select as Root Key**. To later remove the metadata indicator, select the field and click **Remove as Root Key**.