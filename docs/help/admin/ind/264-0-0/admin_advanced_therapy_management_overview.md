---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53e70cbe5ce4ba5472ea877cb3e6b8b55b8edbc062088f3d7ae45cf49231a0ff
title: Set Up Advanced Therapy Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_advanced_therapy_management_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a52659bdf28fb411d65c5f65d0efc533bd055463cb5a17b1fe4f542df0ab6f84
description: Advanced Therapy Management’s Multi-Step Scheduling feature supports slot management and scheduling across multiple territories in a single place, to help users easily search for and book appointments across multiple sites. Advanced Therapy Orchestration provides flexible workflows that automatically execute all the components of an advanced therapy, from therapy stages and substages to individual tasks.
products:
  - Life Sciences
release: "264"
---
# Set Up Advanced Therapy Management

Advanced Therapy Management’s Multi-Step Scheduling feature supports slot management and scheduling across multiple territories in a single place, to help users easily search for and book appointments across multiple sites. Advanced Therapy Orchestration provides flexible workflows that automatically execute all the components of an advanced therapy, from therapy stages and substages to individual tasks.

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

In the healthcare industry, advanced therapy refers to an innovative medical practice that uses genetics and biomarker information to manufacture personalized medication for patients with rare illnesses. The therapy involves multiple steps that are typically performed in different locations.

For example, in cell and gene therapy, the procedure involves:

- Apheresis—A biosample is collected from a patient.
- Manufacturing—The biosample is treated in a cell lab, where cells are isolated, genetically engineered, and grown.
- Infusion—The genetically treated biosample is introduced back into the patient's body to help eliminate abnormal and mutated genes that cause illness.

Personalized medicine requires smooth workflows and process integration across provider and pharmaceutical industries.

Advanced Therapy Management offers slot management and capacity configuration capabilities, so that admins can configure availability of resources at their assigned territories, and create and publish slots accordingly. Advanced Therapy Management’s Multi-Step Scheduling brings together data about different sites, resources, and appointment slots in one place. Advanced Therapy Orchestration provides an orchestration flow that references subflows to execute therapy stages and substages. The therapy orchestration flows also generate runtime records, which capture the details of the flow execution, for care program enrollee work orders and work order steps and the related therapy tasks.

Advanced Therapy Management’s Chain of Custody (CoC) and Chain of Identity (CoI) capabilities help you comply with pharmaceutical regulations and uphold safety standards across the lifecycle of an advanced therapy. CoC maintains a digital trail of the patient’s collected biosample as it passes through the various advanced therapy stages, steps, and tasks. CoI ensures that the right patient receives the right treatment by assigning a unique identifier to the collected biosample.

- **[Learn About the Advanced Therapy Management Licenses](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_learn_about_licenses_for.htm&release=264.0.0&type=5)**  
    Before you start with Advanced Therapy Management, make sure that your org has the appropriate add-on licenses. The Advanced Therapy Management permissions and licenses are included in Life Sciences Cloud and Health Cloud licenses. These licenses include 500 ATM patients and 1100 Orchestration Runs per org.
- **[Create Profiles for Advanced Therapy Management Users](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_create_profiles.htm&release=264.0.0&type=5)**  
    Users with different roles work on different aspects of Advanced Therapy Management. The user who searches for slots with the help of Multi-Step Scheduling creates the booking request. An internal user then reviews and confirms the booking. Based on your organization’s roles and personas, set up profiles for users who book slots and users who confirm the requests.
- **[Create Internal and External Users for Advanced Therapy Management](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_create_users.htm&release=264.0.0&type=5)**  
    Create users and assign them the Advanced Therapy Management profiles that you created.
- **[Learn About Multi-Step Scheduling](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_learn_about_multi_step_scheduling.htm&release=264.0.0&type=5)**  
    Advanced Therapy Management’s Multi-Step Scheduling feature enables users to book appointment slots for all the steps of a procedure at one time. Service territory relationships streamline the search by providing information about affiliated territories where consecutive work types are performed.
- **[Learn About Therapy Orchestration](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_orchestation_overview.htm&release=264.0.0&type=5)**  
    Advanced Therapy Management’s Therapy Orchestration helps you implement complex workflows for therapies using Salesforce Flows. In Therapy Orchestration, a parent orchestration flow references a series of subflows that execute all the components of a therapy. Each flow is highly flexible and can be customized according to the specific needs of your Salesforce org. You can automatically assign tasks at every step of the therapy to the relevant stakeholders involved, and easily monitor therapy progress from patient intake to infusion.
- **[Set Up Advanced Therapy Management for Experience Cloud](https://help.salesforce.com/s/articleView?id=ind.hc_admin_advanced_therapy_management_set_up_experience_cloud.htm&release=264.0.0&type=5)**  
    Make your treatment center experience easily accessible to users with Advanced Therapy Management in an Experience Cloud site.
- **[Use Advanced Therapy Management](https://help.salesforce.com/s/articleView?id=ind.advanced_therapy_management_summary.htm&release=264.0.0&type=5)**  
    Advanced Therapy Management helps users book appointments for a series of procedures across multiple service territories all at once. Multi-Step Scheduling eliminates the need for setting up and trying to coordinate individual appointments at multiple locations.

#### See Also

- [_Trailhead_: Advanced Therapy Management](https://trailhead.salesforce.com/content/learn/modules/advanced-therapy-management-in-health-cloud)