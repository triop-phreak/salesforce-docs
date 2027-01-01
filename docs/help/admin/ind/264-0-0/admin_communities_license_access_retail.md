---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3963d3e99d5b89cb018c1d45b7e232d991ee4c551094e0d07407b248fcbf176a
title: Objects Available to Experience Cloud Users (Base Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_communities_license_access_retail.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_communities_license_access_retail.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 078914b5bb26f601e89286dc868876b86649c927df8e150d93fc5036d7136cec
description: An Experience Cloud license determines the baseline feature access for an Experience Cloud user. Users with the Experience Cloud license can create, read, edit, or delete permissions for the data objects on the Experience Cloud site. Assign user permissions for these objects through a profile, permission set, or both.
products:
  - Consumer Goods
release: "264"
---
# Objects Available to Experience Cloud Users (Base Model)

An Experience Cloud license determines the baseline feature access for an Experience Cloud user. Users with the Experience Cloud license can create, read, edit, or delete permissions for the data objects on the Experience Cloud site. Assign user permissions for these objects through a profile, permission set, or both.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

This page lists the object access you can grant to Experience Cloud users under these licenses:

- Customer Community
- Customer Community Plus

Each license has a login version that provides identical access levels. If you experience any difficulties with a login license, contact your Salesforce representative.

We recommend that you clone the standard profile associated with a community license, and change object permissions as necessary. To limit the number of cloned profiles, use permission sets to assign object permissions.

  
| Entity | Customer Community | Customer Community Plus |
| --- | --- | --- |
| AssessmentIndicatorDefinition | Create, Read, Edit | Create, Read, Edit, Delete |
| AssessmentTask | Create, Read, Edit, Delete | Create, Read, Edit, Delete |
| AssessmentTaskContentDocument | Create, Read, Edit | Create, Read, Edit, Delete |
| AssessmentTaskDefinition | Create, Read, Edit | Create, Read, Edit, Delete |
| AssessmentTaskIndDefinition | Create, Read, Edit | Create, Read, Edit, Delete |
| Assortment | Read | Create, Read, Edit |
| AssortmentProduct | Read | Create, Read, Edit |
| DeliveryTask | Create, Read, Edit | Create, Read, Edit, Delete |
| InStoreLocation | Create, Read | Create, Read, Edit |
| Promotion | Read | Create, Read, Edit |
| PromotionChannel | Read | Create, Read, Edit |
| PromotionProduct | Read | Create, Read, Edit |
| PromotionProductCategory | Create, Read | Create, Read, Edit |
| RetailLocationGroup | Create, Read | Create, Read, Edit |
| RetailStore | Create, Read | Create, Read, Edit |
| RetailStoreGroupAssignment | Create, Read, Edit, Delete | Create, Read, Edit, Delete |
| RetailStoreKpi | Create, Read | Create, Read, Edit |
| RetailVisitKpi | Create, Read, Edit, Delete | Create, Read, Edit, Delete |
| StoreActionPlanTemplate | Create, Read | Create, Read, Edit, Delete |
| StoreAssortment | Read | Create, Read, Edit |
| StoreProduct | Read | Create, Read, Edit |
| VehicleUserAssignment | Create, Read, Edit, Delete | Create, Read, Edit, Delete |
| Visit | Create, Read, Edit, Delete | Create, Read, Edit, Delete |
| VisitedParty | Create, Read | Create, Read, Edit |
| Visitor | Create, Read | Create, Read, Edit |