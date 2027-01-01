---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 897a0055a12f739948b4a916ff9ef187fac5258a539b5a8e12a9bb5bf255cf40
title: Query Shared Granular Data Centers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_lakes_share_query.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_lakes_share_query.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0877023c9267abeb27e069c0631bbc14cf5605f4fbc6fb1917c5f04cb01ad40c
description: You can query a shared Granular Data Center and pull views and tables from other Granular Data Centers.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Query Shared Granular Data Centers

You can query a shared Granular Data Center and pull views and tables from other Granular Data Centers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d91531e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91531e38 ">To query shared Granular Data Centers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91531e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. From the **Connect & Mix** tab, select **Granular Data Center**, and then **Query Granular Data**.
2. From the list on the right side, click a workspace to see its tables and fields.
    
    ![Show workspace tables and fields](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/datalakes/data_lake_shared.png)
3. Use SQL to query the source Granular Data Center, for example, pull the profile attributes from all your workspaces.
    
    To query a shared Granular Data Center, the references to a table must have the relevant schema.
    
    When you double-click the table name, this detail is automatically populated for you in the query code.
    
    This example shows a query for profile attributes (city, language, state, and postal code) that pulls data from the shared workspace (schema\_2432096.profile\_attributes).
    
    ![Example of profile attributes for a shared workspace](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/datalakes/data_lake_shared_query.png)
    
    The Results tab (2) shows all the relevant data that was pulled. The first 5,000 rows appear, and the results are extracted using a materialized query or export.