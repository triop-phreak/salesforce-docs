---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 586b9476d13cec6c836ee9172266f25ae69bf555b99832bc73bd1f55c32614be
title: Map Fields with the Object Hierarchy Mapping Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_object_category_hierarchy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_object_category_hierarchy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0874e8d0a7bfbe5b40fc602e4438ced10713612e83578b372c96e0f55ef57ee4
description: Create field mappings between objects for the ConvertToSalesAgreement and EligibleProgramRebateType usage types, to help you set up your data in Manufacturing Cloud. These mappings can help account managers define relationships between Opportunities and Sales Agreement objects used during the conversion of opportunities to sales agreements. Or define relationships between Transaction Journal and aggregate objects used in Rebate Management.
products:
  - Manufacturing
release: "264"
---
# Map Fields with the Object Hierarchy Mapping Package

Create field mappings between objects for the ConvertToSalesAgreement and EligibleProgramRebateType usage types, to help you set up your data in Manufacturing Cloud. These mappings can help account managers define relationships between Opportunities and Sales Agreement objects used during the conversion of opportunities to sales agreements. Or define relationships between Transaction Journal and aggregate objects used in Rebate Management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

The Object Hierarchy Mapping package lets you:

- Define mappings for the ConvertToSalesAgreement and EligibleProgramRebateType usage types in the provided Configure Mappings tab.
- Save and download your mappings to a ZIP file containing the .settings and package.xml files.
- Deploy your mappings directly in your org using the ObjectHierarchyRelationship Metadata API.

To install the Object Hierarchy Mapping package, you need a special Learning trial org. See [Create a Manufacturing Cloud Trial Org](https://help.salesforce.com/s/articleView?id=ind.mfg_learn_trial_orgs.htm&release=264.0.0&type=5 "Get hands-on experience with Manufacturing Cloud and Rebate Management in a full-featured trial experience. Trial orgs are intended for proof of concept and guided self-exploration. Trial orgs expire in 30 days.").

## Get Started

- **[Install the Object Hierarchy Mapping Package](https://help.salesforce.com/s/articleView?id=ind.mfg_object_hierarchy_mapping_installation.htm&release=264.0.0&type=5)**  
    To get started, install the Object Hierarchy Mapping unmanaged package in your org.
- **[Set Up and Configure Object Hierarchy Mapping](https://help.salesforce.com/s/articleView?id=ind.mfg_object_hierarchy_mapping_config.htm&release=264.0.0&type=5)**  
    To use Object Hierarchy Mapping, create a connected app enabled for OAuth. With this connected app, you can create, save, and deploy your mappings. Basically, you’re creating an app to use an app. Don’t worry, we walk you through the steps.
- **[Create and Deploy Field Mappings with Object Hierarchy Relationship](https://help.salesforce.com/s/articleView?id=ind.mfg_object_hierarchy_mapping_use_object_hierarchy_app.htm&release=264.0.0&type=5)**  
    Use the Configure Mappings tab to create field mappings between objects, including custom ones, and deploy the mappings in your org.