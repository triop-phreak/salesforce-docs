---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cfe063e8efb005df2789300557267396cb997cf64fb7eafde9ef25d6c216b6cb
title: Use the Dimension Explorer to Explore and Fix Data Issues
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_dimension_explorer_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_dimension_explorer_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db605c56f66a0d30d73c3619c9758ca60a2c222961bbaff97d4861eda79eb807
description: When you encounter issues with dimensions, for example an incorrect value, use the Dimension Explorer to find out what happened. Search for the dimension, discover where the issue stems from and then fix the issue instantly.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Use the Dimension Explorer to Explore and Fix Data Issues

When you encounter issues with dimensions, for example an incorrect value, use the Dimension Explorer to find out what happened. Search for the dimension, discover where the issue stems from and then fix the issue instantly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d38707e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38707e38 ">To use the Dimension Explorer:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38707e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)

Note Generic data steam type dimensions aren’t available in the Dimension Explorer.

1. On the Connect & Mix tab, select **Dimensions**, and then **Dimension Explorer**.
    
    Here you can see all the dimensions that exist in the platform.
2. In the **Search** bar, enter the dimension you’re investigating. For example, enter Site.
    
    ![search for dimension](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_dimension_explorer_search.png)
3. To search for a specific value, click the Filter button and then filter by the incorrect value.
    
    ![filter by dimension](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_dimension_explorer_filter.png)
    
    Here you can see this site name comes from Data Stream 2.
    
    ![found dimension name](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_dimension_explorer_result.png)
    
    You can go back to the data stream, fix it and then reprocess it, or to save time change the value in the Dimension Explorer.
4. To fix the incorrect value, go to the Site Name column, click and then enter a new value.
    
    ![dimension fixed](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_dimension_explorer_fixed.png)
5. If the value belongs to old data and won’t be used again, select the row and then click **Delete**.
6. Save your work.
    
    Make sure you remove the filter when you’re done so you can see all the dimensions again.