---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: af7292b097b7dd8eb9620979eab701f162b7fb734c5c03e15746c164af04d51f
title: Automatically Build Views with Ask Data
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/pro/desktop/ask_data.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-gb/ask_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 448738517ffa27b5116388a67b7ce4a26a4b8219a00acc60e1b37730a1bdd5fe
description: Important changes for Ask Data and Metrics
products:
  - Tableau Server
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Automatically Build Views with Ask Data

**Important changes for Ask Data and Metrics**

Tableau's Ask Data and Metrics features were retired in Tableau Cloud in February 2024 and in Tableau Server version 2024.2. With advances in natural language technologies, we're developing an improved interface that will make it easier to ask questions of your data and stay on top of changes. For more information, see [How Tableau AI and Tableau Pulse are reimagining the data experience.](https://www.tableau.com/en-gb/blog/tableau-pulse-and-tableau-gpt)

Ask Data lets you type a question in common language and instantly get a response right in Tableau. Answers come in the form of automatic data visualisations, with no need to manually drag and drop fields or understand the nuances of your data’s structure.

Ask Data lets you ask sophisticated questions naturally, with support for key analytical concepts such as time series and spatial analysis, and has an understanding of conversational phrases such as "last year" and "most popular."  
  
![Create a viz using Ask Data](/tableau/current/en-gb/pro/desktop/en-gb/Img/askdata_1.gif)  

## Navigating to Ask Data lenses

Before you can query a data source with Ask Data, [a Tableau author must first create a lens](https://help.tableau.com/current/pro/desktop/en-gb/ask_data_lenses.htm) that specifies the subset of data fields the lens uses.

In Tableau, here are all the places where you can access an Ask Data lens:

- On the All Lenses page at the top level of your Tableau Cloud or Tableau Server site.
    
    ![The Ad Campaigns and Shipping Analysis lenses for Ask Data.](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_all_lenses.png)
- On the Ask Data tab for a data source for which lenses have been created.
    
    ![The Super Store data source page displays with three connected lens options highlighted.](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_connected_lenses.png)
- In an Ask Data object on a dashboard.
    
    ![A dashboard with a map, a scatterplot and a customer ranking list.](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_in_dashboard.png)

## Ask Data from a lens page or dashboard object

### Navigate to a lens and learn more about its data

1. Navigate to a lens via the All Lenses page for your Tableau site, the Ask Data tab for a data source, or an Ask Data object on a dashboard.
2. (Optional) Under Recommended Visualisations, click an entry to quickly see visualisations the lens author has created for your organisation.
    
    If the recommendations don't address your current data analysis needs, [build a query](#Build) to create your own question.
3. In the Data pane on the left, briefly hover over each field to learn more about the data it contains.
    
    ![Viz with Country string highlighted in the side pane and Country details shown, including the number of unique country values and a list of country names.](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_tooltip.png)
    
    In a narrower dashboard object, the Data pane may be hidden, but you can see the same information by clicking the Fields drop-down menu.
    
    ![A dashboard with the Fields menu highlighted.](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_dashboard_fields.png)

### Build queries by entering text

1. Type in the box reading Search fields or values to create a visualisation.
    
    ![Search field for adding fields or values to a visualisation.](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_ask_textbox.png)
2. As you type, Ask Data searches data fields, functions and string values and displays results in a drop-down list. Click items in the list to add them to your current entry, shown above the search box. To automatically create a viz using the current entry, press Enter at any time.
    
    ![The Ask Data UI for search, with the autofill dropdown showing](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_entity_search.png)
    
    Modifying a query by searching for fields and analytical functions
    
    A. Current entry B. Current filters C. Search box D. Returned fields E. Returned analytical functions F. Returned field values

### Build queries by adding suggested phrases

Tableau will suggest phrases based on the most common queries asked in your lens and by others in your organisation. When you open your lens, you'll notice suggestions that will help you get quick answers to common questions.

You can add these suggestions to your query by clicking them. As you add phrases to your query, the suggestions dynamically update with more relevant phrases. The view automatically builds with each selection.  
  
![Create a viz using Ask Data](/tableau/current/en-gb/pro/desktop/en-gb/Img/askdata_2.gif)  

### Build queries by adding fields and filters

1. Click Add Field or Add Filter.
    
    ![The Ask Data Phrase Builder with the Add Field and Add Filter options highlighted.](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_click_phrasebuilder.png)
2. Click the desired field. (To narrow down a long list, first type in the Search Fields box.)
    
    ![The Ask Data Phrase Builder with the Sales measure selected for visualisation.](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_click_phrasebuilder_2.png)
3. Set any sub-options, such as aggregation type for a numeric field or grouping for string and date fields.
4. To add more fields or filters, click the plus sign.
    
    ![The Ask Data Phrase Builder with the plus icon highlighted.](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_click_phrasebuilder_3.png)

### See how elements of your query are applied

To see how elements of your query are applied, hover over them in the text box or the interpretation above it. Words that aren't used are greyed out, helping you rephrase your query in a way that’s clearer to Ask Data.

![Ask Data mapping.](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_mapping.gif)

## Rephrase your question

You can rephrase questions by clicking options, data fields and filters in the user interface.

### Change the viz type

If the default viz doesn't fully reveal your data, click the menu at upper right, and choose from these supported viz types:

- Bar Chart
- Gantt Bar
- Heat Map
- Histogram
- Line Chart
- Map
- Pie Chart
- Scatter
- Stacked Bar Chart
- Text Table
- Treemap

![A viz of a map of the United States displays average profit per city, and a dropdown menu is highlighted to show the following options for changing the viz type: map, bar chart, text table, stacked bar, heat map and treemap.](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_viz_change.png)

**Note:** To automatically create certain viz types, Ask Data sometimes adds fields such as "Number of Records" to your entries.

### Change fields, filters and displayed data

Ask Data gives you several ways to fine-tune how field values are displayed.

- To switch the fields used for the vertical and horizontal axes, click the Swap Axes button ![Swap Axes button.](/tableau/current/en-gb/pro/desktop/en-gb/Img/environ_swap.png) to the left of the viz selection menu:
    
    ![The swap axes icon.](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_swap_axes_context.png)
- To change a field, first click on it in your query entry, and then click the field name below. (To change fields used in difference calculations, see [Compare differences over time](#Compare).)
    
    ![The CO2 emissions measure is highlighted.](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_change_field.png)
- To change a field's aggregation or grouping type (for example, from average to sum), click on the field name in the text box, and then choose a different aggregation or grouping.
    
    ![Aggregation method selection options shown for sum, average or median with average selected.](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_aggtype_short.png)
- For categorical filters, click values (for example, "exclude United States" in the example below) to change specific values or enter wildcard parameters.
    
    ![Ask Data filter adjustment shown with a country value excluded.](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_adjust_filter.png)
- To adjust a numeric range, click words such as "high" or "cheap".
    
    ![Ask Data filter adjustment shown with the profit range adjustment options.](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_adjust_range.png)
- To delete a field or filter, hover over it and click the X.

### Adjust date filters

To adjust a date filter, click words such as "last" or "previous". Then click one of the following:

- Specific Dates to enter a specific time period or date value
- Relative Dates to show a date range relative to the present day
- Range of Dates to enter specific start and end points

Specific Dates offers some unique options in the Date Detail menu:

- Time Period options show a single continuous date range
- Date Value options show ranges that can repeat in multiple time periods. For example, to see combined sales performance for Q1 across multiple years, under Date Value, you would choose Quarters.

![A date filter dialog for specific dates. ](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_specific_date.png)

## Compare differences over time

Ask Data lets you compare time periods with phrases such as "year over year" or "quarter over quarter". The results appear as difference or percentage difference table calculations in workbooks you save from Ask Data.

![Line chart showing year-over-year difference in the sum of sales over order date, with year-over-year difference highlighted.](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_yoy.png)

In the text box, click a difference calculation to choose other fields, aggregation methods and time periods.

![A dialog box shows options for calculating the difference in average sales over order date or ship date.](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_yoy_revise.png)

## Apply simple calculations

Ask Data supports simple calculations between two measures, which you can apply using these symbols:

+ sums the measures

\- produces the difference between them

\* multiplies

/ divides

In workbooks you save from Ask Data, these calculations don't become calculated fields but instead ad hoc calculations on the Columns, Rows or Marks shelves. For more information, see [Ad-Hoc Calculations](https://help.tableau.com/current/pro/desktop/en-gb/calculations_calculatedfields_adhoc.htm).

![A viz with the Ask Data calculations option highlighted showing an equation where the sum of profit is divided by the sum of sales.](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_calculations.png)

## Add sheets with other vizzes

To quickly create multiple different vizzes from a lens, add sheets in Ask Data.

At the bottom of the web page, do any of the following:

- Click the Add Sheet icon to the right of named sheets.
    
    ![Sheet tabs labelled Sheet 1 and Sheet 2, with a button to add a new sheet.](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_sheets.png)
- Right-click a sheet name, and choose either Duplicate or Delete.
    
    (To rename sheets from Ask Data, you need to save them in a new workbook.)

## Share Ask Data vizzes via email, Slack, or a link

You can quickly share Ask Data vizzes with anyone who has access to a lens.

1. In the upper right corner of the browser, click on the Share icon.
    
    ![Share icon](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_link.png)
2. Do either of the following:

- To share the viz via email or Slack, enter specific usernames in the text box. (Email and Slack integration must previously be configured by your Tableau administrator.)
- To copy a URL, you can paste into custom emails and other messages, click Copy Link.

**Tip:** To find your Slack notifications, read [Receive Notifications, Search and Share Using the Tableau App for Slack](https://help.tableau.com/current/pro/desktop/en-gb/slack_tableau.htm).

## Send feedback to the lens owner

If you have questions about the structure of a lens or how best to use it with Ask Data, you can send feedback directly to the author. (This option is enabled by default, but lens authors may disable it.)

1. To the left of the query box for Ask Data, click the Ask Data tips icon.
    
    ![Hovered over information icon showing the Ask Data tips tooltip.](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_tips_button.png)
2. At the bottom of the tips dialog, click Contact the Lens Author.

## Tips for successful queries

As you structure questions for Ask Data, apply these tips to get better results.

- **Use keywords** – For example, instead of "I want to see all the countries that these airports are in", try "by airport and country".
- **Use exact wording for field names and values** – For example, if your lens includes Airport Code, Airport Name, and Airport Region fields, specify those by name.
- **See a ranked list** – Ask Data maps terms such as "best" and "worst" to Top 1 and Bottom 1, respectively. If you want to see broader rankings, use "high" and "low" instead. For example, enter "houses with low sale prices".
- **Query table calculations** – In query expressions for table calculation fields, note that you can't filter, limit or include "year over year difference".
- **Surround unusually long values with quotation marks** – To analyse long field values that contain line returns, tabs or more than ten words, surround them with quotation marks. To improve performance, Ask Data doesn't index fields of that length, or anything beyond the first 200,000 unique field values.

## Other articles in this section