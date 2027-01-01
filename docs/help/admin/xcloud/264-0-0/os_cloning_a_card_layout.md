---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f42ff998e7748bdd07b31954920dfaeb9e0283c03a3376f74b00d782ed362ae4
title: Cloning a Card Layout (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_cloning_a_card_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_cloning_a_card_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e6e23819f5f610d957270c1560b9bf8c7b72a1be529f949a4c14ab7301de756
description: For the managed package runtime, clone an existing card layout to copy layout, card state, and data source settings to a new card layout.
products:
  - Omnistudio
release: "264"
---
# Cloning a Card Layout (Managed Package)

For the managed package runtime, clone an existing card layout to copy layout, card state, and data source settings to a new card layout.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

To clone an existing card layout:

1. Go to the Vlocity Cards tab and click on an existing card layout to reveal the list of card layout versions.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/cloning_card_choose_version.png)
2. Select a card layout version, click the dropdown arrow, and click **Clone**.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/cloning_card_clone_link.png)
3. In the **Layout Name** field, update the name of the card layout.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    Vlocity recommends that you create a unique name when cloning a layout. Only one layout with the same layout name can be active at a time.
4. (Optional) Enter values for these properties:
    
    - **Layout Type**: To create a card layout, select **Layout**. See [Vlocity Layouts (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_vlocity_layouts.htm&release=264.0.0&type=5 "For the managed package runtime, Vlocity layouts consist of rectangular canvases that act as containers for cards. Cards display information and clickable actions to support efficient navigation through complex CRM interactions."). To extend a card with supplemental information that is either hidden or displayed in larger areas, select **Flyout**. See [Creating a Flyout (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_creating_a_flyout.htm&release=264.0.0&type=5 "For the managed package runtime, create a flyout to display additional information about the record displayed on the card when you click the card. For example, a flyout can display information from long text strings that do not fit in the standard card field, or data from child records, such as open cases for an account, or additional actions.").
    - **Layout Author**: Enter an author name that describes the team creating the content. To learn more about layout author names, see [Understanding the Author of a Card Layout (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_understanding_the_author_of_a_card_layout.htm&release=264.0.0&type=5 "For the managed package runtime, the Author property in templates, layouts, and cards specify the user organization that created the record.").
5. Click **Clone**.