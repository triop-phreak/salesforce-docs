---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1b5e02a581e20e6d0c0037cb3e8046c78a114dbfb695b34e9f4c1a7d578153ed
title: Deactivate Product Key
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server-linux/license_deactivate.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-us/license_deactivate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 71e38c3c223d9571536b2786777eb609d7647178d4e1e17f760b537ef08ede5f
description: Deactivate a Tableau Server product key when needed.
---
[Skip to main content](#main-content)

# Deactivate Product Key

There are some scenarios where you must deactivate a product key:

- Changing a hardware configuration
- Changing product keys
- Moving a product key to a new installation

## Before you begin

Verify that you are removing the correct product key(s). You can view license details by running [tsm licenses list](https://help.tableau.com/v0.0/server-linux/en-us/cli_licenses_tsm.htm#TSMLicenseList) in the CLI.

1. Open TSM in a browser:
    
    https://<tsm-computer-name>:8850
2. Click **Configuration** and Licensing .
    
    ![Licensing window showing a license that is expiring soon.](/tableau/next/en-us/server-linux/en-us/Img/license_deactivate.png)
3. Select the product key that you want to deactivate, and then click Deactivate License.
4. After the key is deactivated, restart Tableau Server.
    
    **Note:** If no other product keys remain activated before restarting, Tableau Server will not restart in a useable state. If this occurs, you will not be able to use Tableau Server until you activate a new product key in TSM.

1. Open a command prompt as administrator on the initial node (the node where TSM is installed).
2. Run the following commands:
    
    `tsm licenses deactivate --license-key <product-key>`
    
    `tsm restart`