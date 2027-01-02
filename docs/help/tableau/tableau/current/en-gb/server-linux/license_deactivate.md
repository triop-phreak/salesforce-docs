---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 04cdd230baa5cfc24f4101c3311eec8b02c4896a76e68f2f0396d279385c78b8
title: Deactivate Product Key
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/license_deactivate.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/license_deactivate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a15564098d153e8794485cc4e58aae56d640604a70993af2fd00f84ab375fb59
description: Deactivate a Tableau Server product key when needed.
---
[Skip to main content](#main-content)

# Deactivate Product Key

There are some scenarios where you must deactivate a product key:

- Changing a hardware configuration
- Changing product keys
- Moving a product key to a new installation

## Before you begin

Verify that you are removing the correct product key(s). You can view licence details by running [tsm licences list](https://help.tableau.com/current/server-linux/en-gb/cli_licenses_tsm.htm#TSMLicenseList) in the CLI.

1. Open TSM in a browser:
    
    https://<tsm-computer-name>:8850
2. Click **Configuration** and Licensing .
    
    ![Licensing window showing a licence that is expiring soon.](/tableau/current/en-gb/server-linux/en-gb/Img/license_deactivate.png)
3. Select the product key that you want to deactivate, and then click Deactivate Licence.
4. After the key is deactivated, restart Tableau Server.
    
    **Note:** If no other product keys remain activated before restarting, Tableau Server will not restart in a useable state. If this occurs, you will not be able to use Tableau Server until you activate a new product key in TSM.

1. Open a command prompt as administrator on the initial node (the node where TSM is installed).
2. Run the following commands:
    
    `tsm licenses deactivate --license-key <product-key>`
    
    `tsm restart`