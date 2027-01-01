---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 205358e526ee82e5e92a4342b2d60fe06410104a04e30da41efeb27048439964
title: Permission Dependencies and Alignment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/users_perm_dependencies.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.users_perm_dependencies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: daafe370d0cc3073150e915dfc12d153103f4aeb0e0c48c34ff1f536c9f4dc51
description: Some object and user (app and system) permissions are dependent on each other to make sure that assigned users have the correct access to related data and tasks. When needed, Salesforce automatically enables dependent permissions in profiles and permission sets to grant assigned users required object and feature access.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Permission Dependencies and Alignment

Some object and user (app and system) permissions are dependent on each other to make sure that assigned users have the correct access to related data and tasks. When needed, Salesforce automatically enables dependent permissions in profiles and permission sets to grant assigned users required object and feature access.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The available permissions and access features vary according to which edition you have.</td></tr></tbody></table>

Whenever you save a profile or permission set, Salesforce evaluates whether dependent permissions must be enabled as part of the current updates that you’re making or from previous changes. For example, you previously enabled the View All Records permission for a custom object in a permission set. You later created a master-detail field for this custom object, making Account the parent object. Because of this relationship, the View All Records permission must be enabled for Account as well. The next time you save this permission set, this Account object permission must be enabled to keep these permission dependencies in alignment and to fix the broken permission dependency.

In the enhanced profile user interface, updates that must be made to keep permission dependencies in alignment after previous changes are surfaced for your review.

![The permissions save confirmation modal, depicting updates to assigned apps and permission alignment from previous changes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/perm_dependencies_modal.png)

In addition, for all profile and permission set alignment changes, whenever permissions are enabled to keep permission dependencies in alignment after previous changes, these edits are surfaced in the Setup Audit Trail.