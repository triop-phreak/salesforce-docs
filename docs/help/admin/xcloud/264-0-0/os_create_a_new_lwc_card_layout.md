---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05cbd86d4bc5eb7f1ed8b31da6c229171a942037fdeb64452f78ba8080298848
title: Create a New LWC Card Layout (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_a_new_lwc_card_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_new_lwc_card_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e5fe82291a4d96facc7dbc8c2d781aedafff522e62b032ddac2578dd013a5ed
description: "For the managed package runtime, to create a new LWC Card Layout:"
products:
  - Omnistudio
release: "264"
---
# Create a New LWC Card Layout (Managed Package)

For the managed package runtime, to create a new LWC Card Layout:

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. In your org, click the App Launcher, click Vlocity Cards, and click **New**.
2. Enter a unique **Layout Name** and follow Vlocity required naming conventions and best practices. See [Card and Card Layout Naming Conventions (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_card_and_card_layout_naming_conventions.htm&release=264.0.0&type=5 "For the managed package runtime, follow Vlocity's requirements and best practices when naming cards and card layouts.").
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    Beginning with Vlocity Insurance and Health Spring '20, when creating a card or layout, the name and author must only contain underscores and alphanumeric characters. It must be unique, begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. Existing layout names and card names are automatically updated to make them compliant. New cards and layouts can not be saved without following these naming requirements.
3. Select a Layout as the **Layout Type**.
4. (Optional) Update the **Layout Author**. See [Understanding the Author of a Card Layout (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_understanding_the_author_of_a_card_layout.htm&release=264.0.0&type=5 "For the managed package runtime, the Author property in templates, layouts, and cards specify the user organization that created the record.").
5. Click **Enable LWC**.
6. Click into the **Layout LWC** field to select an appropriate LWC layout template or component. For example, select the Vlocity **cardCanvasLayout** template. See [Base LWC Card and Layout Templates (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_base_lwc_card_and_layout_templates.htm&release=264.0.0&type=5 "For the managed package runtime, the following tables list the LWC card templates and LWC layout templates available in Vlocity Cards. When editing a template, it is best practice to make a copy of the existing template first and to edit the cloned version. For more information on creating and cloning LWC card templates, see Creating Custom LWC Card Templates.").
7. Click **Save**.