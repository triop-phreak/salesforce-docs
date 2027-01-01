---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e895904033726bb5bf575635553910d2ea7da832c630708599ae21632fa984d
title: Education Cloud Editions and Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_education_cloud_permission_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_education_cloud_permission_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40f53b9141a33c0cfece1a2eec96b41c1fdda7c1724538a1046392445d4ff214
description: Review the supported editions for Education Cloud. Then learn about permissions and how to assign them.
products:
  - Education
release: "264"
---
# Education Cloud Editions and Permissions

Review the supported editions for Education Cloud. Then learn about permissions and how to assign them.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

- [User Interface](https://help.salesforce.com/s/articleView?id=sfdo.ec_education_cloud_permission_sets.htm&release=264.0.0&type=5)
- [Editions](https://help.salesforce.com/s/articleView?id=sfdo.ec_education_cloud_permission_sets.htm&release=264.0.0&type=5)
- [Required Education Cloud Permissions](https://help.salesforce.com/s/articleView?id=sfdo.ec_education_cloud_permission_sets.htm&release=264.0.0&type=5)
- [Customizing Permissions](https://help.salesforce.com/s/articleView?id=sfdo.ec_education_cloud_permission_sets.htm&release=264.0.0&type=5)

## User Interface

Education Cloud is available in Lightning Experience.

## Editions

Education Cloud is available in Enterprise, Performance, Unlimited, and Developer Editions.

## Required Education Cloud Permissions

Review the Education Cloud permission sets for specific roles in your institution.

  
| Permission Set Licenses | Description | Who Needs It? |
| --- | --- | --- |
| Education Cloud - Full Access | Gives users access to all Education objects and components. | Staff members in your institution responsible for recruiting, admissions, and student success. |
| Education Cloud for Experience Cloud User | Gives Experience Cloud users access to the Education elements that they need to interact with your institution. | Users who interact with your institution through an Experience Cloud site. For example, applicants to your institution, people applying on behalf of a prospect, or enrolled students scheduling interviews. |
| Education Cloud - Limited Access | Gives users access to the Education objects and components required for student advisory and application review use cases. Contact your Salesforce account executive for details. | Users who only need access to certain objects and records to complete their work, such as reviewing applications to your institution or advising students. |
| Education Cloud - Guest Access | Gives authenticated users access to a set of Education objects. | Unauthenticated users who interact with your institution through an Experience Cloud site. For example, prospective applicants browsing program offerings and campus and school location information, or enrolled students browsing the course catalog. |
| Education Cloud AI Agent Access | Gives internal AI agent users access to Education objects. | Assign this permission set to internal AI agent users so they can execute actions on Education objects. |

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_important.png)

Important For AI agent users to query Education Cloud objects, apply the Access Education Cloud Objects system permission in the Education Cloud AI Agent Access permission set license.

If you purchased Education Cloud for Academic Operations, there are additional permission sets. See [Advanced Academic Operations Editions and Permissions](https://help.salesforce.com/s/articleView?id=sfdo.ec_advanced_academic_operations.htm&release=264.0.0&type=5 "Use Advanced Academic Operations to extend Education Cloud with student information system (SIS) capabilities that streamline and automate academic processes.").

## Customizing Permissions

If you customize Education Cloud, such as adding fields, create a custom permission set. To remove user permissions from the default permission set, create a muting permission set. Then, use permission set groups to assign users the Education Cloud permission set in addition to your custom permission sets. This approach is an alternative to cloning permission sets and makes sure that users always have the latest default permissions.

See Also:

- [Assign and Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US)
- [Permission Set Groups](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups.htm&type=5&language=en_US)
- [Manage Muting Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_muting.htm&type=5&language=en_US)