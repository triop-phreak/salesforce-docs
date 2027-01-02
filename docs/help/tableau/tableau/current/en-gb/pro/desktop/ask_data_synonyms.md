---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2041d990e06bad827fe5f5b27005ce64f24531fc772db07b14c49c868af42609
title: Add Synonyms for Ask Data
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/pro/desktop/ask_data_synonyms.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-gb/ask_data_synonyms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 751cc111fa38060b455886eccbac24081994dc2c2a3eab3c61973ff3e0cda65b
description: Important changes for Ask Data and Metrics
products:
  - Tableau Server
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Add Synonyms for Ask Data

**Important changes for Ask Data and Metrics**

Tableau's Ask Data and Metrics features were retired in Tableau Cloud in February 2024 and in Tableau Server version 2024.2. With advances in natural language technologies, we're developing an improved interface that will make it easier to ask questions of your data and stay on top of changes. For more information, see [How Tableau AI and Tableau Pulse are reimagining the data experience.](https://www.tableau.com/en-gb/blog/tableau-pulse-and-tableau-gpt)

People may not use the same terminology found in your data source, so data source owners and Tableau administrators can add synonyms for specific data field names and values. Synonyms you enter are available throughout your organisation, making data analysis quicker and easier for everyone.

**Note:** You can't use synonyms that reflect standard analytical terms like “by” or “max”. Likewise, you cannot create synonyms for these special types of data: sets, bins, clusters, hierarchies, combined fields, table calculations or latitude and longitude.

## Add field and value synonyms for a specific data source or lens

1. Go to [the Ask Data tab for a data source or individual lens](https://help.tableau.com/current/pro/desktop/en-gb/ask_data_optimize.htm#Changing).
2. Hover over a data source field at left, and click the Edit Field Details icon (the pencil).
    
    ![A list of fields with the edit icon next to one value.](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_synonyms.png)
3. To enter synonyms for the field name, use the Synonyms text box.
4. To enter synonyms for field values, click the arrow in the lower left corner.
    
    ![Industry field details window with 85 unique values collapsed and highlighted.](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_value_synonyms_collapsed.png)
    
    Then use the search box to find specific values, and enter synonyms for them at right.
    
    ![Industry field details window with 85 unique values expanded to show examples of industry values and their synonyms. For example, lenders and credit unions are shown as synonyms for the banking industry.](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_value_synonyms_expanded.png)
    
    **Tip:** To help Ask Data better interpret users' questions, make synonyms for field values unique and short.

## Add synonyms for multiple data sources

When a field or value has similar usage throughout your organisation, use data roles to apply the same synonyms across multiple data sources. For example, data roles are a great choice if every subsidiary uses the same names for business departments, or if product lines have a consistent set of sub-products.

Using data roles for synonyms saves you a lot of time, because you can manage them centrally in Tableau Cloud or Tableau Server. From Ask Data, you can publish new data roles and apply existing ones created in Ask Data or [Tableau Prep](https://help.tableau.com/current/prep/en-gb/prep_validate_data.htm).

### Publish synonyms to a new data role

1. Follow the steps for [adding field name and value synonyms](#Add) for a specific data source.
2. From the Data Role menu, choose Publish Data Role.
3. Enter a name for the role, and then click Publish.

### Apply synonyms from an existing data role

**Note:** When applying existing data roles, you can select only roles you have permission to access.

1. Go to [the Ask Data tab for a data source or individual lens](https://help.tableau.com/current/pro/desktop/en-gb/ask_data_optimize.htm#Changing).
2. Hover over a data field at left, and click the Edit Field Details icon (the pencil).
    
    ![A list of fields with the edit icon next to one value.](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_synonyms.png)
3. From the Data Role menu, choose Apply Data Role.
4. Enter search terms to narrow the list of roles. Then select a role from the list, and click Apply.  
    
    Synonyms from the role appear grayed out, but you can [edit them on the central page for the data role](#Edit).
    
    ![A field details window displaying synonyms for "industry".](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_role_synonyms.png)
    
    Grayed-out synonyms must be edited on the data role page. In this example, “Area” comes from a data role, while “Vertical” is specific to the current data source.

### Change or remove an applied data role

**Note:** You cannot change built-in data roles for geographic fields like country, state, province or city.

1. Go to [the Ask Data tab for a data source or individual lens](https://help.tableau.com/current/pro/desktop/en-gb/ask_data_optimize.htm#Changing).
2. Hover over a data source field at left, and click the Edit Field Details icon ![Pencil icon.](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_edit_pencil.png).
3. Click the name of the currently applied data role, and choose either Apply a Different Data Role or Remove Data Role.
    
    ![A window displaying data role details for the Industry field.](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_role_menu.png)

### Edit field name or value synonyms for a data role

1. Go to [the Ask Data tab for a data source or individual lens](https://help.tableau.com/current/pro/desktop/en-gb/ask_data_optimize.htm#Changing).
2. Hover over a data source field at left, and click the Edit Field Details icon ![Pencil icon.](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_edit_pencil.png).
3. Click the name of the currently applied data role, and choose View Data Role.
4. On the central page for the data role, do the following:
    - To edit synonyms for the field name, click the Synonyms section at top. Then add or remove synonyms in the text box, and click Save.
        
        ![The synonyms UI with an edit icon.](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_role_browser.png)
    - To edit synonyms for field values, click the pencil icon next to Values.
        
        ![The edit icon for data role values.](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_role_value_pencil.png)
        
        Then edit values in the Synonyms column, and click Save. For fields with long lists of values, use the search box at right to narrow things down.
        
        ![A table that lists values with their synonyms.](/tableau/current/en-gb/pro/desktop/en-gb/Img/ask_data_role_value_edit.png)