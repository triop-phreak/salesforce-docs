---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd42076257385921b053f10417549a5078d01e4b54eacd51fff28e84f664907e
title: View Location Data in Your Workspace
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_mappinggeo_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_mappinggeo_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8adf9d70781d34ebd76f1de652084dfcf1e46bedbb72a1656bb73ed2ea8c7760
description: To determine which location data is available in Marketing Cloud Intelligence, go to the Dimensions List.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# View Location Data in Your Workspace

To determine which location data is available in Marketing Cloud Intelligence, go to the Dimensions List.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51773e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51773e38 ">To view location data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51773e38 ">Admin, Viewer, or Power User</td>

          </tr>
        </tbody>
      </table>

1. On the **Connect & Mix** tab, select **Dimensions** and then **Dimensions List**.
2. To view all dimensions, click **Show All**.
3. To filter by geolocation fields, create a filter in the Entity column by selecting **Contains** and then **geo**.
    
    ![Filter dimensions by geolocation](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/data_mapgeo_filter.png)
4. Select the row of the geolocation entity, and then click **Entity Data**. A list of all location data in the platform populates.
    
    ![View location data](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/data_mapgeo_view.png)