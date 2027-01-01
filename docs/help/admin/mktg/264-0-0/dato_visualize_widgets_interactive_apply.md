---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f769af03766aa9541d2e5dfe5f5b30ed60b5ccd3bcf219b2da90951600a3c0e
title: Apply Interactive Filters via a URL
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_visualize_widgets_interactive_apply.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_visualize_widgets_interactive_apply.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc390d51f48f29652b95abc3c1ca3d06e15baac1d45608ea5bf44a5a69c52cc6
description: Marketing Cloud Intelligence allows you to include the interactive filter values you want to apply to a page inside the page URL. You can use this feature when you want to send pages that are filtered by different values to different users. For example, if your page is filtered at a high-level view, you can send different market heads this high-level view filtered by specific markets.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Apply Interactive Filters via a URL

Marketing Cloud Intelligence allows you to include the interactive filter values you want to apply to a page inside the page URL. You can use this feature when you want to send pages that are filtered by different values to different users. For example, if your page is filtered at a high-level view, you can send different market heads this high-level view filtered by specific markets.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d53683e38">REQUIRED USER ROLE</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED USER ROLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d53683e38 ">To apply an interactive filter widget </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53683e38 ">Admin and Power User</td>

          </tr>
        </tbody>
      </table>

1. Go to the page you want to apply the filter to, and then copy the ID of the interactive filter widget.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
    
    Note If there are no interactive filter widgets on the page, create them according to your needs.
2. To copy the interactive filter ID, open the widget’s Options Menu, and select **Info**.
3. To copy the widget’s ID, click **Copy**.
4. Insert the relevant details into this snippet, and add it to the end of the page’s URL: `&wf`\[INTERACTIVE\_FILTER\_WIDGET\_ID\]`=`\[Comma separated filter values\]
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
    
    Note The values added here are case-sensitive and must be an exact match to the values as they appear in the interactive filter.
    
    The example below shows what it should look like after inserting the parameters, this is for display only.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_example.png)

Example `https://platform.datorama.com/1111/visualize/11111/page/v2/111111?viewMode=VIEW&wf12345=NA,LATAM`

You can also include multiple interactive filters in the URL: `https://platform.datorama.com/1111/visualize/11111/page/v2/111111viewMode=VIEW&wf12345=NA&wf56789=Campaign12`

#### See Also

- [Create an Interactive Filter Widget](https://help.salesforce.com/s/articleView?id=mktg.dato_visualize_widgets_interactive_create.htm&release=264.0.0&type=5 "The interactive filter widget manages the filter settings for other widgets in a dynamic, flexible manner. It shows the values contained in a given dimension, and you can apply it to specific widgets on the page. In the Drop Down display, the widget lists only the first 500 values. To find other values, use the search box.")