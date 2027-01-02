---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 69ab4869102e035fde6af9cc89af13329311aece059d442765378a91b7885eab
title: Optimise Data for Ask Data
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/ask_data_optimize.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/ask_data_optimize.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 44bc7cf1e261173f484a3e568fe06a1f7c98e4b713beaa55ec1885a7373725d9
description: Important changes for Ask Data and Metrics
products:
  - Tableau Server
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Optimise Data for Ask Data

**Important changes for Ask Data and Metrics**

Tableau's Ask Data and Metrics features were retired in Tableau Cloud in February 2024 and in Tableau Server version 2024.2. With advances in natural language technologies, we're developing an improved interface that will make it easier to ask questions of your data and stay on top of changes. For more information, see [How Tableau AI and Tableau Pulse are reimagining the data experience.](https://www.tableau.com/en-gb/blog/tableau-pulse-and-tableau-gpt)

If you manage and publish data sources, here are some tips to help make users of Ask Data more successful. By spending a little extra time on this process, you'll open up data analysis to a wider range of people at your organisation, helping them independently answer questions and gain deeper insights.

## Optimise data in Ask Data

In the Data pane on the left of the Ask Data interface, data source owners can add synonyms for fields and exclude irrelevant values.

### Changing settings at the data source or lens level

When changing settings in the Data pane for Ask Data, pay close attention to whether you're at the data source or lens level. (For more information, see [Create Lenses that Focus Ask Data for Specific Audiences](https://help.tableau.com/current/pro/desktop/en-gb/ask_data_lenses.htm).)

- At the data source level, you'll see the cylindrical data source icon in the upper left corner. Here, changes you make in the Data pane will apply by default to all subsequently created lenses.
    
    **Note:** For extracts, two cylinders will appear.
    
    ![Super Store dashboard with the data source icon highlighted.](/tableau/current/en-gb/server-linux/en-gb/Img/ask_data_edit_data_source.png)
- For an individual lens, you'll see the quotation icon in the upper left corner. Here, changes you make in the Data pane will apply to this lens alone.
    
    ![Super Store dashboard with the data lens icon highlighted.](/tableau/current/en-gb/server-linux/en-gb/Img/ask_data_edit_data_lens.png)

### Add synonyms for field names and values

People may not use the same terminology found in your data source, so data source owners and Tableau administrators can [add synonyms for specific data field names and values](https://help.tableau.com/current/pro/desktop/en-gb/ask_data_synonyms.htm). Synonyms you enter are available throughout your organisation, making data analysis quicker and easier for everyone.

### Exclude values of specific fields from search results

To improve the usability of search results in Ask Data, you can exclude the values of specific fields from indexing. Though Ask Data doesn't add non-indexed values to search results, the values still appear in visualisation results when relevant. For example, if you don't index values from a "Product" field because they add unnecessary detail to search results, Ask Data can still display values such as "iPhone 12" in resulting data visualisations. And users can manually add non-indexed values to queries by surrounding them with quotation marks (for example, “Sales for Product containing “‘iPhone 12’”).

**Note:** This field-level setting is ignored if [the value indexing setting for the data source](https://help.tableau.com/current/pro/desktop/en-gb/ask_data_enable.htm#Indexing) is set to Disabled. Field names and related synonyms are always indexed.

1. Go to the Ask Data tab for a data source or individual lens.
2. Hover over a data source field at left, and click the Edit Field Details icon (the pencil).
    
    ![A list of fields with the edit icon next to one value.](/tableau/current/en-gb/server-linux/en-gb/Img/ask_data_synonyms.png)
3. Deselect Index field values.

Either click the text box that appears to reindex the data source now, or let it reindex based on its regular indexing schedule.

## Optimise data sources

To create the best experience for Ask Data users, optimise the original data source.

**Note:** Ask Data doesn't support multidimensional cube data sources, or non-relational data sources like Google Analytics, or data sources with a virtual connection.

### Optimise indexing for Ask Data

Data source owners can change how often field values are indexed for Ask Data, optimising system performance.

1. At the top of a data source page, click the Details icon:
    
    ![World Indicators data source name displays with the information icon highlighted.](/tableau/current/en-gb/server-linux/en-gb/Img/ask_data_datasource_details.png)
2. In the Ask Data section, click Edit.
3. Choose an indexing option for field values:
    
    - Automatic checks for changes every 24 hours and analyses the data source if it is live, has had an extract refreshed, or has been republished. Choose this option for a data source frequently used with Ask Data, so it will be ready before users query it.
    - Manual analyses the data source only when Tableau creators manually trigger indexing on the data source page. Choose this option if the data source changes frequently but users query it with Ask Data only occasionally.
        
        To trigger manual indexing, go to the data source page, click the circled “i” in the Data pane at left, and then click Reindex Data Source.
        
        ![The Data Indexed section shows the date and time the data was last indexed and provides a button to reindex the data source.](/tableau/current/en-gb/server-linux/en-gb/Img/ask_data_reindex.png)
    - Disabled analyses only field names, not values.
4. Click Save

### Use data extracts for faster performance

For improved performance and support for large data sets, use Ask Data with published extracts rather than live data sources. For more information, see [Create an extract](https://help.tableau.com/current/pro/desktop/en-gb/extracting_data.htm).

### Ensure that users can access the data source

To use Ask Data, users must have permission to connect to the individual data source. If a data source has row-level permissions, those permissions also apply to Ask Data, which won’t recognise secure values or make related statistical recommendations.

### Be aware of unsupported data source features

Ask Data supports all Tableau data source features except the following. If your data source contains these, Ask Data users won't be able to query related fields.

- Sets
- Combined fields
- Parameters

### Anticipate user questions

Anticipate the kinds of questions your users will ask, and then optimise your data source for those questions using these techniques:

- Clean and shape data [in Tableau Prep](https://help.tableau.com/current/prep/en-gb/prep_clean.htm) or a similar tool.
- [Join data](https://help.tableau.com/current/pro/desktop/en-gb/joining_tables.htm) to include all fields users may have questions about in one table, improving performance.
- Add [calculated fields](https://help.tableau.com/current/pro/desktop/en-gb/calculations_calculatedfields.htm) that answer common user questions.
- Create [bins with appropriate sizes](https://help.tableau.com/current/pro/desktop/en-gb/calculations_bins.htm) for quantitative variables that users are likely to want to see as a histogram or another binned form.

### Simplify the data

To make data easier to understand by both users and Ask Data, simplify the data source as much as possible during the data prep process.

1. Remove any unnecessary fields to improve performance.
2. Give each field a unique and meaningful name.
    - For example, if there are five field names that start with “Sales …”, better distinguish them so Ask Data can properly interpret the term “sales”.
    - Rename “Number of records” to something more meaningful. For example, use “Number of earthquakes” in a data source where each record is an earthquake.
    - Avoid field names that are numbers, dates or boolean (“true” or “false”) values.
    - Avoid names which resemble analytical expressions such as “Sales in 2015” or “Average Products Sold”.
3. Create meaningful [aliases for field values](https://help.tableau.com/current/pro/desktop/en-gb/datafields_fieldproperties_aliases_ex1editing.htm), reflecting terms people would use in conversation.

### Set appropriate field defaults

To help Ask Data analyse data correctly, ensure that default field settings reflect the content of each field.

- [Set data types](https://help.tableau.com/current/pro/desktop/en-gb/datafields_typesandroles_datatypes.htm) for text, time, date, geographic and other values.
- [Assign the proper data role](https://help.tableau.com/current/pro/desktop/en-gb/datafields_typesandroles.htm): dimension or measure, continuous or discrete.
- For each measure, [assign appropriate default settings](https://help.tableau.com/current/pro/desktop/en-gb/datafields_fieldproperties.htm) in Tableau Desktop, such as colour, sort order, number format (percentage, currency, etc.) and aggregation function. For example, SUM may be appropriate for “Sales”, but AVERAGE might be a better default for “Test Score”.
    
    **Tip:** It's particularly helpful to set a default comment for each field, because these comments appear as informative descriptions when users hover over fields in Ask Data.

### Create hierarchies for geographic and categorical fields

For time data, Tableau automatically creates hierarchies, which let users quickly drill up and down in vizzes (for example, from day to week to month). For geographic and categorical data, however, we recommend that you [create custom hierarchies](https://help.tableau.com/current/pro/desktop/en-gb/qs_hierarchies.htm) to help Ask Data produce visualisations that reflect the relationships between fields. Be aware that Ask Data won't show the hierarchies in the data pane.

Ask Data doesn't index hierarchy names, only names of fields within hierarchies. For example, if a geographic hierarchy named “Location” contains “Country” and “City” fields, users should enter “Country” and “City” in their questions for Ask Data.