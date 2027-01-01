---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e1280ef4abb87715f1737826fbc74e268c55bdeb074d93831ddd35edda28a20
title: Configure Reciprocal Roles (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_config_reciprocal_roles.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_config_reciprocal_roles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0084f9758dab7b89f942d0e25bfb9b3d01d668b2153da2ec74920b7fc4dfc76
description: Within a relationship, a reciprocal role describes the role of one entity relative to another entity. For example, Client and Power of Attorney, or Proprietor and Business. We’ve provided a set of commonly used reciprocal role records. You can edit them to specify more granular roles for extended families, specific types of attorneys, or various professional affiliations.
products:
  - Financial Services
release: "264"
---
# Configure Reciprocal Roles (Managed Package)

Within a relationship, a reciprocal role describes the role of one entity relative to another entity. For example, Client and Power of Attorney, or Proprietor and Business. We’ve provided a set of commonly used reciprocal role records. You can edit them to specify more granular roles for extended families, specific types of attorneys, or various professional affiliations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

1. From the App Launcher, find and open the Reciprocal Roles tab.
2. From the list view dropdown menu, select **All** to view the reciprocal roles. The roles provided are:
    
     
    | Role | Inverse Role |
    | --- | --- |
    | Accountant | Client |
    | Business | Proprietor |
    | Business | Client |
    | Client | Accountant |
    | Client | Lawyer |
    | Client | Power of Attorney |
    | Client | Business |
    | Dependent | Parent |
    | Ex-Spouse | Ex-Spouse |
    | Extended Family | Extended Family |
    | Grandchild | Grandparent |
    | Grandparent | Grandchild |
    | Lawyer | Client |
    | Parent | Dependent |
    | Parent Company | Subsidiary |
    | Power of Attorney | Client |
    | Proprietor | Business |
    | Sibling | Sibling |
    | Spouse | Spouse |
    | Subsidiary | Parent Company |
3. Edit these reciprocal roles as needed. If you add a reciprocal role record and select **Create Inverse Role**, Salesforce creates a corresponding record that has the values for Role and Inverse swapped.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note The predefined reciprocal roles are available only in English.

#### See Also

- [_Salesforce Help_: Configure Reciprocal Roles](https://help.salesforce.com/articleView?id=admin_households_config_reciprocal_roles.htm&language=en_US)
- [What Is a Relationship in Financial Services Cloud?](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_model_relationship.htm&release=264.0.0&type=5 "In addition to recording complex, multi-party relationships using groups, Financial Services Cloud also models one-to-one relationships between people and businesses. These relationships help you understand spheres of influence and spans of control.")