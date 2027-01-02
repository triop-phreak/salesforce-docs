---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e6ad507bde9f8f8fdcde95cf5f861a888643ce8b5112925ddfc85bb6dd7833da
title: Install Local Development Server Plugin
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/quickstart/quickstart-lwc-debugging-setup.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/quickstart-lwc-debugging-setup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 21cede89b452f56bd6ee39259354bb7819a960b381d6069bc99e921ac615eb59
products:
  - Mobile App
---

# Install Local Development Server Plugin

Whether you’re debugging your component for iOS or Android, you must first install the LWC Development Server for mobile.

1.  In a terminal window in VS Code or Terminal, run the following command to ensure you’re using the latest version of Salesforce CLI.

    ```bash
    sf update
    ```

    **note:** If you encounter an error when updating Salesforce CLI, see [Update Salesforce CLI](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_setup_update_cli.htm) for troubleshooting instructions.

2.  In the same terminal window, run the following command to install the LWC Development Server for mobile.

    ```bash
    sf plugins install @salesforce/lwc-dev-server
    ```
