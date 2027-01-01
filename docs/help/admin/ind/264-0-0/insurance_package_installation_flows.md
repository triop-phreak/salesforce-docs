---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd7be07ce4fe849cfbd630e5dab8cb99545c6b8c3eec5be18089011ff9e743be
title: Package Installation Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_package_installation_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_package_installation_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a44f0e01d182e727e5ae3abc33a7a3f82a9dfb7ce557af4fa00103aac2382a3
description: Insurance uses managed and unmanaged packages that you install in a certain order. The number of packages you install depends on which features you plan to use.
products:
  - Insurance
release: "264"
---
# Package Installation Flows

Insurance uses managed and unmanaged packages that you install in a certain order. The number of packages you install depends on which features you plan to use.

## Basic Package Installation Flow

You install at least three packages to use Insurance.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)

Important Before you install a managed package, make sure you're ready to proceed. Salesforce doesn't support uninstalling managed packages.

![Diagram that shows package installation flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/b/basic_install_flow.png)

Install the packages in this order:

1. The Insurance and Vlocity Health Managed Package.
2. The Insurance and Vlocity Health Unmanaged Package.
3. The Vlocity Installation Assistant.

## Package Installation Flow with the Insurance Industries Extension Packages

To use all of the great features in our Insurance Industries Extension packages, you must have the required licenses.

If you're using Insurance, you must have a **Salesforce FSC** license, a **Policy Administration** license, and a **Claims Management** license.

![Diagram that shows package installation flow with Insurance Industries Extension package](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/updated_flow.png)

Install the packages in this order:

1. The Insurance and Vlocity Health Managed Package.
    
    This package contains data model extensions, Apex Insurance services, templates, cards, Lightning components, product modeling components, and rating engine components.
2. The Insurance Industries Extension Managed Package.
    
    This package contains Insurance components for use with Salesforce Financial Services Cloud. Install this package in addition to the standard managed package only if you use Salesforce Financial Services Cloud.
    
    If you have the add-on licenses for Policy Administration and Claims Management, you must enable these features before you install the Insurance Industries Extension Managed Package. From Setup, in the Quick Find box, enter **Insurance**, and then select **Insurance Settings**. Enable **Policy Administration** and **Claims Management**.
    
    ![Illustrates the Policy Administration and Claims Management Insurance Settings enabled](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/s-t/ins_setup_inssettings_poladmclaimsmgmt.png)
    
    If you use group benefits, see [Give Users Access to Group Benefits in the Salesforce Data Model](https://help.salesforce.com/s/articleView?id=ind.insurance_give_users_access_to_group_benefits.htm&release=264.0.0&type=5 "To use group benefits in the Salesforce data model, check your add-on licenses and permission set license assignments.").
3. The Vlocity Insurance and Vlocity Health Unmanaged Package.
    
    This package contains the Lightning record pages for the product modeling and rating UI, as well as UIs for quotes, policies, and other objects. A new version of the unmanaged package is available for select releases.
4. The Insurance FSC Unmanaged Package.
    
    This unmanaged package contains Digital Experience Site templates. To learn about using these templates, see [Set Up Your Digital Experience Site](https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_your_digital_experience_site_649987.htm&release=264.0.0&type=5 "Create an Experience site for your users using the templates provided in the Insurance FSC unmanaged package.").
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)
    
    Important
    
    If you decide to install the Insurance FSC Unmanaged Package, enable Digital Experience Sites first. See [Enable Digital Experiences](https://help.salesforce.com/articleview?id=experience.networks_enable.htm&type=5).
5. The Vlocity Installation Assistant.
    
    This unmanaged package contains the Vlocity Installation Assistant app, which walks you through installation and upgrade tasks. A new version of the Installation Assistant is available for select releases.

- **[Install Managed Packages for Insurance](https://help.salesforce.com/s/articleView?id=ind.insurance_install_managed_packages_asof242.htm&release=264.0.0&type=5)**  
    Managed packages are the first packages you install in your Insurance install or upgrade process.
- **[Install Unmanaged Packages for Insurance](https://help.salesforce.com/s/articleView?id=ind.insurance_install_unmanaged_packages_asof242.htm&release=264.0.0&type=5)**  
    The Insurance unmanaged package contains custom record pages. The Insurance FSC unmanaged package contains Digital Experience Site templates.
- **[Install the Vlocity Installation Assistant](https://help.salesforce.com/s/articleView?id=ind.insurance_install_the_installation_assistant_asof242.htm&release=264.0.0&type=5)**  
    To make it easier to configure Insurance after installing or upgrading, install the unmanaged package that contains the Installation Assistant.