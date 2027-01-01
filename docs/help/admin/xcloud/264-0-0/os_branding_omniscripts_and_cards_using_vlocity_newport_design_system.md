---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 96ff741d1357b9acad0b1afa3d700223e1e73b7fb297b30a8fe9e19ac83a72ce
title: Branding Omniscripts and Cards Using Vlocity Newport Design System (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_branding_omniscripts_and_cards_using_vlocity_newport_design_system.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_branding_omniscripts_and_cards_using_vlocity_newport_design_system.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e03c8d105fd3875cb34e0934debf3af71972987def41738ba21de213ffe27fc2
description: For the managed package runtime, customize the appearance and behavior of Omniscript elements and Card layouts using the Vlocity Newport Design System. Newport includes Storybook.js, a browser-based preview tool that enables you to see your changes in action.
products:
  - Omnistudio
release: "264"
---
# Branding Omniscripts and Cards Using Vlocity Newport Design System (Managed Package)

For the managed package runtime, customize the appearance and behavior of Omniscript elements and Card layouts using the Vlocity Newport Design System. Newport includes Storybook.js, a browser-based preview tool that enables you to see your changes in action.

Before you begin: If you are unfamiliar with using command-line interfaces, see

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

[Command Line 101](https://www.git-tower.com/learn/git/ebook/en/command-line/appendix/command-line-101).

System requirements:

- [Git](https://git-scm.com/book/en/v2/Getting-Started-Installing-Git) (git-scm documentation)
- [nodeJS v12.0 or higher](https://nodejs.org/en/download/package-manager/) (Node documentation)
- Gulp CLI: `npm install --global gulp-cli`

To install Newport and brand Omniscripts and Cards:

1. Clone **vlocityinc/newport-design-system** from [https://github.com/vlocityinc/newport-design-system](https://github.com/vlocityinc/newport-design-system) using a command-line interface. To see what components are provided by Newport, look at the contents of the `UI/components` directory.
2. From the [GitHub](https://github.com/vlocityinc/newport-design-system) page, perform the latest steps to install the correct dependencies.
3. After installation is complete, launch the Storybook.js preview by issuing the command `npm start`.
4. Review the documentation in the Storybook preview.
5. Add customizations to your theme. See [Customize Omniscripts and Flexcards with the Newport Design System (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_customize_omniscripts_and_flexcards_with_the_newport_design_system.htm&release=264.0.0&type=5 "For the managed package runtime, to customize the appearance of your Omniscripts or Flexcards, edit the CSS and HTML files in the UI subdirectory of the directory where you cloned Newport.").
6. Apply the Omniscript to individual Omniscripts or override the Newport theme for the entire org. See [Deploy and Apply Global Styling Changes using the Newport Design System (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_deploy_and_apply_global_styling_changes_using_the_newport_design_system.htm&release=264.0.0&type=5 "For the managed package runtime, apply modifications to the Newport design system by adding a Static Resource that overrides the Newport theme wherever it is available. Once uploaded, the Newport changes are applied to any Omniscripts using Newport.").

- **[Customize Omniscripts and Flexcards with the Newport Design System (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_customize_omniscripts_and_flexcards_with_the_newport_design_system.htm&release=264.0.0&type=5)**  
    For the managed package runtime, to customize the appearance of your Omniscripts or Flexcards, edit the CSS and HTML files in the `UI` subdirectory of the directory where you cloned Newport.
- **[Deploy and Apply Global Styling Changes using the Newport Design System (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_deploy_and_apply_global_styling_changes_using_the_newport_design_system.htm&release=264.0.0&type=5)**  
    For the managed package runtime, apply modifications to the Newport design system by adding a Static Resource that overrides the Newport theme wherever it is available. Once uploaded, the Newport changes are applied to any Omniscripts using Newport.
- **[Apply a Theme to a Single Omniscript using Visualforce (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_apply_a_theme_to_a_single_omniscript_using_visualforce.htm&release=264.0.0&type=5)**  
    For the managed package runtime, before Vlocity Spring '19, make your style changes available in Omniscript's Preview mode using Visualforce.