---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 95034d53a4e56e44731a0ff3d36e27efd4d25acd769e19f470eb832db31371ac
title: Tableau Desktop and Tableau Prep Builder deployment
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/blueprint/bp_client_software.md
canonical_url: https://help.tableau.com/current/blueprint/en-gb/bp_client_software.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6a66ada807e1f6647ad75b0aa0421d1bbe13d723752a8033c23afe2b2776a1c1
description: Blueprint guidance on deploying Tableau Desktop and Prep Builder to Creator-licensed users.
---
[Skip to main content](#main-content)

# Tableau Desktop and Tableau Prep Builder deployment

> [!TIP]
> 
> This content is part of Tableau Blueprint – a maturity framework allowing you to zoom in and improve how your organisation uses data to drive impact. To begin your journey, take our [assessment](https://www.tableau.com/en-gb/learn/webinars/tableaus-blueprint-self-assessment).

Administrators will distribute and install [Tableau Desktop and Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/en-gb/desktop_deploy_automate.htm) for Creator-licensed users. If you choose to create a packaged installation file, you can customise the installation and not have any prompts for the end user during the install process. When you install Tableau Desktop or Tableau Prep Builder on a Windows or Mac computer, default database connectivity drivers are installed. For a complete list of default drivers, see [Before you install](https://help.tableau.com/current/desktopdeploy/en-gb/desktop_deploy_intro.htm). If you prefer that some or all of these drivers not be installed, you can customise the list from the Customise pane in the installation program for Tableau Desktop. If [additional drivers](http://tableau.com/en-gb/support/drivers) are needed beyond the default, they will need to be installed on each computer.

Virtual desktop support gives you the ability to optimise your installations of Tableau for non-persistent virtual desktops or for computers that are regularly re-imaged. With virtual desktop support enabled, Tableau licence product keys or login-based licence management are automatically deactivated after a predetermined amount of time if Tableau Desktop or Tableau Prep Builder cannot connect to a Tableau-hosted service that confirms the validity of the licence. This means you do not need to perform a refresh or deactivation when using Tableau licence product keys or login-based licence management. For desktops using Tableau licence product keys, the requirement is to periodically connect to the Internet. The requirement for login-based licence management virtual desktop is to communicate with the Tableau Server. For more information, see [Configure Virtual Desktop Support](https://help.tableau.com/current/desktopdeploy/en-gb/desktop_deploy_license_deactivate.htm).

BEST PRACTICE RECOMMENDATION:

Using login-based licence management is highly recommended to decrease the maximum activation errors, improve the Virtual Desktop experience and remove the need to manage product keys.  

When using login-based licence management, the ability to view Tableau Desktop usage is available on Tableau Server with a default Administrative view. If using product keys, it is possible to set up and configure Tableau Desktop Licence Reporting with instructions in [Configure Tableau Desktop Licence Reporting](https://help.tableau.com/current/desktopdeploy/en-gb/desktop_deploy_reporting_admin.htm) and continue the server-configuration as outlined in the Licence Tracking section.