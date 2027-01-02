---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6c98f8ec66af11a79c6cc2e2326a9d0f141ecc7af1442e3e76f09870ca727b6a
title: Explore Predictions in Tableau with the Einstein Discovery Dashboard Extension
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/einstein_discovery_dashboard_extension.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/einstein_discovery_dashboard_extension.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 34a4880de4685cef091bd223c57a478288af2d8ee63d787d4a30148d7837a6d9
description: Surface real-time Einstein Discovery predictions in dashboards with the dashboard extension.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Explore Predictions in Tableau with the Einstein Discovery Dashboard Extension

Use the Einstein Discovery dashboard extension to surface real-time predictions in Tableau. The dashboard extension generates predictions interactively, on-demand, using an Einstein Discovery predictive model on source data in your Tableau workbook.

![An example of a dashboard with predictions from Einstein Discovery](/tableau/current/en-us/pro/desktop/en-us/Img/EDpredictions_dashext_intro.gif)

Click marks in the dashboard to see dynamic predictions, key drivers, and possible ways to improve predictions based on an Einstein Discovery predictive model  
  

Dashboard authors can configure the dashboard extension to run predictions on aggregated data in a worksheet, as demonstrated in the image above, or use parameters to let dashboard users explore "what-if" scenarios based on a single set of input values.

