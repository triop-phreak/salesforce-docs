---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5e307f13343fa713c9cb78d97e6fdf6bb09ffef9347f73cc98f6a2a14dd6cf6
title: Install Grants Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/gm_install_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.gm_install_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0557dac8dbae5be13f6dc96e87bdf1e3cd837ac822d39be0aa5d04ea62f08045
description: Learn about Grants Management, what is included, prerequisites, which installer to use, and how to install.
products:
  - Nonprofit
release: "264"
---
# Install Grants Management

Learn about Grants Management, what is included, prerequisites, which installer to use, and how to install.

- **[What's Included](https://help.salesforce.com/s/articleView?id=sfdo.gm_install_parent.htm&release=264.0.0&type=5)**  
    When you install Grants Management, you get a managed package that contains essential metadata and custom code. It’s important to note that you can’t modify the components, such as objects and fields. They're locked with limited edit access so that the managed package can be upgraded later.
- **[Prerequisites](https://help.salesforce.com/s/articleView?id=sfdo.gm_install_parent.htm&release=264.0.0&type=5)**  
    Before you install Grants Management, make sure you have the required licenses and settings turned on.
- **[Decide Which Installer to Use](https://help.salesforce.com/s/articleView?id=sfdo.gm_install_parent.htm&release=264.0.0&type=5)**  
    Setting up a new grantmaking portal can be intimidating. We have two installers to choose from depending on your experience setting up Digital Experiences and sharing sets.
- **[Install Grants Management](https://help.salesforce.com/s/articleView?id=sfdo.gm_install_parent.htm&release=264.0.0&type=5)**  
    After you confirm that you have the prerequisites, you’re ready to install Grants Management.

## What's Included

When you install Grants Management, you get a managed package that contains essential metadata and custom code. It’s important to note that you can’t modify the components, such as objects and fields. They're locked with limited edit access so that the managed package can be upgraded later.

For details about managed and unmanaged packages, see [Understanding Packages](https://help.salesforce.com/articleview?id=sharing_apps.htm) in Salesforce Help.

## Prerequisites

Before you install Grants Management, make sure you have the required licenses and settings turned on.

- Licenses for Grants Management and Customer Community Plus Login purchased through your account executive. You won't be able to install Grants Management without these licenses. If you aren't sure what license you have, see [View Your Organization’s Feature Licenses](https://help.salesforce.com/articleview?id=users_viewing_feature_licenses.htm&type=5) in Salesforce Help.

- Lightning Experience enabled in your org. See [How to Transition to Lightning Experience](https://help.salesforce.com/s/articleview?id=sf.lex_welcome_to_lex.htm) in Salesforce Help.
- Digital Experiences enabled in your org. See [Enable Digital Experiences](https://help.salesforce.com/articleview?id=experience.networks_enable.htm&type=5) in Salesforce Help.
- My Domain enabled in your org. See [My Domain](https://help.salesforce.com/articleview?id=domain_name_overview.htm) in Salesforce Help.
- Chatter enabled in the your org. See [Chatter Settings](https://help.salesforce.com/articleview?id=collab_enable.htm&type=5) in Salesforce Help.

## Decide Which Installer to Use

Setting up a new grantmaking portal can be intimidating. We have two installers to choose from depending on your experience setting up Digital Experiences and sharing sets.

You can choose either the _Grants Management_ installer_,_ which includes limited configuration, or the _Grants Management and Build Community_ installer, which includes base features and additional configurations to help you quickly set up your portal.

Use the _Grants Management_ installer if you have unique processes and are comfortable configuring Digital Experiences and sharing sets. This includes core features of Grants Management , including:

Use the _Grants Management and Build Community_ installer if you want additional Digital Experience configuration and a preconfigured sharing set. This includes core features of Grants Management as well as:

- A grantseeker profile (Grantseeker Plus Login) with preconfigured object and field permissions that gives the grantseeker access to apply for funding.
- The Manage Grants, Invitation Wizard, and Manage - Verifications permission sets. These need to be individually assigned to users for full access to Grants Management .
- Several flows that automate steps in the application process for a grantseeker.
- Quick actions to streamline navigation and provide powerful functionality to both grantmakers and grantseekers.

- A grantseeker sharing set that gives the grantseeker profile the ability to view their Funding Requests and assigned Requirements.
- A new Experience Cloud site leveraging the Grantee Portal site template. This site template is preconfigured with fictitious information you can update and quickly launch your grantee portal.

## Install Grants Management

After you confirm that you have the prerequisites, you’re ready to install Grants Management.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/images/icon_important.png)

Important An Enterprise or Unlimited Edition org with one of the following licenses is required to install Grants Management: Sales Cloud, Service Cloud, or a Restricted Use License for Service Cloud _and_ Customer Community Plus Login Licenses. Reach out to your Salesforce account executive to learn more

For usage restrictions that apply to this product, see the information for Service Cloud [in this document](https://www.salesforce.com/content/dam/web/en_us/www/documents/legal/misc/sales-service-contractual-restrictions.pdf).

Salesforce recommends installing in a Sandbox environment or a Developer org before installing into a Production org. For more information, see [Create a Sandbox](https://help.salesforce.com/articleview?id=data_sandbox_create.htm&type=5) in Salesforce Help.

1. Log out of all other Salesforce orgs. We recommend using an incognito window to ensure you install in the correct org.
2. Go to the [Grants Management installer page](https://install.salesforce.org/products/grants-management)
3. Click **Log In** and select either **Production or Developer Org** or **Sandbox Org**.
4. Click **Install Grants Management and Build Community - View Details** to use the advanced configuration installer. Click **Install Grants Management - View Details** to use the base installer.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/images/icon_note.png)
    
    Note Learn about the difference in installers in [Decide What Installer to Use](https://help.salesforce.com/s/articleview?id=sfdo.gm_install_parent.htm).
5. Click **Allow**.
6. Click **Install**. You'll see a confirmation when the installation is complete.
7. To access the installed org, click **View Org**.