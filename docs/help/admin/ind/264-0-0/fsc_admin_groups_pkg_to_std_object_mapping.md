---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 262ddb70ed73e19f335dbda9d738ab03b30acd1b02ed83fe274df475ea924526
title: Object Mapping for Groups and Households Related Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_groups_pkg_to_std_object_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_groups_pkg_to_std_object_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51218350fd956736cc812197a21e081ced4b3458e1f1dcbbb44467eff67ad57a
description: Use the API name mapping between the managed package and standard objects to effectively use the objects without discrepancies.
products:
  - Financial Services
release: "264"
---
# Object Mapping for Groups and Households Related Objects

Use the API name mapping between the managed package and standard objects to effectively use the objects without discrepancies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

When the Group Membership setting is turned on and you have the Financial Services Cloud managed package installed, both standard objects and objects from the managed package are visible in your org. To avoid inconsistencies, it's important to consistently use either the Financial Services Cloud managed package objects or the standard objects when setting up the Groups or Households and related features

The object and field mapping between the managed package and the standard data model helps you streamline your metadata and data migration process. The mapping also helps you achieve seamless integration between managed packages and standard objects, fostering smooth data exchange and communication across various systems.

If you’re currently using Groups or Households related objects from the Financial Services Cloud managed package, plan your metadata and data migration before you start using standard objects.

Object Mapping  
| MANAGED PACKAGED | STANDARD |
| --- | --- |
| FinServ\_\_AccountAccountRelation\_\_c | AccountAccountRelation |
| FinServ\_\_ContactContactRelation\_\_c | ContactContactRelation |
| FinServ\_\_ReciprocalRole\_\_c | PartyRoleRelation |
| Account (Record Type) | PartyRelationshipGroup |