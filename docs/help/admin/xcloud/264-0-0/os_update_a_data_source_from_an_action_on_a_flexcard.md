---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 799e45878dad7666278a7d63c5321e17243f4ecba32c7cf1b140db30009880ac
title: Update a Data Source from an Action on a Flexcard (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_update_a_data_source_from_an_action_on_a_flexcard.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_update_a_data_source_from_an_action_on_a_flexcard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f723812f601bf317bfb36fe3449d838bfd8ce18db68ae6a31ddeaf5d9ac28891
description: For the managed package runtime, with a Card Action, create an action that changes the data source, or updates parameters of an existing data source. For example, create an action that updates the pagination limits on a list of returned records.
products:
  - Omnistudio
release: "264"
---
# Update a Data Source from an Action on a Flexcard (Managed Package)

For the managed package runtime, with a Card Action, create an action that changes the data source, or updates parameters of an existing data source. For example, create an action that updates the pagination limits on a list of returned records.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

If you call an Update Data Source action in a Flexcard embedded in an custom Lightning Web Component Omniscript with the Standalone property disabled, then the action overrides any changes by the user.

1. From the Flexcard Designer, drag an **Action** element into a state.
2. Select **Card** from the **Action Type** dropdown.
3. From the **Type** dropdown, select **Update Data Source**.
4. Select a **Data Source Type**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)
    
    Important
    
    Before Winter ‘23, if you select **SOQL Query** and **SOSL Search**, you can’t change the data source for security reasons. However, you can update the parameters.
    
    Beginning Winter ‘23, **SOQL Query** and **SOSL Search** are fully supported.
5. To configure a new data source, see [Configure a Data Source on a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_a_data_source_on_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, configure a data source on a Flexcard to retrieve data from a Salesforce object or an external database. A Child Flexcard can have a data source independent of the parent Flexcard or use the data source from the parent Flexcard.").
6. To update parameters from an existing data source, enter new **Parameters** or update values.
    
    For example, in a SOQL Query with a limit set to {Params.limit}, update the Params.limit value from 10 to a lower number to show fewer records at a time.
7. (Optional) To configure other options common among all action properties, see [Flexcards Action Properties (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_action_properties.htm&release=264.0.0&type=5 "For the managed package runtime, Action element properties are configurable from the Properties panel in the Flexcard Designer when you select an Action element. With the Action element, create an action to launch an Omniscript, navigate to a web page or application, display a flyout, fire an event, and more.").

What’s next: To style your action element, click **Style** to open the Style panel, and see [Flexcards Action Style Properties (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_action_style_properties.htm&release=264.0.0&type=5 "For the managed package runtime, configure style properties specific to the Action element from the Style panel in the Flexcard Designer.").