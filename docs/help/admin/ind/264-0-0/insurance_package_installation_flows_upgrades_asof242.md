---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1acc9b9f8f55ae0720e8851f312d976308d290bed46eb7e5bb3bc9eef780af05
title: Package Installation Flows for Insurance Upgrades
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_package_installation_flows_upgrades_asof242.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_package_installation_flows_upgrades_asof242.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bfb2e68ae612793e46c99b9df9b9ac30f63af5270d20d5558b35f117c4847a74
description: Your release includes new managed packages. If you plan to use the Insurance Industries Extension package, you have two managed packages to install. Otherwise, you have just one package to install.
products:
  - Insurance
release: "264"
---
# Package Installation Flows for Insurance Upgrades

Your release includes new managed packages. If you plan to use the Insurance Industries Extension package, you have two managed packages to install. Otherwise, you have just one package to install.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)

Important Before you install a managed package, make sure you're ready to proceed. Salesforce doesn't support uninstalling managed packages.

## Package Installation Flow with the Insurance Industries Extension Packages

To use all of the great features in our Insurance Industries Extension package, you must have the required licenses.

If you're using Insurance, you must have a **Salesforce FSC** license, a **Policy Administration** license, and a **Claims Management** license.

Complete tasks in this order:

1. Install the Insurance and Vlocity Health Managed Package.
    
    This package contains data model extensions, Apex Insurance services, templates, cards, Lightning components, product modeling components, and rating engine components.
2. Install the Insurance Industries Extension Managed Package.
    
    This package contains Insurance components for use with Salesforce Financial Services Cloud. Install this package in addition to the standard managed package only if you use Salesforce Financial Services Cloud.
    
    If you have the add-on licenses for Policy Administration and Claims Management, you must enable these features before you install the Insurance Industries Extension Managed Package. From Setup, in the Quick Find box, enter **Insurance**, and then select **Insurance Settings**. Enable **Policy Administration** and **Claims Management**.
    
    ![Illustrates the Policy Administration and Claims Management Insurance Settings enabled](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/s-t/ins_setup_inssettings_poladmclaimsmgmt.png)
    
    If you use group benefits, see [Give Users Access to Group Benefits in the Salesforce Data Model](https://help.salesforce.com/s/articleView?id=ind.insurance_give_users_access_to_group_benefits.htm&release=264.0.0&type=5 "To use group benefits in the Salesforce data model, check your add-on licenses and permission set license assignments.").