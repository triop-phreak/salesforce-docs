---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 022b676b200e8605a05b90a9b8369b3ee47c636a7d98d92dc5cbce988ef54ae4
title: Deploy Global Style Changes to Flexcards with the Newport Design System (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_deploy_global_style_changes_to_flexcards_with_the_newport_design_system.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_deploy_global_style_changes_to_flexcards_with_the_newport_design_system.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8cb767d9a39d225c39d74ed057318565d1747faf1b6f7144c84bbb1b6d2467da
description: For the managed package runtime, add any changes to the Newport Design System theme by uploading the theme in a Salesforce org. Install your theme so that all Flexcard designer users can use it to preview their Flexcards. Apply modifications to the Newport templates by adding a Static Resource that overrides the Newport preview wherever it is available.
products:
  - Omnistudio
release: "264"
---
# Deploy Global Style Changes to Flexcards with the Newport Design System (Managed Package)

For the managed package runtime, add any changes to the Newport Design System theme by uploading the theme in a Salesforce org. Install your theme so that all Flexcard designer users can use it to preview their Flexcards. Apply modifications to the Newport templates by adding a Static Resource that overrides the Newport preview wherever it is available.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Before You Begin

1. Edit the Newport Design System templates as needed. See [Apply Global Branding to Flexcards with the Newport Design System (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_apply_global_branding_to_flexcards_with_the_newport_design_system.htm&release=264.0.0&type=5 "For the managed package runtime, use the Newport Design System (NDS) to apply global style changes to Flexcards. The Newport Design System enables you to download, edit, and override the existing Newport CSS styles with your own customizations.").
2. Create a distribution folder containing your changes by issuing the following command: `npm run-script dist`. The command creates a zip file in the `/dist` directory.
3. In Salesforce, upload the zip file as a static resource. See [Defining Static Resources](https://help.salesforce.com/articleView?id=pages_static_resources_create.htm&amp;type=5&language=en_US).

1. In your Salesforce org, go to Setup and, in the Quick Find box, enter Custom Settings.
2. Find UISettings, click**Manage**, click **New** and configure the following settings:
    
    - **Name**: You must name this newportZipUrl for the changes to be applied.
    - **Key**: Enter any name.
    - **Value**: The relative URL for the static resource that contains your custom styles. To obtain the relative URL, go to the Static Resource (see 4 in the Before You Begin section), hover over the **View File** link, right-click and copy the URL. Enter the relative URL after the domain name, removing the question mark at the end. For example, the bold text would be copied in this URL: https://MyDomainName--c.vf.force.com**/resource/16679825000/vloc\_customNewport**?
3. Preview your Flexcard in the Flexcard Designer Preview tab.