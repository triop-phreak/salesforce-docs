---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8fe3207c4c5ff461dc6379a33e27f861fc1ff909a94934dec61ede051111998
title: Radio Group (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_radio_group.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_radio_group.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 258ca78dc18d2bb12f31c2cce45fb274112ad92a6a67bf7fb226c187b3aef6d0
description: For the managed package runtime, Omniscript's Radio Group enables you to create and display questions in a questionnaire format.
products:
  - Omnistudio
release: "264"
---
# Radio Group (Managed Package)

For the managed package runtime, Omniscript's Radio Group enables you to create and display questions in a questionnaire format.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

Radio Group provides the same selection options for each question. To provide different options for each question, see [Add Options for Selects, Multi-Selects, and Radio Buttons (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_options_for_selectsmulti_selectsand_radio_buttons.htm&release=264.0.0&type=5 "For the managed package runtime, to add options for Select, Multi-Select, and Radio Button elements, go to the Options section of the element properties and click + Add New Option. If no values are defined for a Select element, an Undefined Value is returned.").

1. Drag a **Radio Group** into an existing Step in the structure panel.
2. In the Radio Group's **Properties**, under **Options,** add Values and Labels. These represent the user's selectable options.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    Using a value from a Radio Group as a conditional in another element requires adding the Radio Group's element name as the parent node.
    
    Example Syntax: ParentNode:ChildNode
3. (Optional) Select the **Set All** button next to an option to check all of the fields at once when the option is selected.
4. Under **Radio Group Questions**, add questions into the **Label** field and enter **Values** to store the user's response. The Labels represent the questions that display to the left of the selectable options.
5. (Optional) Set the **Radio Labels Width**. Changing the Width of Radio Group Labels changes the width of the Options Labels.
6. Preview the Omniscript to test the questionnaire.