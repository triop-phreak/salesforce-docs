---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 39a23f1fa53ba0944728dba1fb671687d40114a8badeb177dc76e2855c440b08
title: Using Field and Filter Values in Action Names
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/pro/desktop/actions_fieldvalues_names.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/en-gb/actions_fieldvalues_names.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 87d4694ee71216c2b17fe96d9309df8edb427cb401aaaa9c455fba29ed0546c3
description: Insert field, parameter, and filter values as variables in Tableau action names for context-aware menus.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Using Field and Filter Values in Action Names

In addition to using field, parameter, and filter values in URLs, you can use this information as variables in the action names. The name of the action appears on the context menu when an action is opened using the menu. Using field and filter variables in the name is useful in making the action specific to the selected mark. In a view showing property information, you could name a URL action ‘Show satellite image of <Address>’. When you right-click (control-click on Mac) a specific mark, the <Address> tag is replaced with the location value associated with that mark.

1. In the Add Action dialog box, begin typing the name for the action.
2. Place the cursor where you want to insert the field or filter value.
3. Click the arrow to the right of the text box and select the field or filter you want to add as a variable. The field or filter name is added between angle brackets.
    
    ![A menu shows various options for a URL action, with ‘Ship Mode’ highlighted.](/tableau/next/en-gb/pro/desktop/en-gb/Img/parameter4.png)
    
    Here's a finished example for an action run from a tooltip menu:
    
    ![A tooltip with a highlighted hyperlink](/tableau/next/en-gb/pro/desktop/en-gb/Img/action_name.png)