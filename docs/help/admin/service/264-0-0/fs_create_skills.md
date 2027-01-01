---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 387cd4598e2399ec2ecc2609be0dd2c5ee52d4fc4afa28dfa3640c87da581acb
title: Create Skills for Field Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_create_skills.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_create_skills.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0bf8f5580ab5daa0b2e3cdae95b3bea17c6a9ad2d42007021fddec7826977534
description: Assign skills to service resources to represent certifications or areas of expertise. Add skill requirements to work types, work orders, and work order line items to indicate the skills needed to complete the work. If you select the Match Skill Level field in the Match Skills work rule, service appointments are only scheduled to service resources who have the same or higher skill level requirement.
products:
  - Field Service
release: "264"
---
# Create Skills for Field Service

Assign skills to service resources to represent certifications or areas of expertise. Add skill requirements to work types, work orders, and work order line items to indicate the skills needed to complete the work.  If you select the Match Skill Level field in the Match Skills work rule, service appointments are only scheduled to service resources who have the same or higher skill level requirement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42426e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42426e72 ">Create and update skills in Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42426e72 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42426e72 ">Assign skills to service resources:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42426e72 ">Edit on service resources</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42426e72 ">View service resources’ skills:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42426e72 ">Read on service resources</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42426e72 ">Add required skills to work orders or work order line items:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42426e72 ">Edit on work orders</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42426e72 ">Add required skills to work types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42426e72 ">Edit on work types</td>

          </tr>
        </tbody>
      </table>

If the Field Service managed package is installed, you can easily create and assign skills in Guided Setup when you create work types and service resources.

If you’re not using Guided Setup, create skills in Setup first. Then, assign them to service resources or create skill requirements.

1. Decide how to measure skill level. Skills and skill requirements can be assigned a skill level between 0 and 99.99. For example, use the Skill Level field to indicate years of experience, or create a matrix that corresponds professional license classes to skill level numbers.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note
    
    - Create validation rules to limit potential skill level values. For example, only allow multiples of 10.
    - Create field-level help to let your users know how skill level is determined.
2. Create skills in Setup.
    1. From Setup, enter Skill Settings in the Quick Find box, then select **Skills**.
    2. Click **New** and enter a name, like Electrician Certification, and a description.
    3. You can assign a Skill Type to group similar skills.
    4. Skip the Assign Users and Assign Profiles sections, which are specific to Chat.
    5. Save your changes.
3. Assign the skill to service resources (supported in both Salesforce Classic and Lightning Experience).
    1. You can create and assign a service resource skill from a service resource record. In the Skills related list, select **New**, or select **Assign Skills** to assign an existing skill.
    2. Select a skill, and enter a skill level from 0 to 99.99.
    3. Enter a start date and, if needed, an end date. For example, if a mobile worker must be recertified in a particular skill every six months, enter an end date that’s six months later than the start date.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
        
        Note
        
        - The Field Service managed package comes with the Skill Selector Visualforce page component (vf034\_Skill\_Selector\_V2\_Resource\_Page) that supports up to 3000 records listed alphabetically by skill name. Any other skills aren’t loaded, such that even if they’re assigned, they aren’t displayed.
        - When you enter a start and end date in the Skills related list, these dates are shown in your user timezone. When you’re using the Assign Skills action, the start and end dates are shown in the service resource's timezone.
    4. Save your skill.
4. Add the skill as a requirement on work types, work orders, or work order line items (supported in both Salesforce Classic and Lightning Experience). Work orders and work order line items inherit their work type’s skill requirements.
    1. From a work type, work order, or work order line item record, create a skill requirement in the Skill Requirements related list.
    2. Select a skill, and enter a skill level from 0 to 99.99.
    3. Save your skill requirement.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
        
        Note Skills can't be deleted. If a skill is no longer in use, add a prefix to the skill name, for example, add zDoNotUse\_ to move the skill to the bottom of the list.

#### See Also

- [Skill Fields for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_skill_fields.htm&release=264.0.0&type=5 "Skills represent certifications and areas of expertise in your field service workforce. Skills, service resource skills, and skill requirements have the following fields. Some fields may not be visible or editable depending on your page layout and field-level security settings.")
- [Add Required Skills to Work Orders or Work Types for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_required_skills.htm&release=264.0.0&type=5 "Ensure that every field service appointment is assigned to a service resource with the right skills. Add skill requirements to work types, work orders, and work order line items so they can be checked against a service resource’s assigned skills.")
- [Create Work Types for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_create_work_types.htm&release=264.0.0&type=5 "Chances are, your business performs the same tasks for multiple customers. Work types are templates that save you time and make it easier to standardize your field service work.")
- [Guidelines for Creating Work Types for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_work_type_guidelines.htm&release=264.0.0&type=5 "Work types help you standardize your field service processes. Learn about inherited work type settings, required skills and products, auto-created service appointments, and attaching knowledge articles.")
- [Work Rule Type: Match Skills](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules_match_skills.htm&release=264.0.0&type=5 "Match Skills is a Field Service Apex work rule type that matches a service appointment’s skill requirements with a service resource’s assigned skills. It can also be used to enforce skill level requirements.")