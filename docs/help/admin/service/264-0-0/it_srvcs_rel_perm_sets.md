---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a94cc37e65b098aab74497d30ee02f5631780937dbdddababe470f7f21d566dc
title: Release Management Permissions for IT Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rel_perm_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rel_perm_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b66d3bd045752f261033a0e53d2cda5ff1e9c1e6264d5a911f7472df1f06fba
description: Assign the necessary permission sets or permission set groups to users, based on their roles and responsibilities in your IT service team.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Release Management Permissions for IT Services

Assign the necessary permission sets or permission set groups to users, based on their roles and responsibilities in your IT service team.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

You can assign permissions in two ways:

  
| Option | What it Provides | How to Assign |
| --- | --- | --- |
| Permission sets | Access to specific objects, fields, and features. | Add permission sets to users individually, based on their role. |
| Permission set groups | A bundled set of related permission sets aligned to a role. | Assign a permission set group to the user for role-based access. |

## Permission Sets

These permission sets are available for Release Management.

 
| Permission Set | Description |
| --- | --- |
| Release Manager | Provides access to create, read, edit, and delete releases. |
| Release Group | Provides read access to release records and fields. |
| IT Service Release Deleter | Gives users access to delete release records for IT services. |
| IT Service Release Associations Viewer | Gives users access to view release association records for IT services. |
| IT Service Incident and Release Associator | Gives users access to add or remove incident records and release association records for IT services. |
| IT Service Problem and Release Associator | Gives users access to add or remove problem records and release association records for IT services. |
| IT Service Change Request and Release Associator | Gives users access to add or remove change records and release association records for IT services. |

## Permission Set Groups

To simplify role-based access, use these predefined permission set groups.

 
| Permission Set Group | Description |
| --- | --- |
| ReleaseManagerPSG | Combines permission sets that allow full release management, including creating, editing, deleting releases, and associating them with incidents, problems, and changes. Also provides read access to configuration items linked to releases and the ability to view and manage release dashboards. |
| ReleaseGroupPSG | Combines permission sets that allow read access to release records and associations. Also provides read access to configuration items linked to releases and the ability to view release dashboards. |