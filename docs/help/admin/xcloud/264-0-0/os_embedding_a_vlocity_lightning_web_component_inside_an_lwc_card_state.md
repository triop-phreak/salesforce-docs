---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 790900e667e3f43b3fd5a14660091a09b14108dd767c5274a7c034ba2955541c
title: Embedding a Vlocity Lightning Web Component Inside an LWC Card State (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_embedding_a_vlocity_lightning_web_component_inside_an_lwc_card_state.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_embedding_a_vlocity_lightning_web_component_inside_an_lwc_card_state.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8bb611fc621a71a397af829912bd3d74626325090e0290f807c54a4d3085ac66
description: For the managed package runtime, beginning with Vlocity Insurance and Health Winter '20 and Vlocity CME Winter '20, LWC Cards support embedding any Vlocity Lightning Web Component, such as an LWC Omniscript, an LWC enabled card, or any other custom LWC, inside an LWC Card state and setting the attributes of the embedded component.
products:
  - Omnistudio
release: "264"
---
# Embedding a Vlocity Lightning Web Component Inside an LWC Card State (Managed Package)

For the managed package runtime, beginning with Vlocity Insurance and Health Winter '20 and Vlocity CME Winter '20, LWC Cards support embedding any Vlocity Lightning Web Component, such as an LWC Omniscript, an LWC enabled card, or any other custom LWC, inside an LWC Card state and setting the attributes of the embedded component.

Before you begin:

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Create a Custom LWC by extending an existing Vlocity Lightning web component.
2. Create an LWC Card layout.

A wrapper encases the custom LWC, which sits inside a slot and is fed data from the card's data source. For example, if you have an [LWC dataTable](https://help.salesforce.com/s/articleView?id=xcloud.os_datatable_lightning_web_component_readme.htm&release=264.0.0&type=5 "For the managed package runtime, this page contains the DataTable LWC ReadMe as of the Summer '21 release.") with custom styling, you can embed it in a card state. Then configure the component's custom attributes, such as records and columns, on the card to determine how and what data to pull from the card or card layout's data source.

1. Open the Vlocity Cards tab, and click a version of a card layout to open the Card Designer.
2. Check the **Custom LWC** checkbox of a card state.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/custom_lwc_checkbox.png)
3. Enter the name of a Lightning Web Component in the **State LWC** field. For example, enter dataTable to show a list of accounts and related data from the card or card layout's data source.
4. In the **Custom LWC Attributes** section, enter attributes available to the embedded component as key-value pairs.
    
    For example, the [dataTable](https://help.salesforce.com/s/articleView?id=xcloud.os_datatable_lightning_web_component_readme.htm&release=264.0.0&type=5 "For the managed package runtime, this page contains the DataTable LWC ReadMe as of the Summer '21 release.") component requires values for both records and columns attributes, whose values must be data references. Enter records and $scope.records as the first key-value pair to get the list of records, and then enter columns and $scope.session.columns as the second key-value pair to set column titles.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)
    
    Important
    
    The **Name** of a custom LWC attribute must match the custom LWC attribute's markup name. For example, the targetType attribute from the NavigateAction LWC must be written as target-type.
5. (Optional) In the **Card Session Variables** section of the card, enter a key-value pair for attributes whose values have additional attributes, such as a JSON object.
    
    For example, in the dataTable example, the **columns** attribute value must be a JSON object listing record field names, used as column titles, and related properties. The session variable key is **columns** and its value is \[{"fieldName": "Name", "label": "Account", "sortable" : "true"},{"fieldName": "Website", "label": "Website"},{"fieldName": "Phone", "label": "Phone"}\].
6. (Optional) To display a component once per record, check the **Repeat state over records** checkbox. For example, if your Custom LWC gets account information, such as name, primary contact, and so forth, select this option to display a component for each account record.