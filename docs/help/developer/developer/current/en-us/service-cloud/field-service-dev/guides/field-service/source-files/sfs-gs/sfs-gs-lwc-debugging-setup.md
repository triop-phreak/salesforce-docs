---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b2c93ed7ae946a458c7b317cb691c984ee082ff565c8a4379820c90e618d123a
title: Install Local Development Server Plugin
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/sfs-gs/sfs-gs-lwc-debugging-setup.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/sfs-gs-lwc-debugging-setup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fcab2cb15a17ec85c09fde511ff1b66af42000e2e3d3a3e1183262ee401f2e84
products:
  - Field Service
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


