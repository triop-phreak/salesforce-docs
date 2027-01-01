---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 445f0d1ed8377140b6362248375fff015775d02150370354c401d35c67ff3dc8
title: "Work Rule Type: Extended Match"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_optimization_theory_work_rules_extended_match.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules_extended_match.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d53c7c8891f75a85e0f5a7f160ba15685f57450eeb412e8b18b519bbd2b55632
description: Use the Extended Match database work rule type to schedule service appointments using custom criteria. It uses a junction, or linking, object to match a field on the Service Appointment object to a related list on the Service Resource object.
products:
  - Field Service
release: "264"
---
# Work Rule Type: Extended Match

Use the Extended Match database work rule type to schedule service appointments using custom criteria. It uses a junction, or linking, object to match a field on the Service Appointment object to a related list on the Service Resource object.

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

Because you can use an Extended Match work rule to match appointments to resources using your own customizations, writing a rule requires some prior setup. Before you get started, create a data model or make sure that you have an existing data model with the appropriate fields. We suggest using [Schema Builder](https://help.salesforce.com/articleView?id=schema_builder.htm&language=en_US).

You can apply Extended Match work rules when scheduling appointments. To use them with optimization, [set up optimization](https://help.salesforce.com/s/articleView?id=service.pfs_activate_optimizer.htm&release=264.0.0&type=5 "Configure optimization so you can schedule appointments and address last-minute challenges. You can set up optimization to run automatically, or run it manually. Activate optimization to create an optimization user and profile required for accessing a optimization services. When you’re using Enhanced Scheduling and Optimization, this activation isn't required, because Enhanced Scheduling and Optimization uses a Platform Integration User.").

A work rule of this type contains the following settings.

 
| Field | Description |
| --- | --- |
| Service Appointment Matching Field | The service appointment lookup field value that you're matching. The field must be of the type Lookup. When using Enhanced Scheduling and Optimization, if the service appointment matching field is empty, all resources are considered valid. |
| Linking Object | The junction object used to link service resources to the object that the service appointment matching field references. |
| Linking Object Reference Field | The reference field on the linking object that is matched with the Service Appointment Matching Field. When using Enhanced Scheduling and Optimization, if the Linking Object Reference Field is empty, then the service resource isn’t a valid candidate for any service appointment with matching field requirements. |
| Time-Phased | Indicates whether the work rule applies only to a certain time period. |
| Start Date Field Name | The Date-Time field name on the Linking Object that represents the start time. This field is required when you select Time-Phased. |
| End Date Field Name | The Date-Time field name on the Linking Object that represents the end time. This field is required when you select Time-Phased. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note To avoid a potential scheduling or optimization crash, we recommend that when you create Linking Object records, you populate both the Linking Object Reference field and the Service Resource Reference field.

After you create the data model for your work rule, finish setting it up by creating a work rule from the Work Rules tab. Use the Extended Match Rule custom Lightning Component helper, or enter the fields manually.

You can add work rules to a scheduling policy from the Customize Scheduling Policies page in Guided Setup or from the Scheduling Policy Work Rules related list on a scheduling policy. A policy can have up to five Extended Match work rules. Applying more than two Extended Match work rules with complex scenarios, such as multiday or crew scheduling, can affect scheduling performance. The scheduling operation can fail if a Salesforce platform limit is reached.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_example.png)

Example

If your mobile workers support specific ZIP codes, use an Extended Match work rule to assign them appointments within their area. Create a ZIP Code lookup field on the Service Appointment object. Then create a ZIP Code Coverage linking object, add the ZIP Code field, and attach it to the Service Resource object as a related list. Use the Extended Match Rule Lightning Component to create a work rule.

The ZIP Code Coverage example has this data model.

![Data model for ZIP Code Coverage example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/pfs_extended_match_data_model.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note In this example, if a service appointment has an empty ZIP Code field, the work rule returns all Service Resources. Define other work rules in your policy, such as Match Skills or Match Territory, that can narrow resources when there’s no ZIP code on the appointment.

Considerations:

- Time-phased Extended Match work rules can consume up to 80 records on a service resource during the selected time period. Work rules that aren't time-phased can consume up to 200 records.
- Relevance groups is supported with Extended Match work rules only if you're using Enhanced Scheduling and Optimization.

#### See Also

- [Create and Manage Field Service Work Rules](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules.htm&release=264.0.0&type=5 "Work rules refine the list of candidates for a service appointment by rejecting service resources that violate any rule. Add work rules to any Field Service scheduling policy to guide schedule optimization.")