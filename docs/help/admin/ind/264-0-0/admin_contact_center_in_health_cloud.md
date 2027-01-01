---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5d754fa2948e21c2ebf810d2e3f15ff0e25bde022b8de6e40f4c0393727cf66
title: Contact Center for Health Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_contact_center_in_health_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_contact_center_in_health_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75d8ab1d0897e112095cf8c1f00ace78ecaf0ca9ab3940577b38f7ccb766af06
description: Contact Center for Health Cloud digitizes customer service processes for contact centers and empowers agents to swiftly address members’ questions and concerns.
products:
  - Health
release: "264"
---
# Contact Center for Health Cloud

Contact Center for Health Cloud digitizes customer service processes for contact centers and empowers agents to swiftly address members’ questions and concerns.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
              Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

Built using existing Salesforce components, the Contact Center in Health Cloud helps contact center agents to quickly verify the member’s identity, capture interaction details, review member health plan information, and address member concerns.

Contact center agents can also decide the next best actions based on the member’s request.

The Contact Center includes these components. You can customize them based on the requirements of your organization.

- Action Launcher: Provides quick actions that are contextualized for the contact center.
- Identity Verification: Helps contact center agents validate the member’s identification details such as account name, account number, phone number or postal code.
- Knowledge Articles: Helps contact center agents search for relevant knowledge topics.
- Patient Card: Provides a complete view of the patient’s health data, including medication requests, health conditions, allergies, and immunization details. Agents can create the related records from the patient card.
- Profile Card and Member Plan FlexCard: Provides information about member plans and basic details about the patient.
- Record Alerts: Informs agents about changes in records that require attention.
- Timeline: Provides contact center agents with a complete view of all engagement interactions, topics discussed, and cases created or updated. Agents can also create cases, engagement interactions, and topics.

- **[Assign Permission Sets to Contact Center Users](https://help.salesforce.com/s/articleView?id=ind.admin_contact_center_assign_permission_sets_and_permission_set_licenses.htm&release=264.0.0&type=5)**  
    Provide contact center agents with the permission sets required to use the Contact Center in Health Cloud. Permission set licenses are assigned by default when you assign permission sets to users.
- **[Enable Admin Settings to Use Contact Center](https://help.salesforce.com/s/articleView?id=ind.admin_contact_center_enable_admin_settings.htm&release=264.0.0&type=5)**  
    To use the Contact Center for Health Cloud app, first enable Contact Center and Timeline, and then set up Identity Verification.
- **[Create a Profile for the Contact Center User](https://help.salesforce.com/s/articleView?id=ind.admin_contact_center_standard_object_permissions.htm&release=264.0.0&type=5)**  
    Clone the standard user profile and add standard object permissions for the Engagement Interaction, Engagement Topic, Engagement Attendee, and Record Alert objects. Assign the profile to your contact center agent.
- **[Configure the Contact Center](https://help.salesforce.com/s/articleView?id=ind.admin_contact_center_configure.htm&release=264.0.0&type=5)**  
    Before contact center agents can start using the Contact Center, some configuration is required. Add tabs to the person account’s related list, turn on field-level security, and set the default app layout for the Contact Center.
- **[Explore the Components of the Contact Center](https://help.salesforce.com/s/articleView?id=ind.admin_contact_center_explore_the_components.htm&release=264.0.0&type=5)**  
    Contact Center for Health Cloud offers a 360-degree view of the member, including patient info, member plan details, health-related specifications, and a timeline of the member’s interactions with the contact center agents. Agents can also use quick actions to complete tasks, receive alerts, and read knowledge articles.
- **[Enable Users to Create Knowledge Articles in the Contact Center](https://help.salesforce.com/s/articleView?id=ind.admin_contact_center_enable_users_to_create_knowledge_articles.htm&release=264.0.0&type=5)**  
    Follow the Service Setup Assistant to add users who can create knowledge articles.
- **[Agentforce for Provider Contact Center](https://help.salesforce.com/s/articleView?id=ind.hc_admin_cc_contact_center_agentforce.htm&release=264.0.0&type=5)**  
    Use Agentforce to enhance every patient interaction and speed up the resolution of patient queries and service requests. Provide personalized support with instant access to patient data, including medical histories, treatment plans, and real-time eligibility and benefit details, on a single interface. Improve operational efficiency and ensure data accuracy as Agentforce connects with external EMR systems, simplifies patient registration, and creates or updates patient-related clinical and administrative data, all while adhering to strict healthcare compliance.
- **[Agentforce for Payer Contact Center](https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_contact_center_agentforce.htm&release=264.0.0&type=5)**  
    By using Agentforce, payer contact center reps enhance every member interaction and resolve member queries and service requests faster. Reps get personalized support with instant access to member data, including claims, prior authorizations, real-time coverage and benefits, and provider network details, on a single interface. Agentforce connects with external systems, retrieves and summarizes claims and prior authorization data, and returns member coverage and provider network information, improving operational efficiency and data accuracy while adhering to strict healthcare compliance.
- **[Use Contact Center for Health Cloud](https://help.salesforce.com/s/articleView?id=ind.use_contact_center_for_health_cloud.htm&release=264.0.0&type=5)**  
    Health Cloud’s Contact Center personalizes the healthcare call center and helps you quickly respond to members’ queries, resolve issues, and raise requests.