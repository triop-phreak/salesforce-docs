---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e15c26bf69a4745c2a69cad09ff396c6bdb2935992fd1095e6bddef5f8ee52d9
title: Add EMI APIs to Custom Widgets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_visualize_widgets_element_custom_emi.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_visualize_widgets_element_custom_emi.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5382b5f7c43689c84dd8dbc891f6e7e628aeb733569502099c86386046e77a5d
description: Einstein Marketing Insights (EMI) is an insights discovery tool used to analyze a data set and uncover key highlights that affect your performance in a positive or negative manner. This tool enables you to become proactive with your marketing efforts. The EMI APIs allow you to pull your insight bots and insights into custom widgets.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Add EMI APIs to Custom Widgets

Einstein Marketing Insights (EMI) is an insights discovery tool used to analyze a data set and uncover key highlights that affect your performance in a positive or negative manner. This tool enables you to become proactive with your marketing efforts. The EMI APIs allow you to pull your insight bots and insights into custom widgets.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d18925e38">REQUIRED USER ROLE</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED USER ROLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d18925e38 ">To add EMI APIs to widgets </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18925e38 ">Admin and Power User</td>

          </tr>
        </tbody>
      </table>

There are three EMI APIs created for custom widgets: Get Bot Details, List Bots, and Get Bot Results.

1. In a custom widget, click the edit icon to open the **Custom Widget Editor** dialog panel.
2. In the snipped library, click **Javascript**.
3. At the bottom, click **Einstein Marketing Insights API**.
4. To add the API, click the plus **+** icon next to the API name.

- **Get Bot Details** — This API returns the bot parameters in JSON format. For example, bot name, types of analyses it runs, and its scheduling. When adding the snippet, insert the bot ID in the code so the query knows which bot information to pull. The bot ID can be found in the bot URL. Select the desired bot, then copy the ID from the URL.
    
    ![shows bot ID in URL](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/visualize/dato_viz_custom_widget_url.png)
- **List Bots** — This API returns a list of available bots and their general details in the current workspace in JSON format. For example, bot name, KPI, date, and the types of analyses it runs.
    
    Here is an example of JS code you can copy and paste to utilize the List Bots API:
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
    
    Note Be sure to change the bot id to the bot id you want to retrieve data for. This code snippet returns raw data. You can customize the code to create a visual display of your choice.
    
    ```
    DA.api.EMI.getBotsSummary({cb: (err, data) => { 
      var toPrint = "";
      data.bots.forEach((item, i) => {
        toPrint+= JSON.stringify(data.bots[i]) + "<br><br>"
      })
      
      document.getElementById("demo").innerHTML = toPrint;
    }});
    ```
- **Get Bot Results** — This API extracts the actual insights from a specific bot in JSON format. It includes data for each insight, such as the dimension and value of the insight, its performance, and its volume. Insert the bot ID that you want to populate. The bot ID appears in the URL.
    
    Here is an example of JS code you can copy and paste to utilize the Get Bot Results API:
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
    
    Note Be sure to change the bot id to the bot id you want to retrieve data for. This code snippet returns raw data. You can customize the code to create a visual display of your choice.
    
    ```
    DA.api.EMI.getInsightsByBotId({botId: 55149, cb: (err, data) => {
      var toPrint = "";
      data.insights.forEach((item, i) => {
        toPrint+= JSON.stringify(data.insights[i]) + "<br><br>"
      })
      
      document.getElementById("demo").innerHTML = toPrint;
    }});
    ```

If you want to populate several bots, dedicate each API call to a single bot by inserting the desired ID into each API.

Here’s a video about custom widgets: