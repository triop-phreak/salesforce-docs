---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3ed78e8fb53ecb22cd9281bdc67765cb64285c5f0d72fdeb22f7273016b4e2d
title: Set Up Data For Advanced Therapy Management in Your Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_advanced_therapy_management_set_up_data_in_your_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_set_up_data_in_your_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5980dbf641b6c4bf8f7c0e585cc63b2275311c3cb4acec62eebdf37681821125
description: Empower users to schedule appointments easily across multiple sites. To use Multi-Step Scheduling effectively, set up the required data for all objects in Advanced Therapy Management’s data model.
products:
  - Life Sciences
release: "264"
---
# Set Up Data For Advanced Therapy Management in Your Org

Empower users to schedule appointments easily across multiple sites. To use Multi-Step Scheduling effectively, set up the required data for all objects in Advanced Therapy Management’s data model.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
              or Life Sciences Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

Before you begin, review the Advanced Therapy Management objects and what they store. Check out the [Advanced Therapy Management data model diagram](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_advanced_therapy_management_data_model.htm).

A work procedure stores information about a process, such as a program or a therapy, and is performed at a service territory, defined as the parent service territory. Each work procedure comprises steps, represented by a work type record. When a work type is associated with a work procedure, it’s referred to as a work procedure step. Each work type is made up of work type steps that represent the substages in a therapy stage.

Work types are performed by services resources at a service territory, defined as child service territory. Service resources are modeled as assets and assigned to a territory as a service territory member. You can define the shift for a service territory member. You can also define a shift for a service territory member assigned to a particular work type through the shift work topic record. When you set up the availability of the service resources, you can book available slots for a work type. Service territory relationships help users book appointments for affiliated sites.

Here's an example of a bio-pharmaceutical company offering advanced therapy. Charles Green, a patient diagnosed with a rare blood disease, is enrolled in a Gene Therapy Care Program that offers an advanced therapy treatment called Cell and Gene Therapy (CGT). Cell and Gene Therapy is performed at Goodly Healthification Cell and Gene Therapy Center (parent service territory).

The Cell and Gene Therapy work procedure has three steps: apheresis, manufacturing, and infusion, each of which is performed at a different service territory and has more substeps, such as Identity Verification work type step under Apheresis.

Apheresis CGT is performed at Goodly Healthification Apheresis Center by Apheresis Medical Staff, modeled as an asset. Shifts are defined for the Apheresis Medical Staff, assigned as a service territory member. After shift records are created, slots are available for booking. Site-to-site relationships (service territory relationship) help the qualified treatment center (QTC) coordinator book appointments for manufacturing and infusion as well, as they can easily view the slots available for the next steps.

Here's what each object stores.

Advanced Therapy Management Objects   
| Object | Description | Example |
| --- | --- | --- |
| Work Procedure | Represents information about a procedure or process that's part of a program, such as a care program. | Cell and Gene Therapy |
| Work Type | Represents a type of work to be performed. | Apheresis CGT |
| Work Procedure Step | Represents information about the work type that's a part of a work procedure. | Apheresis CGT, Cell and Gene Therapy |
| Work Type Step | Represents each step within a work type. | Identity Verification step that’s part of Apheresis CGT |
| Work Type Extension | Represents additional information about a work type. | The icon URL for the work type. |
| Service Territory | Represents a geographic or functional region in which work is performed. This can refer to an organization where a work procedure or a work procedure step is performed. | Goodly Healthification Apheresis Center |
| Service Resource | Represents an asset engaged for work. This can be a meeting room, equipment, or the medical staff assigned to the hospital. | Apheresis Medical Staff |
| Service Territory Relationship | Represents site-to-site relationships between service territories based on work types performed. | If Apheresis CGT is held at Goodly Healthification Apheresis Center, the next work type (Manufacturing CGT) is always held at Goodly Healthification Manufacturing Center. |
| Service Territory Work Type | Represents the relationship between a service territory and a work type for Salesforce Scheduler appointments. This object stores information about whether slots have been published. | Apheresis CGT at Goodly Healthification Apheresis Center |
| Service Territory Member | Represents a service resource who can be assigned in a service territory. | Goodly Healthification Apheresis Medical Staff (service resource) assigned to Goodly Healthification Apheresis Center (service territory) as an asset |
| Shifts | Represents a service resource’s shift. | Availability of a service resource who is assigned to a particular service territory. |
| Shift Work Topic | Represents a service resource’s shift availability for a particular work type. | Availability of a resource assigned to a service territory for a particular work type. |