For information on how to add the Einstein Discovery dashboard extension, see [Add and configure the Einstein Discovery dashboard extension](#Add) in this topic. Also see [Requirements for access](https://help.tableau.com/current/pro/desktop/en-us/einstein_discovery_predictions.htm#Requirem).  
  

![Add and configure the Einstein Discovery dashboard extension.](/tableau/current/en-us/pro/desktop/en-us/Img/EDpredictions_dashext_intro_parameters.gif)

Select inputs in parameters to see how those values might affect predictions

For more information about Einstein Discovery, see [Introduction to Einstein Discovery](https://help.salesforce.com/s/articleView?id=sf.bi_edd_about.htm&type=5), and [Enhanced Analytics with Einstein Discovery](https://help.salesforce.com/s/articleView?id=sf.bi_edd_about_analytics.htm&type=5) in Salesforce help. You can also expand your knowledge with the [Gain Insight with Einstein Discovery](https://trailhead.salesforce.com/en/content/learn/trails/wave_analytics_einstein_discovery) trail in [Trailhead](https://trailhead.salesforce.com/en/home).

**Note**: Einstein Discovery in Tableau is powered by [salesforce.com](https://www.salesforce.com/). Consult your agreement with [salesforce.com](https://www.salesforce.com/) for applicable terms.

## Use the Einstein Discovery dashboard extension

To explore predictions in a dashboard that uses the Einstein Discovery dashboard extension, select different marks or parameter values in the view. Predictions update based on the data in your selection.

You might need to sign into the Salesforce org account that has access to the prediction definition used by the dashboard extension.

In Tableau Desktop, you will need to sign in to your Salesforce account every time you use the Einstein Discovery dashboard extension. If Salesforce signs you out of your session automatically, you may need to reload the dashboard extension (click the drop-down arrow on the Extension object and then select **Reload**).

In Tableau Cloud and Tableau Server, you should need to sign in only once if your credentials are being saved with your Tableau account settings.

For related information, see [Use Dashboard Extensions](https://help.tableau.com/current/online/en-us/dashboard_extensions.htm) in Tableau help.

### How to read Einstein Discovery predictions

The dashboard extension has three sections:

- **Prediction**—The predicted outcome
- **Top Predictors**: Conditions that affect the predicted outcome
- **How To Improve This**: Suggested actions to take to improve the predicted outcome

  
![A bar chart that displays the number of orders by transporter service level, with Einstein Discovery predictions for the data highlighted.](/tableau/current/en-us/pro/desktop/en-us/Img/EDpredictions_explained_lg.png)

  

<table class="table--plain">
                    <colgroup><col style="width: 33%;">
                    <col style="width: 33%;">
                    <col style="width: 33%;">
                    </colgroup><thead>
                        <tr>
                            <th>Section</th>
                            <th>Description</th>
                            <th>Example</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>
                                <p><b>Prediction</b>
                                </p>
                                <p>The prediction reflects the goal of the use case.</p>
                            </td>
                            <td>
                                <p>The goal is to either maximize or minimize the outcome. For example, your goal can be to minimize shipping time or to maximize the average sales revenue per shipment.</p>
                            </td>
                            <td>
                                <p>
                                    <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/EDpredictions_outcome.png" alt="Einstein DIscovery prediction showing a 74% likelihood of on-time delivery for 165 selected rows in a viz.">
                                </p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><b>Top Predictors</b>
                                </p>
                                <p>Conditions that most significantly affect the predicted outcome, in decreasing order of magnitude.
</p>
                            </td>
                            <td>
                                <p>A <b>condition</b> is a data value associated with a field.</p>
                                <p>A <b>predictor</b> consists of one or two conditions. If two conditions are shown, they are joined by <i>and</i> to represent the intersection of those conditions.</p>
                                <p>Green (arrow up) indicates that the predictor improves the predicted outcome.</p>
                                <p>Red (arrow down) indicates that the predictor worsens the predicted outcome.</p>
                            </td>
                            <td>
                                <p>
                                    <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/EDpredictions_tp.png" alt="Top Predictors list provided by Einstein Discovery.">
                                </p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p><b>How To Improve This</b>
                                </p>
                                <p>Suggested actions the user can take to improve the predicted outcome.</p>
                            </td>
                            <td>
                                <p>Improvements are associated with factors over which users can possibly control, such as the shipping method or a subscriber’s membership level.</p>
                            </td>
                            <td>
                                <p>
                                    <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/EDpredictions_actions.png" alt="List of suggested actions under the heading &quot;How To Improve This&quot;.">
                                </p>
                            </td>
                        </tr>
                    </tbody>
                </table>

  

## Add and configure the Einstein Discovery dashboard extension

To configure and use the Einstein Discovery dashboard extension in Tableau, you will need:

- Access to a Salesforce org and Tableau Desktop, Tableau Server, or Tableau Cloud.
- An Einstein Discovery prediction definition that is deployed in Salesforce.
- Source data in Tableau with fields that match the model fields required by the Einstein Discovery prediction definition.
- A worksheet in Tableau that contains the source data for the prediction.
- Additional worksheets that can be used as filters in the dashboard.
- The Einstein Discovery dashboard extension in a dashboard.

To configure and use Einstein Discovery predictions in Tableau, you and anyone who will be viewing predictions in a Tableau workbook will need certain licenses, access, and permissions in Salesforce and Tableau. For more information, see [Requirements for access](https://help.tableau.com/current/pro/desktop/en-us/einstein_discovery_predictions.htm#Requirem).

### Prepare the model and the workbook

1. Build and deploy the Einstein Discovery prediction definition that you want to use. You can also use a prediction definition that someone else has built and deployed. For more information, see [Build, Deploy, and Manage Models](https://help.salesforce.com/articleView?id=sf.bi_edd_model_about.htm&type=5) in Salesforce help.
2. Create a Tableau workbook that uses a data source with fields that can be mapped to all model fields required by the Einstein Discovery prediction definition.
3. Create a worksheet that contains the source data for the dashboard extension.  
      
    This source data must include all of the fields required by the Einstein Discovery prediction definition to predict an outcome. Also, the source data must match the granularity that the Einstein Discovery prediction definition expects. For example, if the prediction definition expects sales per individual order, then your Tableau data must include fields at the level of detail of individual orders.  
      
    - **Worksheets** support predictions for multiple rows of data (bulk predictions). The worksheet can contain the necessary fields in the Rows or Columns shelves, or on Marks card properties. The worksheet will not be visible in the dashboard; a simple view will suffice. For example, you could create a text table.  
          
        ![Table showing source data for product delivery.](/tableau/current/en-us/pro/desktop/en-us/Img/EDpredictions_sourcedata_texttable.png)  
          
        Or a basic bar chart.  
          
        ![A blank chart with a horizontal axis labeled “Annual contract quantity”](/tableau/current/en-us/pro/desktop/en-us/Img/EDpredictions_sourcedata_barchart.png)  
          
        The worksheet used as source data for the model cannot exceed 50,000 rows of data. Fields in the view can't be Measure Names or Measure Values.
    - **Parameters** support single-row predictions. To set up the worksheet, show the parameters in the view. You don't need to add fields to the view for this worksheet. For example:  
          
        ![Example showing parameters set up for source data in a worksheet.](/tableau/current/en-us/pro/desktop/en-us/Img/EDpredictions_paramters.png)
4. Create one or more worksheets with visualizations that you can set to **Use as Filter** in the dashboard.  
      
    The visualization can use a subset of the fields used by the model. Clicking marks in these views in the dashboard will refresh the predictions in the dashboard extension.
5. Create the dashboard. In the **Objects** section, click **Floating**. From the **Sheets** section, drag the source data worksheet to the canvas. Resize and hide that sheet so users won't see it in the dashboard. Also drag one or more sheets to the canvas to serve as filters in the dashboard.  
      
    ![Example of dashboard being created with multiple sheets.](/tableau/current/en-us/pro/desktop/en-us/Img/EDpredictions_dashbrd_sheets.png)  
      
    In the Sheet object menu, set at least one worksheet with a visualization to **Use as Filter**.
    
    ![A bar chart shows the on-time performance of various suppliers, with the Use as Filter option highlighted.](/tableau/current/en-us/pro/desktop/en-us/Img/EDpredictions_useasfilter.png)

### Configure the extension

1. From the **Objects** section, select **Floating**, and then drag the **Extension** object to the dashboard canvas. In the Tableau Exchange, select **Einstein Discovery**.  
      
    Sign in to your Salesforce account. After you sign in, a web page opens asking if you want to allow your Salesforce account to access Tableau. Click **Allow** to continue, and then close the resulting tab in your browser.  
      
    On Tableau Desktop, you will need to sign in to your Salesforce account every time you use the Einstein Discovery dashboard extension. If Salesforce signs you out of your session automatically, you may need to reload the dashboard extension (click the drop-down arrow on the Extension object and then select **Reload**). This time-out setting is configurable. For more information, see [Edit Session Settings in Profiles](https://help.salesforce.com/articleView?id=sf.users_profiles_session.htm&type=5) in Salesforce help.  
      
    In Tableau Cloud and Tableau Server, you should need to sign in only once if your credentials are being saved with your Tableau account settings.
2. Configure the dashboard extension.  
      
    For **Prediction Definition**, click _Search Predictions_ and then select the name of a prediction model deployed in Salesforce.  
      
    Select **Worksheet** or **Parameters** to be the source data for the predictions. Worksheet provides predictions based on a selected mark with aggregated values. Parameters supports interactive, “what if” predictive analysis on a single set of input values.  
      
    For **Worksheet**, click **Select an Option**, and then select the name of the worksheet with the source data. For **Parameters**, no other setting is needed.  
      
    ![Form for choosing prediction definitions and data sources.](/tableau/current/en-us/pro/desktop/en-us/Img/EDpredictions_settings1.png)  
      
    Click **Proceed**.
3. Map the fields from the model to the fields in the worksheet. The extension will automatically map fields based on names when possible.  
      
    To add or change mappings, click in the search box next to a prediction field and select a name from the list of available worksheet fields or parameters.  
      
    ![Add or change mappings by clicking in the search box next to a prediction field and selecting a name from the list of available worksheet fields or parameters.](/tableau/current/en-us/pro/desktop/en-us/Img/EDpredictions_dashext_settings2.gif)  
      
    You must map all of the fields to continue to the next set of configuration settings. If you don't see a matching field listed, [try these troubleshooting steps](#Troubleshooting).  
      
    Click **Next** to continue.
4. Select options for how predictions are displayed.  
      
    ![A form to configure prediction settings.](/tableau/current/en-us/pro/desktop/en-us/Img/EDpredictions_settings3.png)  
      
    **Prediction Label**: Click the field and type a label that represents the outcome that you are predicting, for example, _Likelihood of On Time Delivery_. The deployed model name is displayed by default.  
      
    **Prediction Score Unit**: Type a symbol or text that indicates the unit for the prediction score. For example, %. If the unit should be displayed before the score, select **Unit precedes score**. For example, a currency symbol (such as $) would precede a currency amount.  
      
    **Aggregation**: Specify how you want to aggregate the selected records (**Average**, **Median**, or **Sum**) in the source data worksheet. Tableau aggregates your selected data into a single set of values, which it submits to the Einstein Discovery prediction definition as input. The granularity must match the granularity expected for the model.  
      
    **Top predictors**: Specify whether to display top predictors that impact the prediction. You can also specify the number of top predictors displayed, and whether the impact values are displayed next to each predictor.  
      
    **Top improvements**: Specify whether to display information on ways to improve the probability of the predicted outcome. You can also specify the number of improvements displayed, and whether the impact values are displayed next to each improvement. For **Improvement threshold percentage**, specify a percentage number (0-99) to display improvements only if they improve the prediction by that percentage.  
      
    **Show prediction warnings**: Specify whether to show warnings about the predictive model, such as missing values in required fields or out-of-bounds values.  
      
    Consider showing everything to start with and then fine tuning what you end up sharing with your dashboard audience.
5. Click **Done**. Tableau submits the data immediately to the target Einstein Discovery prediction definition, and then displays the result.
6. In the dashboard, make sure at least one worksheet is set to **Use as Filter**. Every worksheet in the dashboard that is set to **Use as Filter** will drive the extension to update the predictions based on the current selection.

Test your dashboard by clicking and selecting different marks and areas in the dashboard (or by selecting different parameter values) to see what outcome Einstein Discovery predicts for that subset of the data.

![The Dashboard displays dynamic predictions, key drivers, and possible ways to improve predictions based on an Einstein Discovery predictive model.](/tableau/current/en-us/pro/desktop/en-us/Img/EDpredictions_dashext_intro.gif)

Save the workbook in Tableau Cloud or Tableau Server. Or, publish the dashboard from Tableau Desktop to your Tableau Cloud or Tableau Server site to share it with more people. Explorers and Viewers with access to the same Salesforce org and an Einstein Discovery in Tableau license, a Tableau CRM Plus license, or an Einstein Predictions license will be able to use the extension.

## Troubleshoot field mapping

If a field you are expecting to use is not in the list of available fields, you might need to check the data type for the field in Tableau.

Einstein Discovery and Tableau do not always recognize dimensions, measures, and data types in the same way, so you might have to change the data type and role (dimension or measure) in the Data pane of the worksheet to match how Einstein Discovery interprets the field.

1. Close the **Extension: Einstein Discovery** window.
2. Go to the source data worksheet. In the Data pane, change the data type and role of a problematic field in Tableau to match the Einstein Discovery field data type and role in the mapping settings. After you change the data type or role, you will need to replace incorrect fields in the view with the updated fields from the Data pane.
3. In the dashboard, click the drop-down menu for the extension, and then select **Configure**. Proceed to the field mapping settings and select the fields from the list.
4. If you still don't see the fields you expect in the list, go back to the source data worksheet. Remove the fields that are missing for mapping from the Marks card, or the Rows, or Columns shelves.  
      
    Next, drag the missing fields from the Data pane to Tooltip on the Marks card.
5. Repeat Step 3 to select the fields for mapping.