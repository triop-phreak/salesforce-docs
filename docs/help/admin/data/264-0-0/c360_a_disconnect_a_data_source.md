---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2a23656767c619554c4cf943f43484fe816784bc85fb4b975e1f125b13f97d1
title: Disconnect a Data Source
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_disconnect_a_data_source.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_disconnect_a_data_source.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48d873006eeac92271187e8046270e58749f81e15f7c5a8f9a4a7660ed4a931c
description: If needed, a data source can be disconnected and removed from Data 360. This disconnect removes all provided data.
products:
  - Data 360
release: "264"
---
# Disconnect a Data Source

If needed, a data source can be disconnected and removed from Data 360. This disconnect removes all provided data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d166841e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d166841e60 ">To access Data Cloud Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d166841e60 ">
              <p>System admin profile OR </p>
              <p style="margin-bottom:0;">Data Cloud Architect permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, select **Data Cloud Setup**.
2. Go to the data source page found in Salesforce Integrations or External Integrations.
3. To disconnect an org from Data 360, click the dropdown menu on the right side of the source's setup page.
4. Click **Disconnect**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note If the org has data streams or segmentations associated with it, these streams must be removed before disconnecting the org.