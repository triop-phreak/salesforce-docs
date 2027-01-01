---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a4a6ab87bb6abf10a9811c2b03c109225f00d6d290a70d78d8eaf03c0033949
title: Deploy and Apply Global Styling Changes using the Newport Design System (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_deploy_and_apply_global_styling_changes_using_the_newport_design_system.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_deploy_and_apply_global_styling_changes_using_the_newport_design_system.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e8201305f143191e4b1cab511687ff5785153fc778155c6416ca26d180bbed4b
description: For the managed package runtime, apply modifications to the Newport design system by adding a Static Resource that overrides the Newport theme wherever it is available. Once uploaded, the Newport changes are applied to any Omniscripts using Newport.
products:
  - Omnistudio
release: "264"
---
# Deploy and Apply Global Styling Changes using the Newport Design System (Managed Package)

For the managed package runtime, apply modifications to the Newport design system by adding a Static Resource that overrides the Newport theme wherever it is available. Once uploaded, the Newport changes are applied to any Omniscripts using Newport.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Before You Begin

1. Download the Newport Design System. See [Apply Global Branding to Omniscripts (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_apply_global_branding_to_omniscripts.htm&release=264.0.0&type=5 "For the managed package runtime, apply global style changes to Omniscripts by using the Newport Design System, which you can download and use to edit and override existing Newport CSS styling.").
2. Create a distribution folder containing your changes by issuing this command: **npm run-script dist**
3. In versions before Vlocity Spring '19, change (cd) to the dist folder and zip its contents. (Do not zip the top-level dist folder: cd into it and zip its contents.)
4. In Salesforce, upload the zip file as a static resource.

1. In your Salesforce org, go to Setup and, in the Quick Find box, enter Custom Settings.
2. Find UISettings, click**Manage**, click **New** and configure the following settings:
    
    - **Name**: You must name this newportZipUrl for the changes to be applied.
    - **Key**: Enter any name.
    - **Value**: The relative URL for the static resource that contains your custom styles. To obtain the relative URL, go to the Static Resource (see 4 in the Before You Begin section), hover over the **View File** link, right-click and copy the URL. Enter the relative URL after the domain name, removing the question mark at the end. For example, the bold text would be copied in this URL: https://MyDomainName--c.vf.force.com**/resource/16679825000/vloc\_customNewport**?
3. Preview your Omniscript and select the Newport page from the dropdown in the upper-right corner to preview your changes.