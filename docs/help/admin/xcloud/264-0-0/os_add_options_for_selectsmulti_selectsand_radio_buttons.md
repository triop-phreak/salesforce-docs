---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 77a03a8a4ab014474847ed4c124d95492ce77e8976ba0ae3adbe36f49b2f15a3
title: Add Options for Selects, Multi-Selects, and Radio Buttons (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_add_options_for_selectsmulti_selectsand_radio_buttons.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_add_options_for_selectsmulti_selectsand_radio_buttons.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0aca015d3aea34fdfafdb4f9fc64d07f4855cb7a8ac9971e57d81405e7b36256
description: For the managed package runtime, to add options for Select, Multi-Select, and Radio Button elements, go to the Options section of the element properties and click + Add New Option. If no values are defined for a Select element, an Undefined Value is returned.
products:
  - Omnistudio
release: "264"
---
# Add Options for Selects, Multi-Selects, and Radio Buttons (Managed Package)

For the managed package runtime, to add options for Select, Multi-Select, and Radio Button elements, go to the **Options** section of the element properties and click **\+ Add New Option**. If no values are defined for a Select element, an Undefined Value is returned.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Each option has a Value and Label pair. The Value is the language-independent data that gets passed in and out of the Omniscript remotely, through an Omnistudio Data Mapper, a Remote action, or an HTTP (REST) action. It’s also referenced when setting up a Conditional View.

The Label is displayed in the Omniscript UI. The Value and Label can be identical or different.

For example, the ethernetlink element shown in this image has four options:

![Example OmniScript options](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/os_options_value_labels.png)

The value of one of these options is `EN` and its label is `No Link To An Ethernet Device`. If an end user clicks **No Link To An Ethernet Device**, the data returned is `EN`.

For Multi-Select elements, if the user selects multiple options, a semicolon-delimited list of data is returned. For example, selecting **No Link To An Ethernet Device** and **Hardware Crashes** returns `EN;HW`.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

If the values change frequently, enable the **Fetch Picklist Values at Script Load** to ensure that the Omniscript elements contain the most up-to-date set of values. Salesforce sources include picklists and custom classes.