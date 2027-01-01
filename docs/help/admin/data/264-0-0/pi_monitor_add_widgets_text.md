---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 49d6c063dfd2e5e4e760996a5bb292c8c7d7cabff9c56462e6054ed1f873c59a
title: Add a Text Widget
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_monitor_add_widgets_text.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_monitor_add_widgets_text.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f2b529322b45b6370806118ea6fe27a0eb99b7ba9970ca6659e59b52d67568cc
description: A text widget annotates the dashboard with formatted text, images, and links, so you can add context, headings, and guidance next to your data.
products:
  - Data 360
release: "264"
---
# Add a Text Widget

A text widget annotates the dashboard with formatted text, images, and links, so you can add context, headings, and guidance next to your data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d2900e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2900e55 ">To add a text widget:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2900e55 ">Edit dashboards</td>

          </tr>
        </tbody>
      </table>

Create a dashboard and open it in edit mode. See [Create a Dashboard](https://help.salesforce.com/s/articleView?id=data.pi_monitor_create_dashboard.htm&release=264.0.0&type=5 "A dashboard brings the KPIs and metrics that matter most into a single view, so you can track the health of a process and act on issues as they emerge. Build a dashboard across one or more event logs from scratch, from your KPIs and metrics, or from a template, and tailor it to what you need to monitor.").

A text widget doesn't use a data source.

1. Click **Add widget** and select **Text**.
2. On the **Data** tab, enter and format your text.
    
    - Add a numbered list with the **Numbered list** icon, or add bullet points with the **Bullet list** icon. After you click an icon, enter your list.
    - Insert an image with the **Image** icon, and then upload the image. Resize the image by dragging its edges. To delete an image, click the **Pen** icon and press Backspace. To reverse a change, click the **Undo** icon.
    - Add a hyperlink by selecting the text to link, clicking the **Hyperlink** icon, entering the URL, and clicking **Save**. When a viewer clicks the linked text, Apromore opens the URL after a warning message.
3. On the **Design** tab, set the background and border colors.

![Add a Monthly Summary with a Link to the Full Report](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_example.png)

Add a Monthly Summary with a Link to the Full Report

Suppose you want a performance dashboard to open with a short written summary. Click **Add widget**, select **Text**, and on the **Data** tab, type a heading such as "March performance" and a bulleted list of key insights. Add your team's logo with the **Image** icon, and then select the phrase "full report," click the **Hyperlink** icon, enter the report's URL, and click **Save**. Place the text widget at the top of the dashboard so viewers read the summary before they scan the KPIs.