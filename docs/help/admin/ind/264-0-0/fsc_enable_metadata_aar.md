---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: faf2459c4d4d6ca0b5ed16ec76d2e8e2b47194054cb39f9ec2c107ef62ad364c
title: Enable Management of the Group’s Relationships with Other Groups (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_enable_metadata_aar.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_enable_metadata_aar.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0dfb81d4624d5e3cf615a1f436f54371eba8a951801fddba20dbf33ce3a82092
description: Use the Enable Relationship Group Hierarchy custom metadata types to enable expanded relationship group hierarchies.
products:
  - Financial Services
release: "264"
---
# Enable Management of the Group’s Relationships with Other Groups (Managed Package)

Use the Enable Relationship Group Hierarchy custom metadata types to enable expanded relationship group hierarchies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

Before you set up this feature, review these considerations:

- When the Enable Relationship Group Hierarchy feature flag setting is active, when you create an Account-Account relationship with association type Group, the inverse Account-Account relationship association type record is Member.
- When the Enable Relationship Group Hierarchy feature flag setting is active, when you create an Account-Account relationship with association type Member, the inverse Account-Account relationship association type record is Group.
- When the Enable Relationship Group Hierarchy feature flag setting is disabled, when you create an Account-Account relationship with association type Member, the inverse Account-Account relationship association type record is Member.
- When the Enable Relationship Group Hierarchy feature flag setting is disabled, when you create an Account-Account relationship with association type Group, the inverse Account-Account relationship association type record is Group.

1. From Setup, in the Quick Find box, enter Custom Metadata, and then select **Custom Metadata Types**.
2. Select **Manage Records** for Feature Flag Settings.
3. Select **Edit** for the **Enable Relationship Group Hierarchy** custom metadata type.
4. Select Active and then save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note If you don’t see the Active checkbox, add it to the page layout of Feature Flag Setting.

#### See Also

- [Update the Feature Flag Setting Page Layout (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_update_feature_flag_setting.htm&release=264.0.0&type=5 "Financial Services Cloud offers advanced features to improve performance and workflow. You’ll find these features grouped under Feature Flag Setting in the Custom Metadata Types page. Use these settings to customize your org for your business needs. Add the Active checkbox to the Feature Flag Setting page layout.")