1. **[Set Up a Work Procedure for Advanced Therapy Management](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_set_up_a_work_procedure.htm&release=264.0.0&type=5)**  
    A work procedure stores information about an overall process, and can include several tasks, whose details are stored in work procedure steps. In Advanced Therapy Management, a work procedure can represent a particular kind of treatment or therapy, involving steps or tasks such as apheresis or infusion.
2. **[Set Up a Work Type for Advanced Therapy Management](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_set_up_a_work_type.htm&release=264.0.0&type=5)**  
    A work type represents a template for a pending task and collects information about operating hours, estimated duration, and unit of duration. In Advanced Therapy Management, a work type represents treatment steps such as apheresis or infusion. Relate a work type to a work procedure by creating a work procedure step record.
3. **[Set Up Operating Hours for Work Types and Service Territories](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_set_up_operating_hours.htm&release=264.0.0&type=5)**  
    Configure operating hours to represent the hours during which a work type or a service territory is available.
4. **[Set Up a Work Procedure Step for Advanced Therapy Management](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_set_up_a_work_procedure_step.htm&release=264.0.0&type=5)**  
    A work procedure step brings together information about a work type and a work procedure. A work procedure step is similar to a work type, but stores information about a step or task only in the context of a work procedure. Work procedure steps also store information about the sequence of steps in a work procedure and the time required before the work procedure step can begin.
5. **[Set Up a Work Type Extension](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_set_up_work_type_extension.htm&release=264.0.0&type=5)**  
    Add information about work types by using the work type extension setting. For example, use the Icon URL field to upload an icon for a work type.
6. **[Set Up a Service Territory for Advanced Therapy Management](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_set_up_a_service_territory.htm&release=264.0.0&type=5)**  
    A service territory is a location or region where a work is performed by a service resource. In Advanced Therapy Management, service territories are the locations where a work procedure, such as Cell and Gene Therapy, takes place.
7. **[Set Up a Service Resource for Advanced Therapy Management](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_set_up_a_service_resource.htm&release=264.0.0&type=5)**  
    A service resource is an agent or crew that performs a work type at a service territory. A service resource can also refer to a particular meeting room, facility, or even an asset assigned to a service territory. In Advanced Therapy Management, service resources are medical staff modeled as an asset at a service territory where a work type, such as apheresis, is performed.
8. **[Set Up a Service Territory Relationship in Advanced Therapy Management](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_set_up_service_territory_relationship.htm&release=264.0.0&type=5)**  
    Help Multi-Step Scheduling users narrow down their searches by establishing site-to-site relationships for service territories where consecutive work procedure steps are performed.
9. **[Add a Service Territory Member To a Service Territory Record](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_add_service_territory_member_to_service_territory.htm&release=264.0.0&type=5)**  
    Configure records for service territory members assigned to a service territory. In Advanced Therapy Management, work procedure steps like apheresis are performed by medical staff at a particular hospital. To represent the medical staff, configure service territory members who are service resources assigned to a work type at a service territory.
10. **[Set Up Shifts For Services Resources in Advanced Therapy Management](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_set_up_shifts.htm&release=264.0.0&type=5)**  
    To make appointment slots available for booking through Multi-Step Scheduling, configure shifts for service resources assigned to a service territory. For example, in Advanced Therapy Management, medical staff assigned to a hospital operate in shifts that determine the availability of appointment slots.
11. **[Set Up a Shift Work Topic For Shifts in Advanced Therapy Management](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_set_up_shift_work_topic.htm&release=264.0.0&type=5)**  
    Configure the availability of a service resource assigned to a service territory for a particular work type.
12. **[Set Up a Service Territory Work Type For Advanced Therapy Management](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_set_up_a_service_territory_work_type.htm&release=264.0.0&type=5)**  
    To indicate that slots are published (available for booking) for particular work procedure steps, configure a relationship between service territories and work types performed at the service territories.

#### See Also

- [_Salesforce Help_: How Work Types, Work Type Groups, and Service Territories Work Together](https://help.salesforce.com/s/articleView?id=platform.ls_how_work_types_work_type_groups_and_service_territories_work_together.htm&type=5&language=en_US)