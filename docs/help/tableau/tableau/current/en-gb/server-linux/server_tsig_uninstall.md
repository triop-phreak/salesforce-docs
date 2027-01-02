---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 59fa59c2e1f65c89b39bbef12fcac3cd1ff84c5ee42ab4d537733deb1f50cfc6
title: Uninstall Tableau Server Independent Gateway
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/server_tsig_uninstall.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/server_tsig_uninstall.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0ddac18ad501502c48c5b85ea72a1c07d242d6b6588d75eaa24841d4ccd8e573
description: Uninstall Tableau Server Independent Gateway.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Uninstall Tableau Server Independent Gateway

This topic walks you through the process of uninstalling Tableau Server Independent Gateway.

## Uninstalling Independent Gateway

Uninstalling Independent Gateway is a two-step process:

1. Disable the Independent Gateway instance in Tableau Server using TSM.
    
    To disable Independent Gateway in Tableau Server, run this command at the command prompt of the initial Tableau Server node:
    
    tsm topology external-services gateway disable
2. Uninstall the Independent Gateway instance you are upgrading from the computer it is running on.
    
    To uninstall Independent Gateway from a Linux computer, run the `tableau-tsig-obliterate` script in the `/opt/tableau/tableau_tsig/packaged/scripts.<version_code>` directory. This will entirely remove Independent Gateway from the computer.
    
    sudo /opt/tableau/tableau\_tsig/packages/scripts.<version\_code>/tableau-tsig-obliterate -y -y -y

To uninstall an instance of Independent Gateway, remove it from the server cluster using TSM, and then, after Tableau Server is fully reconfigured, uninstall Independent Gateway from the computer where it was installed. When you use TSM to remove the instance from Tableau Server, TSM no longer sends any communication to the Independent Gateway instance, so Independent Gateway is unaware of any configuration changes. However, the Independent Gateway continues to respond based on the last known configuration and Tableau Server continues to accept those responses. You also need to remove the Independent Gateway instance from the computer it is running on.