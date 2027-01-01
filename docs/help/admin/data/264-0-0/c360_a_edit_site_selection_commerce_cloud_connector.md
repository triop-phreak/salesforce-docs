---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b05868475701733659f7f7742e83486b33ce72bd32069b1445589739aecb994b
title: Add or Remove B2C Commerce Site Selections
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_edit_site_selection_commerce_cloud_connector.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_edit_site_selection_commerce_cloud_connector.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7aa110dae82d34bbf83a4a9bd57d256da06ea7d24831002f583ccbbbc870e4a
description: In Data 360, you can change which sites B2C Commerce ingests data from after you have set up a connection. Make sure that there’s a B2C Commerce connection before editing the sites.
products:
  - Data 360
release: "264"
---
# Add or Remove B2C Commerce Site Selections

In Data 360, you can change which sites B2C Commerce ingests data from after you have set up a connection. Make sure that there’s a B2C Commerce connection before editing the sites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d233594e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d233594e67 ">To add or remove site selections and access Data Cloud Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d233594e67 ">
              <p>System admin profile OR </p>
              <p style="margin-bottom:0;">Data Cloud Architect permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Click **Setup** then click **Data 360** **Setup**.
2. Select **Configurations** then click **B2C Commerce**.
3. In the list of connector names, click ![List menu down arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_audience_list_menu_arrow.png), and select **Edit Sites**.
4. To add a site, under Available Sites, select the site and click ![Right arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_audience_right_arrow.png).
5. To remove a site, under Selected Sites, select the site and click ![Left arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_audience_left_arrow.png).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note Removing a site stops the flow of data. Data previously ingested from the site remains in Data 360.
6. Click **Done**.

If you added a site, allow up to 24 hours for the data to process.