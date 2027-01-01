---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f1d95b519a90c4c44908e87d88ce97652d7cc3d5c394b3277f2ef4a49fa03f6
title: Edit a Data Share
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_edit_data_shares.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_edit_data_shares.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6480b49340a4d622dbdd371167375706aa5633214a141f9c55f784fa6eb3609a
description: You can add or remove the data lake objects, data model objects, and calculated insights objects in a data share. When you add a Data 360 object to a data share, it’s accessible through the linked data share target. Similarly, when you remove a Data 360object, it’s inaccessible through the linked data share target.
products:
  - Data 360
release: "264"
---
# Edit a Data Share

You can add or remove the data lake objects, data model objects, and calculated insights objects in a data share. When you add a Data 360 object to a data share, it’s accessible through the linked data share target. Similarly, when you remove a Data 360object, it’s inaccessible through the linked data share target.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d74080e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74080e69 ">To edit data shares:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74080e69 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data 360, go to the Data Shares tab.
2. Click the data share that you want to edit.
3. On the data share’s object home page, click **Edit**.
4. Enter the Label, Name, Description for the edited data share.
5. Select the Data Space, click **Next**.
6. Select or deselect the Data 360 objects.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note You can’t edit a data share if it’s linked to both a legacy Snowflake data share target and a Snowflake V2 data share target. To add or remove objects, unlink the data share from one of the Snowflake targets.
7. Click **Save**.