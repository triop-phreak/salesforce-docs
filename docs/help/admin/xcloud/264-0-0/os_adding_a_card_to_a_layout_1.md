---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 10088a69ef4147967afd616c7d716f16ab3e2bca6e00437bbe6f940e28bb31a9
title: Adding a Card to a Layout (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_adding_a_card_to_a_layout_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_adding_a_card_to_a_layout_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 372b1c793ae0efcd72b718bcf4bc36690e9c246295b919a280371b713e675c33
description: For the managed package runtime, add a card to a layout.
products:
  - Omnistudio
release: "264"
---
# Adding a Card to a Layout (Managed Package)

For the managed package runtime, add a card to a layout.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. In your org, click the App Launcher, click Vlocity Cards, click a version of card layout to open.
2. In the Cards section of your layout, click **\+ Add Card**.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/add_card.png)
3. To select an existing card, in the **Choose Existing** column, select the checkboxes next to one or more cards.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/choose_existing_card.png)
4. To create a new card, in the **Blank Card** column, enter the values for these properties:
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/choose_blank_card.png)
    
    - **Card Name**: Create a unique name for your card, such as **CustServ Account Cases**.
    - **Card Title**: Enter the visible name of your card, such as Cases.
    - (Optional) **Card Author**: Update the user organization that created the record. The best practice is to use author names that describe the team creating the content. For example, MeriCommCustServ. See [Understanding the Author of a Card Layout (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_understanding_the_author_of_a_card_layout.htm&release=264.0.0&type=5 "For the managed package runtime, the Author property in templates, layouts, and cards specify the user organization that created the record.").
5. Click **Add**.
6. Beginning with Vlocity Insurance and Health Winter '20 and Vlocity CME Winter '20, if your layout is LWC enabled, click the **Deploy** button next to Enable LWC in the Layout pane to save changes to the card layout.