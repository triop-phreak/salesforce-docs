---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d5ea69cc2f30d70e8c8a7ae48e448e325ee303a4a8b3c3b07ae453d3d02edf4
title: Considerations for Using Standard Groups and Households Feature and Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_groups_households_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_groups_households_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7df159ecce045ebec6cf6cb61a25491f382fade96e76941d440b91f01387bda3
description: Keep these considerations in mind if you’re currently using Groups and Households feature and related objects from the Financial Services Cloud managed package, and plan to use the standard Groups and Households feature and related objects, which is available to you without installing the managed package. Plan ahead to make the transition easier for your user teams, partners, and clients.
products:
  - Financial Services
release: "264"
---
# Considerations for Using Standard Groups and Households Feature and Objects

Keep these considerations in mind if you’re currently using Groups and Households feature and related objects from the Financial Services Cloud managed package, and plan to use the standard Groups and Households feature and related objects, which is available to you without installing the managed package. Plan ahead to make the transition easier for your user teams, partners, and clients.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

- If you’re currently using Groups or Households related objects from the Financial Services Cloud managed package, plan your metadata and data migration before you start using standard objects. Use the [API name mapping](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_groups_pkg_to_std_object_mapping.htm&type=5&language=en_US) between the managed package and standard objects to effectively use the objects without any confusion or discrepancies.
- Thoroughly review the documentation for the standard objects to understand the fields, picklists, and any other details.
- Consider the effort and complexity involved in customizing the objects to suit your business needs.
- You can use the standard Groups and Household feature to create, edit, and delete groups. However, merge or split groups isn’t supported.
- To create a group, you can start the guided flow by clicking **New Group** on an account or party relationship group record page.