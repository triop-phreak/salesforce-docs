---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 77b87bd88cbcc30b452dbc9d860c89960fbc6d1210a7efb78fda812f86555e4d
title: Apply Global Branding to Flexcards with the Newport Design System (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_apply_global_branding_to_flexcards_with_the_newport_design_system.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_apply_global_branding_to_flexcards_with_the_newport_design_system.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c6984868e91e7fb5b279559cb5026dd65dfba966c521be8a1d26dab2bea85f3
description: For the managed package runtime, use the Newport Design System (NDS) to apply global style changes to Flexcards. The Newport Design System enables you to download, edit, and override the existing Newport CSS styles with your own customizations.
products:
  - Omnistudio
release: "264"
---
# Apply Global Branding to Flexcards with the Newport Design System (Managed Package)

For the managed package runtime, use the Newport Design System (NDS) to apply global style changes to Flexcards. The Newport Design System enables you to download, edit, and override the existing Newport CSS styles with your own customizations.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Before You Begin

1. Create a new Flexcard, and select Newport as the **Theme**. See [Create a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, configure basic settings and data source options when creating a Flexcard in the Flexcard Designer. After creating a Flexcard you can update additional options and start building your user experience.").
2. If you are unfamiliar with using command-line interfaces, see [Command Line 101](https://www.git-tower.com/learn/git/ebook/en/command-line/appendix/command-line-101) (git-tower documentation).
3. System Requirements:
    
    - [Git](https://git-scm.com/book/en/v2/Getting-Started-Installing-Git) (git-scm documentation)
    - [nodeJS v12.0 or higher](https://nodejs.org/en/download/package-manager/) (Node documentation)
    - Gulp CLI: `npm install --global gulp-cli`

1. Ensure that Node and NPM are installed on your local computer using the commands NPM outlines in their documentation [https://www.npmjs.com/get-npm](https://www.npmjs.com/get-npm). If you do not have Node or NPM, download them from [https://nodejs.org/en/download/](https://nodejs.org/en/download/).
2. Clone **vlocityinc/newport-design-system** from [https://github.com/vlocityinc/newport-design-system](https://github.com/vlocityinc/newport-design-system) using a command-line interface. To see which components are provided by Newport, look at the `UI/components` directory.
3. From the [GitHub](https://github.com/vlocityinc/newport-design-system) page, perform the latest steps to install the correct dependencies.
4. After installation is complete, launch the Storybook.js preview by issuing the command `npm start`.
5. Review the documentation in the Storybook preview.
6. Modify the CSS as needed.

What’s next: Deploy the CSS to your Salesforce org. See [Deploy Global Style Changes to Flexcards with the Newport Design System (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_deploy_global_style_changes_to_flexcards_with_the_newport_design_system.htm&release=264.0.0&type=5 "For the managed package runtime, add any changes to the Newport Design System theme by uploading the theme in a Salesforce org. Install your theme so that all Flexcard designer users can use it to preview their Flexcards. Apply modifications to the Newport templates by adding a Static Resource that overrides the Newport preview wherever it is available.").