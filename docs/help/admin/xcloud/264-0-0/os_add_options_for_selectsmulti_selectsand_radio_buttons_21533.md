---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2bbbd08d02842338f17920232332ae7ded4481d52d17f82419bc4213f5feac6b
title: Add Options for Selects, Multi-Selects, and Radio Buttons
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_add_options_for_selectsmulti_selectsand_radio_buttons_21533.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_add_options_for_selectsmulti_selectsand_radio_buttons_21533.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77ae24048bdd897b28cd3c7a9537d82ad013675bff6e6ac82661f14a27bdbbbd
description: To add options for Select, Multi-Select, and Radio Button elements, go to the Options section of the element properties and click + Add New Option. If no values are defined for a Select element, an Undefined Value is returned.
products:
  - Omnistudio
release: "264"
---
# Add Options for Selects, Multi-Selects, and Radio Buttons

To add options for Select, Multi-Select, and Radio Button elements, go to the **Options** section of the element properties and click **\+ Add New Option**. If no values are defined for a Select element, an Undefined Value is returned.

Each option has a Value and Label pair. The Value is the language-independent data that gets passed in and out of the Omniscript remotely, through an Omnistudio Data Mapper, a Remote action, or an HTTP (REST) action. It’s also referenced when setting up a Conditional View.

The Label is displayed in the Omniscript UI. The Value and Label can be identical or different.

For example, an ethernetlink element has four options:

 
| Option | Value |
| --- | --- |
| No Link to an Ethernet Device | EN |
| No Link to the IDSL Network | NW |
| Integrated Services Router Crashes | IS |
| Hardware Crashes | HW |

The value of one of these options is `EN`, and its label is `No Link to an Ethernet Device`. If an end user clicks **No Link To An Ethernet Device**, the data returned is `EN`.

For Multi-Select elements, if the user selects multiple options, a semicolon-delimited list of data is returned. For example, selecting **No Link to an Ethernet Device** and **Hardware Crashes** returns `EN;HW`.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note

If the values change frequently, enable the **Fetch Picklist Values at Script Load** to ensure that the Omniscript elements contain the most up-to-date set of values. Salesforce sources include picklists and custom classes.

- **[Using Salesforce Picklists with Omniscript Inputs](https://help.salesforce.com/s/articleView?id=xcloud.os_tie_a_picklist_to_salesforce_21624.htm&release=264.0.0&type=5)**  
    You can dynamically populate a Select, Multi-Select, or Radio element in an Omniscript with values from a picklist in your Salesforce org or with a custom Apex class.
- **[Populating Picklist Values in Omniscript Inputs from Apex](https://help.salesforce.com/s/articleView?id=xcloud.os_populating_picklist_values_from_apex_21650.htm&release=264.0.0&type=5)**  
    You can populate Select, Multi-select, and Radio elements from a Callable Apex class. The values for the element are obtained during the Omniscript's activation.
- **[Populating Dependent Picklist Values in Omniscript Inputs with Apex](https://help.salesforce.com/s/articleView?id=xcloud.os_populating_dependent_picklist_values_with_apex_21668.htm&release=264.0.0&type=5)**  
    You can populate Select, Multi-select, and Radio elements from a Callable implementation. The values for the element are obtained during the Omniscript's activation.
- **[Use Images for Buttons in Omniscript](https://help.salesforce.com/s/articleView?id=xcloud.os_use_images_for_buttons_in_omniscript_19198.htm&release=264.0.0&type=5)**  
    Use images as buttons for both radio and multi-select options in Omniscript.