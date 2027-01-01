---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed88c9fd7a3d628b19052f7b3b7afdce27b357f279eeafdf9f825c95bc9f4a66
title: Create an Omniscript Questionnaire with a Radio Group
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_radio_group_15340.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_radio_group_15340.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c2de101e9b42dbf1660c81702e6a555ba307b896ce518d7b8729b9fc895e5c0
description: With an Omniscript's radio group, create and display questions in a questionnaire format.
products:
  - Omnistudio
release: "264"
---
# Create an Omniscript Questionnaire with a Radio Group

With an Omniscript's radio group, create and display questions in a questionnaire format.

Radio Group provides the same options for each question. To provide different options for each question, see [Add Options for Selects, Multi-Selects, and Radio Buttons](https://help.salesforce.com/s/articleView?id=xcloud.os_add_options_for_selectsmulti_selectsand_radio_buttons_21533.htm&release=264.0.0&type=5 "To add options for Select, Multi-Select, and Radio Button elements, go to the Options section of the element properties and click + Add New Option. If no values are defined for a Select element, an Undefined Value is returned.").

1. In the Radio Group's properties, under Options, add Values and Labels. These labels represent the user's selectable options.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)
    
    Note
    
    Using a value from a Radio Group as a conditional in another element requires adding the Radio Group's element name as the parent node. Example Syntax: ParentNode:ChildNode
2. To select all of the fields at once when an option is selected, select **Set All**.
3. Under Radio Group Questions, add questions into the **Label** field and enter **Values** to store the user's response. The Labels represent the questions that display to the left of the selectable options.
4. If needed, set the **Radio Labels Width**.
    
    Changing the width of Radio Group labels changes the width of the options labels.