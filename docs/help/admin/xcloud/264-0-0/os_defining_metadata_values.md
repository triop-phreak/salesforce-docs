---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 386a0cefbc0bcc8e2761e3e25c19164380024a998ae17f244706f04e1ee41c07
title: Defining Metadata Values (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_defining_metadata_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_defining_metadata_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33a74647dd757164b0385c4ea2cb130f415916f0e6c2834535cd721a94114cf8
description: "For the managed package runtime, to define the metadata values for an LWC enabled card component:"
products:
  - Omnistudio
release: "264"
---
# Defining Metadata Values (Managed Package)

For the managed package runtime, to define the metadata values for an LWC enabled card component:

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Open the Vlocity Cards tab, and click a version of an LWC enabled layout to open the Card Designer.
2. In the Layout pane, click **Show XML Interface**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)
    
    Important
    
    You must activate the layout to enable the **Show XML Interface** feature.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/show_xml_interface_button.png)
3. Enter or update values for these properties:
    
    - **Master Label**: Update the visible name of your card component as you want it to appear in the Lightning App Builder and Community Builder. The default is the **Layout Name** defined in the Layout pane.
    - **Description**: Enter a description for your card component.
    - **API Version**: Defines the API version of your card component. The default is the API version used when creating the card component. When creating a new card, the default value is the current API version.
    - (Read-Only) **Runtime Namespace**: Defines the Vlocity package namespace.
    - **Is Exposed**: When enabled, your card component is public. By default, this feature is enabled.
    - **Target Name**: Select where your card component is accessible. By default, **HomePage**, **RecordPage**, and **AppPage** are selected to enable use on a custom home page, a record page, and an app home page.
        
        To enable the use of your card component on a Community Page, select **CommunityPage**. To enable the use of your card component on a Community Page with configurable properties, select **CommunityDefault**. See [Configuration File Tags](https://developer.salesforce.com/docs/component-library/documentation/lwc/lwc.reference_configuration_tags).
        
        To add a property to a **Target Name** that can be set in the Lightning App Builder or Community Builder, see [Adding Properties to a Target Name (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_adding_properties_to_a_target_name.htm&release=264.0.0&type=5 "For the managed package runtime, to add a property to a Target Name:").
        
        ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/account_record_page_add_property_debug.png)