---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5fea1379e5d5862e3b1f7df0bbc03d48c598b4f9cf3a2b32704419396b146501
title: Using Field and Filter Values in Action Names
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/actions_fieldvalues_names.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/actions_fieldvalues_names.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bcfdc8087c8f0ff03c73b1842b826a663ed1089dbb421a09cdd1358a6c6dc3ed
description: Insert field, parameter, and filter values as variables in Tableau action names for context-aware menus.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Using Field and Filter Values in Action Names

In addition to using field, parameter, and filter values in URLs, you can use this information as variables in the action names. The name of the action appears on the context menu when an action is opened using the menu. Using field and filter variables in the name is useful in making the action specific to the selected mark. In a view showing real estate information, you could name a URL action "Show satellite image of <Address>." When you right-click (control-click on Mac) a specific mark, the <Address> tag is replaced with the location value associated with that mark.

1. In the Add Action dialog box, begin typing the name for the action.
2. Place the cursor where you want to insert the field or filter value.
3. Click the arrow to the right of the text box and select the field or filter you want to add as a variable. The field or filter name is added between angle brackets.
    
    ![A menu shows various options for a URL action, with "Ship Mode" highlighted.](/tableau/current/en-us/pro/desktop/en-us/Img/parameter4.png)
    
    Here's a finished example for an action run from a tooltip menu:
    
    ![A tooltip with a highlighted hyperlink](/tableau/current/en-us/pro/desktop/en-us/Img/action_name.png)