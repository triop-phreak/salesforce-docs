---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f8937745e7307d262b6d084336e58891bcf8d8cf94b9c95b580085615c23c59a
title: Tableau Desktop and Tableau Prep Builder Deployment
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/blueprint/bp_client_software.md
canonical_url: https://help.tableau.com/current/blueprint/en-us/bp_client_software.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8c19312d1f9cf160d0b6d45df1af211fd99db843d42d89a196dd34f15db5c2c4
description: Blueprint guidance on deploying Tableau Desktop and Prep Builder to Creator-licensed users.
---
[Skip to main content](#main-content)

# Tableau Desktop and Tableau Prep Builder Deployment

> [!TIP]
> 
> This content is part of Tableau Blueprint—a maturity framework allowing you to zoom in and improve how your organization uses data to drive impact. To begin your journey, take our [assessment](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment).

Administrators will distribute and install [Tableau Desktop and Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_automate.htm) for Creator-licensed users. If you choose to create a packaged installation file, you can customize the install and not have any prompts for the end user during the install process. When you install Tableau Desktop or Tableau Prep Builder on a Windows or Mac computer, default database connectivity drivers are installed. For a complete list of default drivers, see [Before You Install](https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_intro.htm). If you prefer that some or all of these drivers not be installed, you can customize the list from the Customize pane in the installation program for Tableau Desktop. If [additional drivers](http://tableau.com/support/drivers) are needed beyond the default, they will need to be installed on each computer.

Virtual desktop support gives you the ability to optimize your installations of Tableau for non-persistent virtual desktops or for computers that are regularly re-imaged. With virtual desktop support enabled, Tableau license product keys or login-based license management are automatically deactivated after a predetermined amount of time if Tableau Desktop or Tableau Prep Builder cannot connect to a Tableau-hosted service that confirms the validity of the license. This means you do not need to perform a refresh or deactivation when using Tableau license product keys or login-based license management. For desktops using Tableau license product keys, the requirement is to periodically connect to the Internet. The requirement for login-based license management virtual desktop is to communicate with the Tableau Server. For more information, see [Configure Virtual Desktop Support](https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_license_deactivate.htm).

BEST PRACTICE RECOMMENDATION:

Using login-based license management is highly recommended to decrease the maximum activation errors, improve the Virtual Desktop experience, and remove the need to manage product keys.  

When using login-based license management, the ability to view Tableau Desktop usage is available on Tableau Server with a default Administrative view. If using product keys, it is possible to set up and configure Tableau Desktop License Reporting with instructions in [Configure Tableau Desktop License Reporting](https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_reporting_admin.htm) and continue the server-configuration as outlined in the License Tracking section.