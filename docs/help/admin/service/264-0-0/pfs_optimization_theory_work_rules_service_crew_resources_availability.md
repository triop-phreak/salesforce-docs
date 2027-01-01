---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 187a64970e95e0188f21617ba5ddc0ec7d6f09eb024f1898ee4cf985433123c0
title: "Work Rule Type: Service Crew Resources Availability"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_optimization_theory_work_rules_service_crew_resources_availability.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules_service_crew_resources_availability.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 968c0537107debafa25205c2723d66554a971972bb2aa014d041960dc0a9e384
description: Service Crew Resources Availability is an Apex work rule type that ensures that a service resource of type Crew is assigned to an appointment only if the crew complies with the appointment’s parent record’s minimum crew size.
products:
  - Field Service
release: "264"
---
# Work Rule Type: Service Crew Resources Availability

Service Crew Resources Availability is an Apex work rule type that ensures that a service resource of type Crew is assigned to an appointment only if the crew complies with the appointment’s parent record’s minimum crew size.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

If the Minimum Crew Size field on work orders, work order line items, and work types is completed, this work rule type comes into play. You can configure the rule to compare this Minimum Crew Size with either of the following:

- Crew Size field on the service crew record
- Actual number of allocated service crew members at the time of assignment

For example, if a work order’s Minimum Crew size is 4 and a scheduling policy is applied with a work rule of this type, the appointment won’t be assigned to a crew with fewer than four members.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note The Minimum Crew Size field has a maximum limit of 100. For tips on scheduling service crews, see [Considerations for Scheduling Service Crews](https://help.salesforce.com/s/articleView?id=service.pfs_service_crews_considerations.htm&release=264.0.0&type=5 "Field Service crews, much like individual service resources, can be assigned to service appointments. Learn how absences, efficiency, and crew settings affect service crew scheduling.").

Service Crew Resources Availability work rules have the following settings.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85187e110">Field Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85187e113">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d85187e110 ">Consider Service Crew Membership</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d85187e113 ">Select this option if you want to check the actual number of service crew members,
            rather than the crew size listed on the service crew record. </td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d85187e110 ">Maximum Additional Service Resources</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d85187e113 ">
            <p>Ensure that crews are optimally utilized and that no resources are idle by
              defining the maximum number of additional service resources, available when using
              Enhanced Scheduling and Optimization. For example, if a service appointment requires
              a minimum of 3 service resources in a crew, specify that a maximum of 2 additional
              resources are allocated to the crew. This maximum means that you can schedule a
              service appointment to a crew of size 3 to 5 service resources. </p>
            <p>With Enhanced
              Scheduling and Optimization, appointments requiring a crew size of one are scheduled
              only to crews unless the Assign Service Appointments to Individuals and Crews
              checkbox is selected. When enabled, appointments can be scheduled to individual
              resources or crews of one or two members. Without Enhanced Scheduling and
              Optimization, appointments requiring a crew size of one or null are scheduled only
              to individual resources.</p>
            <p style="margin-bottom:0;">You can find the Assign Service Appointments to
              Individuals and Crews option in Field Service Settings of the Field Service Admin
              app, under Scheduling, in the Crews section.</p>
          </td>

        </tr>
      </tbody>
    </table>

Create work rules from the Work Rules tab. To view or add work rule fields open the **Object Manager** in Setup and select the **Work Rule** custom object. Add work rules to a scheduling policy from the **Customize Scheduling Policies** page in Guided Setup or from the Scheduling Policy Work Rules related list on a scheduling policy.

#### See Also

- [Create and Manage Field Service Work Rules](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules.htm&release=264.0.0&type=5 "Work rules refine the list of candidates for a service appointment by rejecting service resources that violate any rule. Add work rules to any Field Service scheduling policy to guide schedule optimization.")