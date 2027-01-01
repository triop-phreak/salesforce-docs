---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12cbe4998865878efd95b5176f7c987bdefd1dfb6cca7d069c5c4c8ea1423a66
title: "Work Rule Type: Match Fields"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_optimization_theory_work_rules_match_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules_match_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87714a9cd90f35df73ef64ce52db08ed421b7f7d1c23f2d797c90cb4af6f8dbf
description: The Match Fields work rule type matches a service appointment field with a service resource field. It’s a great way to enforce requirements based on custom fields. If you're using Enhanced Scheduling and Optimization, the Match Fields work rule is a Field Service database work rule type. If you're not using Enhanced Scheduling and Optimization, this is an Apex work rule type.
products:
  - Field Service
release: "264"
---
# Work Rule Type: Match Fields

The Match Fields work rule type matches a service appointment field with a service resource field. It’s a great way to enforce requirements based on custom fields. If you're using Enhanced Scheduling and Optimization, the Match Fields work rule is a Field Service database work rule type. If you're not using Enhanced Scheduling and Optimization, this is an Apex work rule type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Use the Match Fields work rule for direct one-to-one field comparisons between a service appointment and a service resource, for example, matching required skills. If you must compare a field from the service appointment to multiple properties on the service resource, we recommend you use the [Extended Match](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules_extended_match.htm&type=5&language=en_US) work rule type, which provides enhanced flexibility and performance.

Work rules of this type contain three key settings.

 
| Field Name | Description |
| --- | --- |
| Service Property | The API name of the field on service appointments that helps define the scheduling requirement. All primitive data types are supported. When using Enhanced Scheduling and Optimization, if the service appointment matching field is empty, all service resources are considered valid. |
| Boolean Operator | The required relationship between the Service Property and the Resource Property. For example, if **\=**, a service appointment’s Service Property value must equal a service resource’s Resource Property value for the resource to be assigned to the appointment. |
| Resource Property | The API name of the field on service resources that helps define the scheduling requirement. All primitive data types are supported. When using Enhanced Scheduling and Optimization, if the resource matching field is empty, then the service resource isn’t a valid candidate for any service appointment with matching field requirements. |

To control which fields are available as resource and service properties:

- Add the API name of any field as a picklist value in the Resource Property or Service Property fields on the Work Rule custom object in Setup.
- Make sure that the value has been enabled for the record type.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Match Fields work rules are supported for global, in-day, and resource optimization only when you're using Enhanced Scheduling and Optimization.

Create work rules from the Work Rules tab. To view or add work rule fields open the **Object Manager** in Setup and select the **Work Rule** custom object. Add work rules to a scheduling policy from the **Customize Scheduling Policies** page in Guided Setup or from the Scheduling Policy Work Rules related list on a scheduling policy.

#### See Also

- [Service Resource Fields for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_resource_fields.htm&release=264.0.0&type=5 "Service resources, resource absences, resource capacity records, assigned resources, and resource preferences have these fields. Sometimes certain fields aren’t visible or editable depending on your page layout and field-level security settings.")
- [Service Appointment Fields for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_appointment_fields.htm&release=264.0.0&type=5 "Service appointments have the following fields. Some fields may not be visible or editable depending on your page layout and field-level security settings.")
- [Create and Manage Field Service Work Rules](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules.htm&release=264.0.0&type=5 "Work rules refine the list of candidates for a service appointment by rejecting service resources that violate any rule. Add work rules to any Field Service scheduling policy to guide schedule optimization.")