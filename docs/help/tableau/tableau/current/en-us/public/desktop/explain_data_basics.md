---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3b0acca059d6da3e3105b95f612fa9a8a365911718b5eff33a7b6cf5d8383081
title: Get Started with Explain Data
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/explain_data_basics.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/explain_data_basics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b63a071d444690120b21fbb3da5eb989cd9aae6b03994e5fcba620357cab397a
description: Get started running Explain Data on a dashboard, sheet, or mark.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Get Started with Explain Data

Use Explain Data in your flow of analysis as you are exploring the marks in a viz. Explain Data runs automatically when the Data Guide pane is open and updates based on the current selection (dashboard, sheet, or mark).

<table style="margin-left: 0; margin-right: auto; width: 100%">
                    <colgroup><col style="width: 350px;">
                    <col style="width: 350px;">
                    </colgroup><tbody>
                        <tr>
                            <td class="table--plain">
                                <p style="font-weight: bold;">Use Explain Data</p>
                                <ul>
                                    <li><a href="#RunExD" class="xref">Run Explain Data on a dashboard, sheet, or mark</a>
                                    </li>
                                    <li><a href="#Drill" class="xref">Drill into explanations</a>
                                    </li>
                                    <li><a href="#ViewFields" class="xref">View analyzed fields</a>
                                    </li>
                                    <li><a href="#TermsToKnow" class="xref">Terms and concepts in explanations</a>
                                    </li>
                                    <li><a href="https://help.tableau.com/current/public/desktop/en-us/explain_data_explanation_types.htm">Explanation Types</a>
                                    </li>
                                </ul>
                            </td>
                            <td class="table--plain">
                                <p style="font-weight: bold;">Author Workbooks and Control Access</p>
                                <ul>
                                    <li><a href="https://help.tableau.com/current/public/desktop/en-us/explain_data_requirements.htm" target="_blank">Requirements and Considerations for Using Explain Data</a>
                                    </li>
                                    <li><a href="https://help.tableau.com/current/public/desktop/en-us/explain_data_control_access.htm" target="_blank">Change Explain Data Settings (Authors-only)</a>
                                    </li>
                                    <li><a href="https://help.tableau.com/current/public/desktop/en-us/explain_data_control_access.htm" class="xref">Control Access to Explain Data</a>
                                    </li>
                                    <li><a href="https://help.tableau.com/current/public/desktop/en-us/explain_data_enable.htm" class="xref">Disable or Enable Explain Data for a Site</a>
                                    </li>
                                    <li><a href="https://help.tableau.com/current/public/desktop/en-us/explain_data_explained.htm" class="xref">How Explain Data Works</a>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                    </tbody>
                </table>

## Run Explain Data on a dashboard, sheet, or mark

These are the basic steps to run Explain Data in Tableau Desktop, Tableau Cloud, and Tableau Server:

1. Open a dashboard or sheet in a workbook.
2. In the view toolbar, select Data Guide ![Data Guide icon](/tableau/current/en-us/public/desktop/en-us/Img/data_guide_icon.png) to open the Data Guide pane.
3. If you open a dashboard, Explain Data will analyze it for outliers.  
      
    ![Detected Outliers showing in the Data Guide for a dashboard](/tableau/current/en-us/public/desktop/en-us/Img/explaindata_dg_dashboard.png)  
      
    If you select a sheet in the dashboard, Explain Data analyzes the marks in that sheet for outliers.  
      
    ![Explain Data detailed explanation for a selected sheet.](/tableau/current/en-us/public/desktop/en-us/Img/explaindata_dg_sheet.png)  
      
    If you select a mark in the dashboard, Explain Data specifically analyzes that mark for explanations.  
      
    ![Explain Data detailed explanation for a selected mark.](/tableau/current/en-us/public/desktop/en-us/Img/explaindata_dg_mark.png)  
      
    The marks that are being explained are highlighted in the viz as you select corresponding explanations.

Optionally, you can select a mark in a viz, hover the cursor over the mark. In the tooltip menu, select **Data Guide** ![Data Guide icon](/tableau/current/en-us/public/desktop/en-us/Img/data_guide_icon.png).  
  
![Image of mark tooltip with Data Guide icon selected](/tableau/current/en-us/public/desktop/en-us/Img/explaindata_tooltip_dg2.png)

In Tableau Public, select the lightbulb in the tooltip menu to run Explain Data.  
  
![Click the lightbulb icon in a mark tooltip menu to run Explain Data.](/tableau/current/en-us/public/desktop/en-us/Img/explaindata_tooltip_button.png)  
  
Possible explanations for the value of the analyzed mark are displayed in the Data Guide pane. Select different explanation names to expand the details and start exploring.

### Explain Data permissions required for seeing explanations

If you see Detected Outliers with a note to contact the owner of the viz, it is because you need permission to see these types of explanations. Select the owner name to go to their Tableau content page with their email address. Contact the owner to ask them to give you Explain Data permissions for the workbook or view.

