---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b3f7b3451935fbd1881e693988f979fcb397a97abdc212913d4c86fe684df1b
title: Appointment Bundle Config Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_bundle_config_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_bundle_config_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 357268bb94a1a09566d3b5896746c310254153658111c9174ffc5ecabb4e3fce
description: Appointment Bundle Configs have the following fields.
products:
  - Field Service
release: "264"
---
# Appointment Bundle Config Fields

Appointment Bundle Configs have the following fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

 
| Field Name | Description |
| --- | --- |
| Add to Bundle Statuses | The statuses of service appointment that are allowed to be bundled. Possible values: All service appointment statuses. The default value is None. |
| Add travel time to bundle duration | If the bundle members aren’t in the same location, add travel time between them to the bundle’s duration according to their sort order. The default value is false. |
| Bundle Member Statuses not to be Propagated | The bundle member statuses that aren’t overridden when the bundle’s status is updated. Possible values: All service appointment statuses. The default value is None. |
| Bundle Statuses to Propagate | The bundle statuses that when updated are inherited by the bundle members. Possible values: All service appointment statuses. The default value is None. |
| Criteria for Automatic Unbundling | The recordset filter criteria that causes a bundle service appointment to be unbundled. |
| Delete empty bundles | If the bundle has no remaining bundle members, the bundle is deleted. |
| Empty Bundle Status | The status from the Canceled category that a bundle service appointment changes to if it has no remaining bundle members, but still appears in the appointment list. |
| Name | The name of the Appointment Bundle Config. |
| Owner | ID of the owner of this object. |
| Remove from Bundle Statuses | The statuses of service appointments that are allowed to be removed from a bundle. Possible values: All service appointment statuses. The default value is None. |
| Status on Removal from Bundle | The status that a service appointment is given when it’s removed from a bundle. Possible values: All service appointment statuses. The default value is None. |
| Statuses not to Update on Unbundling | The statuses that aren’t updated when a bundle is unbundled. Possible values: All service appointment statuses. The default value is None. |

#### See Also

- [Create an Appointment Bundle Config](https://help.salesforce.com/s/articleView?id=service.fs_set_up_bundling_bundle_config_policy.htm&release=264.0.0&type=5 "Use the default configuration, or edit it to determine the status behavior when bundling and unbundling service appointments. These configuration settings apply to all your bundles.")