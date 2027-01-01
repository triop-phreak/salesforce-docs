---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74b6c2422371491dfffbc6a27862f8faa493c7e670a45289950388fdfd4bd300
title: Deploy Card Template Changes with the Newport Design System (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_deploy_card_template_changes_with_the_newport_design_system.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_deploy_card_template_changes_with_the_newport_design_system.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40891bca0e3e633002fcffea627505dcced44d60563b6b2c5c0f05ad8b0439f5
description: For the managed package runtime, the Newport Design System allows you to apply custom changes to the Newport templates that can then be applied to any Card using a Newport Design System template.
products:
  - Omnistudio
release: "264"
---
# Deploy Card Template Changes with the Newport Design System (Managed Package)

For the managed package runtime, the Newport Design System allows you to apply custom changes to the Newport templates that can then be applied to any Card using a Newport Design System template.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Cards using the Newport Design System are available for download in the [Vlocity Process Library](https://success.vlocity.com/s/process-library). To view an example of Cards using the Newport Design System, see [Vlocity Digital Policyholder Self-Service](https://success.vlocity.com/s/process-library-detail?processid=aBS1N000000GqqyWAC&amp;library=aBQo0000000PAsQGAW&amp;cardid=aBP1N0000008OaDWAU).

Beginning with Spring '19, you can apply your customizations to the Newport templates by adding a Static Resource that overrides the Newport templates wherever they are present.

Before You Begin

1. Edit the Newport Design System styles as needed. See [Apply Global Branding to Vlocity Cards (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_apply_global_branding_to_vlocity_cards.htm&release=264.0.0&type=5 "For the managed package runtime, apply global style changes to all Vlocity Cards in your org by using the Newport Design System. The Newport Design System enables you to download, edit, and override the existing Newport CSS styles with your own styles.").
2. Confirm that your Card's layout template and card templates support Newport.
3. Create a distribution folder containing your changes by issuing the following command: `npm run-script dist`. The command creates a zip file in the `/dist` directory.
4. In versions before Spring '19, navigate to (`cd` to) the `dist` folder and zip its contents. (Don’t zip the top-level `dist` folder: `cd` into it and zip its content).
5. In your org, upload the zip file as a static resource. See [Defining Static Resources](https://help.salesforce.com/articleView?id=pages_static_resources_create.htm&amp;type=5&language=en_US).

1. In your Salesforce org, go to Setup and, in the Quick Find box, enter Custom Settings.
2. Find UISettings, click**Manage**, click **New** and configure the following settings:
    
    - **Name**: You must name this newportZipUrl for the changes to be applied.
    - **Key**: Enter any name.
    - **Value**: The relative URL for the static resource that contains your custom styles. To obtain the relative URL, go to the Static Resource (see 4 in the Before You Begin section), hover over the **View File** link, right-click and copy the URL. Enter the relative URL after the domain name, removing the question mark at the end. For example, the bold text would be copied in this URL: https://MyDomainName--c.vf.force.com**/resource/16679825000/vloc\_customNewport**?
3. To preview Card layouts that use the Newport Design System, in the Card designer:
    
    - For Angular Cards: Click **Preview** and add the following query parameter to the URL: **vlocitytheme=newport**. For example, https://vloc-oui-designer-dev.na90.com/apex/ConsoleCards?**vlocitytheme=newport**&layout=Grid&layoutId=a1a1K00000f25qe&previewMode=Universal.
    - For LWC Cards: In the Layout pane, click **Enable Newport** when LWC is enabled, and then click **Preview**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)
    
    Important
    
    Your LWC Card layout template and card templates must support Newport.