If you are the owner of the workbook, for more information on setting permissions, see [Control who can use Explain Data and what they can see](https://help.tableau.com/current/public/desktop/en-us/explain_data_control_access.htm#Control).

### Tips for using Explain Data

- Multiple marks can't be selected for comparison with each other.
- The view must contain marks that are aggregated using SUM, AVG, COUNT, COUNTD, or AGG (a calculated field).
- When Explain Data cannot analyze the type of mark selected, a message is displayed to indicate why. For more information, see [Situations where Explain Data is not available](https://help.tableau.com/current/public/desktop/en-us/explain_data_requirements.htm#NotAvailable).
- The data you analyze must be drawn from a single, primary data source. Explain Data does not work with blended or cube data sources.
- For information on what characteristics make a data source more interesting for use with Explain Data, see [Requirements and Considerations for Using Explain Data](https://help.tableau.com/current/public/desktop/en-us/explain_data_requirements.htm).

## Drill into explanations

1. In the Data Guide pane, select an explanation name to see more details.
    
    Select an explanation to expand or contract its details.
2. Scroll to see more explanation details.
3. Hover over charts in the explanations to see details on different data points. Select the Open ![Open View icon.](/tableau/current/en-us/public/desktop/en-us/Img/explaindata_openviewicon.png) icon to see a larger version of the visualization.
    
    Creators or Explorers who open the view for editing can select the Open ![Open View icon.](/tableau/current/en-us/public/desktop/en-us/Img/explaindata_openviewicon.png) icon to open the visualization as a new worksheet and explore the data further.
    
    **Note**: Creators and Explorers who have editing permissions can also control Explain Data Settings. For more information, see [Control Access to Explain Data](https://help.tableau.com/current/public/desktop/en-us/explain_data_control_access.htm).
4. Hover over a Help icon ![Explain Data Help icon.](/tableau/current/en-us/public/desktop/en-us/Img/explaindata_helpicon.png) to see tooltip help for an explanation. Select the Help icon ![Explain Data Help icon.](/tableau/current/en-us/public/desktop/en-us/Img/explaindata_helpicon.png) to keep the tooltip open. Select a **Learn More** link to open the related help topic.

## View analyzed fields

1. [Run Explain Data on a dashboard, sheet, or mark](#RunExD).
2. In the Data Guide pane, under **Explore underlying values for**, select a target measure name.  
    ![Explain Data details about an analyzed mark, with text highlighted that describes a higher than expected trip distance sum value of 8,800.](/tableau/current/en-us/public/desktop/en-us/Img/explaindata_viewfields1.png)
3. Select the _number-of-fields_ link at the bottom of the pane.  
    ![Explain Data details about an analyzed mark, with text highlighted that reads "14 of 23 fields".](/tableau/current/en-us/public/desktop/en-us/Img/explaindata_viewfields2.png)

Authors have the option to open Explain Data Settings to control which fields are included in the analysis. For more information, see [Change fields used for statistical analysis](https://help.tableau.com/current/public/desktop/en-us/explain_data_lm_status.htm#IncludeExcludeFields).

## Terms and concepts in explanations

The following terms and concepts appear frequently in explanations. You may find it helpful to become acquainted with their meaning in the context of using Explain Data.

What is a mark?

A mark is a selectable data point that summarizes some underlying record values in your data. A mark can be made of a single record or multiple records aggregated together. Marks in Tableau can be displayed in many different ways such as lines, shapes, bars, and cell text.

Tableau gets the records that make up the mark based on the intersection of the fields in the view.

The **analyzed mark** refers to a mark in a dashboard or sheet that was analyzed by Explain Data.

For more information on marks, see [Marks](https://help.tableau.com/current/pro/desktop/en-us/view_parts.htm#Marks).

What does expected mean?

The expected value for a mark is the median value in the expected range of values in the underlying data in your viz. The expected range is the range of values between the 15th and 85th percentile that the statistical model predicts for the analyzed mark. Tableau determines the expected range each time it runs a statistical analysis on a selected mark.

If an expected value summary says the mark is _lower than expected_ or _higher than expected_, it means the aggregated mark value is outside the range of values that a statistical model is predicting for the mark. If an expected value summary says the mark is _slightly lower_ or _slightly higher_ than expected or _within the range of natural variation_, it means the aggregated mark value is within the range of predicted mark values, but is lower or higher than the median.

For more information, see [What is an expected range?](https://help.tableau.com/current/pro/desktop/en-us/explain_data_explained.htm#ExpectedRangeLM)

What are dimensions and measures?

Each column name in a database is a field. For example, Product Name and Sales are each fields. In Tableau, fields like Product Name that categorize data are called dimensions; fields with quantifiable data like Sales are called measures. Tableau aggregates measures by default when you drag them into a view.

Some explanations describe how the underlying record values and the aggregations of those values may be contributing to the value of the analyzed mark. Other explanations may mention the distribution of values across a dimension for the analyzed mark.

When you run Explain Data on mark, the analysis considers dimensions and measures in the data source that aren't represented in the view. These fields are referred to as unvisualized dimensions and unvisualized measures.

For more information on dimensions and measures, see [Dimensions and Measures](https://help.tableau.com/current/pro/desktop/en-us/datafields_typesandroles.htm).

What is an aggregate or aggregation?

An aggregate is a value that is a summary or total. Tableau automatically applies aggregations such as SUM or AVG whenever you drag a measure onto Rows, Columns, a Marks card option, or the view. For example, measures are displayed as SUM(Sales) or AVG(Sales) to indicate how the measure is being aggregated.

To use Explain Data, your visualization must use a measure that is aggregated with SUM, AVG, COUNT, COUNTD, or AGG.

For more information about aggregation, see [Data Aggregation in Tableau](https://help.tableau.com/current/pro/desktop/en-us/calculations_aggregation.htm).

What is a record value?

A record is a row in a database table. A row contains values that correspond to each field. In this example, Category, Product Name, and Sales are fields (or columns). Furniture, Floor Lamp, and $96 are the values.

<table class="table--plain" style="width: 360px"><colgroup><col style="width: 120px;"> <col style="width: 120px;"> <col style="width: 120px;"></colgroup><tbody><tr><td style="font-weight: bold;">Category</td><td style="font-weight: bold;">Product Name</td><td style="font-weight: bold;">Sales</td></tr><tr><td>Furniture</td><td>Floor Lamp</td><td>$96.00</td></tr></tbody></table>

What is a distribution?

A distribution is a list of all the possible values (or intervals) of the data. It also indicates how often each value occurs (frequency of occurrence).