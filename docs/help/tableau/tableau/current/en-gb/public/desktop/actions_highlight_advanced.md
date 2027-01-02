---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 923f8ee76be4a1936e35f5044e789ea02895aba82f43c573286fa1d8fc8f11c0
title: Create Advanced Highlight Actions
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/actions_highlight_advanced.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/actions_highlight_advanced.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cc740f0134116421face78ebe940d45a7c6def3862696e79269e0eefa78c6c8c
description: Create advanced highlight actions specifying source sheets, target sheets, and matching fields.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Create Advanced Highlight Actions

You can define more advanced highlight actions using the Actions dialog box. There you can specify source and target sheets and the fields you want to use for highlighting. Follow the steps below to create a highlight action.

1. On a worksheet select Worksheet > Actions. From a dashboard, select Dashboard > Actions.
2. In the Actions dialog box click the Add Action button and then select Highlight.
    
    ![Option to add a highlighter action.](/tableau/current/en-gb/public/desktop/en-gb/Img/highlightaction4.png)
3. Name the action to identify it in the Actions dialog box. Try to make the name descriptive, such as, _Highlight Products Shipped by Delivery Truck_. You can select variables from a drop-down list and use them in the name. Then they are filled in based on the values of the selected field.
4. Use the drop-down list to select the source sheet or data source. If you select a data source or a dashboard sheet, you can further select individual sheets within them.
    
    ![A dialog box displays options to add a highlight action.](/tableau/current/en-gb/public/desktop/en-gb/Img/highlightaction6.png)
5. Select how you want to trigger the action. You can select from the following options:
    
    - Hover - Rest the pointer over a mark in the view to run the action. This option works well for highlight and filter actions within a dashboard.
    - Select – Click a mark in the view to run the action. This option works well for all types of actions.
    - Menu - Right-click (control-click on Mac) a selected mark in the view and then select an option on the context menu. This option works well for filter and URL actions.
6. Select a target sheet. If you select a dashboard, you can further select individual sheets within the dashboard.
    
    ![Target sheets available to highlight.](/tableau/current/en-gb/public/desktop/en-gb/Img/highlightaction8.png)
7. Select the fields you want to use for highlighting. Select from the following options:
    
    - All Fields - Marks in the target sheet are highlighted when they match the marks selected in the source sheet. All fields are considered when determining a match.
    - Dates and Times \- Marks in the target sheet are highlighted when their date and time match those of the marks selected in the source sheet. The source and target worksheets can only have one date field each, however the date fields can have different names.
    - Selected Fields - Marks in the target sheet are highlighted based on select fields. For example, highlighting using the Ship Mode field will result in an action that highlights all marks in the target sheet that have the same ship mode as the selected mark in the source sheet.
8. When finished, click OK twice to close the dialog boxes and return to the view.

## See Also

[Highlight Actions](https://help.tableau.com/current/public/desktop/en-gb/actions_highlight.htm)

[Highlight Data Points in Context](https://help.tableau.com/current/public/desktop/en-gb/actions_highlight_highlighter.htm)