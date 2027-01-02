---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d558d14bce09924d953c6e791c2b778d6c82dd984fa95b9d99122d250900bf77
title: Uninstall Tableau Server Independent Gateway
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/server_tsig_uninstall.md
canonical_url: https://help.tableau.com/current/server/en-us/server_tsig_uninstall.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bd8e2bb02a1a6e97efcc344264bef4e4f4e7ec25ac0ccb9b2a1e655fb1c5d6bd
description: Uninstall Tableau Server Independent Gateway.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Uninstall Tableau Server Independent Gateway

This topic walks you through the process of uninstalling Tableau Server Independent Gateway.

## Uninstalling Independent Gateway

Uninstalling Independent Gateway is a two step process:

1. Disable the Independent Gateway instance in Tableau Server using TSM.
    
    To disable Independent Gateway in Tableau Server, run this command at the command prompt of the initial Tableau Server node:
    
    tsm topology external-services gateway disable
2. Uninstall the Independent Gateway instance you are upgrading from the computer it is running on.
    
    To uninstall Independent Gateway from a Windows computer, run the Setup program and select Uninstall. When the Setup program finishes Independent Gateway has been uninstalled.

To uninstall an instance of Independent Gateway, remove it from the server cluster using TSM, and then, after Tableau Server is fully reconfigured, uninstall Independent Gateway from the computer where it was installed. When you use TSM to remove the instance from Tableau Server, TSM no longer sends any communication to the Independent Gateway instance, so Independent Gateway is unaware of any configuration changes. but the Independent Gateway continues to respond based on the last known configuration and Tableau Server continues to accept those responses. You also need to remove the Independent Gateway instance from the computer it is running on.