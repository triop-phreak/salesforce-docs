---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4f50ab6c978b39ded27f463b82a139ebc3c28df85d295cc2ed6095ae426fbe8
title: Service Process Studio Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/spd_editions_and_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.spd_editions_and_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b86a6eb4997041e25ff92dd21d8d70004d9aa74576576b8e8b801d8be82a3eb2
description: Review the required permissions for Service Process Studio and learn how to assign them.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Service Process Studio Permissions

Review the required permissions for Service Process Studio and learn how to assign them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions with the Industry Service Excellence licenses</td></tr></tbody></table>

## Required Permission Set

Assign users the Industry Service Excellence permission set to set up and use Service Process Studio. The products and licenses in your org determine whether you have access to this permission set. This permission set auto-assigns the Industry Service Excellence permission set license.

## Object Permissions

To allow service agents to run service processes, assign object permissions for the Service Catalog Request object. At run time, when a case is created for a service process request, the data attributes associated with a service process request are stored in the Service Catalog Request and Service Catalog Request Extd Attr Val object records.

Assign **Read**, **Create**, **Edit**, and **Delete** permissions for the Service Catalog Request object by creating a permission set and assigning it to users or through user profiles.

## Customizing Permissions

If you customize Service Process Studio—for example, by adding fields—create a custom permission set. To remove user permissions from the default permission set, create a muting permission set. Then, use permission set groups to assign users the default permission set in addition to your custom permission sets. This approach is an alternative to cloning permission sets and ensures that users always have the latest default permissions.

#### See Also

- [Assign Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US)
- [Permission Set Groups](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups.htm&type=5&language=en_US)
- [Muting Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_muting.htm&type=5&language=en_US)