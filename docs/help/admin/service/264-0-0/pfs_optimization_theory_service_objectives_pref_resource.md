---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6072c3bee26338b6270f1807998241009d450da9acfefd73719a2c9727aaed53
title: Preferred Resource Service Objective
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_optimization_theory_service_objectives_pref_resource.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_service_objectives_pref_resource.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 342a9e3b84cfe2e00366533257c98352acef2062acaa531c9310eb68fedc2fa6
description: Use the Field Service Preferred Resource objective to prefer scheduling service appointments to service resources indicated as preferred for the respective accounts, assets, locations, work orders, and work order line items. Customers can prefer certain resources to be assigned to their appointment over others for various reasons, such as a service resource’s familiarity with the location or a previous great customer experience with a specific individual.
products:
  - Field Service
release: "264"
---
# Preferred Resource Service Objective

Use the Field Service Preferred Resource objective to prefer scheduling service appointments to service resources indicated as preferred for the respective accounts, assets, locations, work orders, and work order line items. Customers can prefer certain resources to be assigned to their appointment over others for various reasons, such as a service resource’s familiarity with the location or a previous great customer experience with a specific individual.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

The preferred resource objective allows you to control how important it is to schedule an appointment with a resource listed on the account, asset, location, work order, or work order line item as a resource preference of type Preferred. An appointment can be scheduled with a preferred resource or not, so no scale is involved with scoring the schedule like other objectives.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note

More than one service resource can be listed as a preferred resource. In this case, all listed preferred resources are considered equal in terms of scheduling preference.

## When You’re Using Enhanced Scheduling and Optimization

A penalty is allotted to every appointment assigned to a resource who isn’t on the preferred resource list. If an appointment is assigned to a resource on the preferred resource list, no penalty is applied.

## When You’re Not Using Enhanced Scheduling and Optimization

Scheduling to a preferred resource can be rewarded with a bonus. If an appointment is assigned to a service resource who’s on the preferred resource list, a bonus equal to the weight of the service objective is applied to the scheduling score. If an appointment is assigned to a service resource who isn’t on the preferred resource list, no bonus is applied.

#### See Also

- [Manage Scheduling Policies](https://help.salesforce.com/s/articleView?id=service.pfs_scheduling.htm&type=5&language=en_US)
- [Fine-Tune the Scheduling Policy](https://help.salesforce.com/s/articleView?id=service.pfs_scheduling_policy_tuning.htm&type=5&language=en_US)
- [Add Service Resource Preferences in Field Service](https://help.salesforce.com/s/articleView?id=service.fs_resource_preferences.htm&type=5&language=en_US)