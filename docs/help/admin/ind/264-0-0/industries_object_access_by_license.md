---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cdf38ff98f971e2c899b5184e19ff1e0c098f06220e8dbdcea99c52088319d7e
title: Experience Cloud User Licenses for Industries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/industries_object_access_by_license.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.industries_object_access_by_license.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aac5c88a20cc5e1f23c0647f86b39e853ae2a6d7943efac7ecc408d773d55285
description: "An Experience Cloud license determines the baseline set of object access available to an Experience Cloud user. This page lists the object access you can grant to Experience Cloud users under each of these licenses: Customer Community, Customer Community Plus, Partner Community, and External Apps."
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Experience Cloud User Licenses for Industries

An Experience Cloud license determines the baseline set of object access available to an Experience Cloud user. This page lists the object access you can grant to Experience Cloud users under each of these licenses: Customer Community, Customer Community Plus, Partner Community, and External Apps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Each community license can make create, read, edit, or delete permissions available to Experience Cloud users for specific data objects. Assign user permissions for data access through a profile, permission set, or both.

Each license has a "login" version that provides identical access levels. If you experience any difficulties with a login license, contact your Salesforce representative.

Objects in **bold** are automatically available to users when the license is provisioned. All other objects must be assigned in a profile or permission set.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-industries_common-264-0-0-production-enus/100d1dcc-3f56-4ecd-81db-b14eddab9226/images/icon_note.png)

Note As a best practice, always clone the standard profile associated with a community license, and change object permissions as needed. If you want to limit the number of cloned profiles, use permission sets to assign object permissions.

For a list of objects provided by all Industries products, see [Industries Object Access by Community License](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/industries_object_access_by_license.htm)

#### See Also

- [Salesforce Help: Communities Licenses](https://help.salesforce.com/articleView?id=https://help.salesforce.com/articleView?id=users_license_types_communities.htm&language=en_US)
- [Salesforce Help: Lightning Communities Licenses](https://help.salesforce.com/articleView?id=users_license_types_communities_lightning_platform_details.htm&language=en_US)
- [Salesforce Help: Lightning Platform Starter and Plus](https://help.salesforce.com/articleView?id=https://help.salesforce.com/articleView?id=users_license_types_communities_lightning_platform_details.htm&language=en_US)