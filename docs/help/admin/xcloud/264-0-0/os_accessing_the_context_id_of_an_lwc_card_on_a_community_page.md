---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d703b0b1a8427f4b9ef0c393ab375bd338a6b4a48eb2c28db7f7963db6684a4
title: Accessing the Context Id of an LWC Card on a Community Page (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_accessing_the_context_id_of_an_lwc_card_on_a_community_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_accessing_the_context_id_of_an_lwc_card_on_a_community_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f6d3871ac422172566e05b76aff7709e8c65596061605e30a358d35c2af08db
description: For the managed package runtime, on a Community page, to view record data on an LWC Card that uses the {{params.id}} context variable in an Input Map to pass a context Id to an Apex Remote, Omnistudio Data Mapper, or Integration Procedure data source, you must add and configure a recordId property. Add the recordId property in your LWC Card's configuration file, then configure the property on the Community page.
products:
  - Omnistudio
release: "264"
---
# Accessing the Context Id of an LWC Card on a Community Page (Managed Package)

For the managed package runtime, on a Community page, to view record data on an LWC Card that uses the `{{params.id}}` context variable in an Input Map to pass a context Id to an Apex Remote, Omnistudio Data Mapper, or Integration Procedure data source, you must add and configure a recordId property. Add the recordId property in your LWC Card's configuration file, then configure the property on the Community page.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Add the recordId property to the configuration file form the Card Designer, perform the following tasks:
    
    1. Open the Vlocity Cards tab and click a card layout to open a version in the Cards Designer.
    2. Click **Show XML Interface** in the Cards pane.
    3. Select the **CommunityDefault** checkbox.
    4. Click the pencil icon next to **CommunityDefault**.
    5. Click the **+** icon next to Add Properties.
    6. Add recordId as the variable name for the **name** attribute.
    7. In the **Select Property Type (Required)** section, select **String**.
    8. Click **Save** to save the property.
    9. Click **Save** to save changes to the Metadata Configuration file.
    
    To add the recordId property from your LWC Card's [configuration file](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.reference_configuration_tags):
    
    1. In your configuration file, add the **targetConfig** tag.
    2. Inside the **targetConfig** tag, add a property tag with the **name** recordId and the **type** String.
        
        ```
        <targetConfig targets="lightningCommunity__Default">
          <property name="recordId" type="String" ></property>
        </targetConfig>
        ```
2. Add your LWC card to your Community page. See [Adding an LWC Card to a Lightning or Community Page (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_adding_an_lwc_card_to_a_lightning_or_community_page.htm&release=264.0.0&type=5 "For the managed package runtime, beginning with the Vlocity Insurance and Health Summer '19 and Vlocity Communications, Media, and Energy Fall '19 releases, Vlocity supports the Salesforce Lightning Web Component programming model.").
3. In the **recordId** property field, enter {!recordId}.
    
    ![LWC community page record Id](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/lwc_component_community_page_recordid.png)