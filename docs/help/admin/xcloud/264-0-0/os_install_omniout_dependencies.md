---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9890105f3d8ef06b9598ff3e4442f0abefc96156d09bad9678632222e208d38e
title: Install OmniOut Dependencies (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_install_omniout_dependencies.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_install_omniout_dependencies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5a84628f2ff3c9f03c6ae5d3bf91dd4b952ed52fd1f7ff7ec382411433ac7ad
description: For the managed package runtime, configure and install the OmniOut dependencies using a command-line-tool. Install the tools necessary to build your OmniOut app and view it locally.
products:
  - Omnistudio
release: "264"
---
# Install OmniOut Dependencies (Managed Package)

For the managed package runtime, configure and install the OmniOut dependencies using a command-line-tool. Install the tools necessary to build your OmniOut app and view it locally.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Before You Begin

1. Download the LWC OmniOut static resource. See [Download the OmniOut Static Resource (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_download_the_omniout_static_resource.htm&release=264.0.0&type=5 "For the managed package runtime, download the OmniOut Static Resource from your Salesforce Org. The OmniOut static resource includes JS, HTML, CSS, and other files necessary for Omniscripts and Flexcards to run outside of Salesforce.").
2. Request an NPM repository access key from Salesforce Customer Support.
3. Understand how to run commands in a terminal. See [Command Line 101](https://www.git-tower.com/learn/git/ebook/en/command-line/appendix/command-line-101) (git-tower documentation).
4. Install npm. See [npm](https://docs.npmjs.com/cli/install) (npm documentation).

1. Uncompress the downloaded static resource.
2. In the uncompressed folder, open the **.npmrc** file and set **\_auth** equal to your NPM repository access key.
    
    ```
    _auth=Authentication_Key
                   
    ```
3. In a new terminal shell, install the npm packages by running the command `npm install`.
4. To run the development server, run the command `npm run watch` in the terminal console.
5. To view the demo application, access the local development server at **localhost:4002**.

What’s next:

- For Omniscripts, [Add an Omniscript Lightning Web Component to OmniOut (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_an_omniscript_lightning_web_component_to_omniout.htm&release=264.0.0&type=5 "For the managed package runtime, download and configure an Omniscript to use it off-platform in OmniOut. Download your Omniscript LWC from the LWC Omniscript Designer, add the component folder to the OmniOut project, and configure files for HTML and CSS.").
- For Flexcards, [Add a Flexcard LWC to OmniOut (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_flexcard_lwc_to_omniout.htm&release=264.0.0&type=5 "For the managed package runtime, download and configure a Flexcard to use it off-platform in your OmniOut project. Download your Flexcard LWC from the Flexcard Designer, add the component folder to the OmniOut project, and configure files for HTML and CSS.").