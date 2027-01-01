---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0132cdedc8c18418600bc09f96d660ab60ae022e90800db9c28a1c7359567a6a
title: Stage Management for Digital Origination for Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_stage_management_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_stage_management_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a57f36c79e1556d81ef0b036952d86451add7518e31aa8c6eec66955de3adc46
description: Use Stage Management to automate and manage business process stages and gain control over the record stage progress. For Digital Origination for Lending, it restricts the Stage field values on an Application Form Product, allowing only defined transitions. You can offer applicants customizable actions after each transition. Define stage transition criteria on the Application Form Product object and create a transition plan for each process stage. Following each transition, Compliant Data Sharing participant records are created and updated to manage user visibility levels throughout the application process.
products:
  - Financial Services
release: "264"
---
# Stage Management for Digital Origination for Lending

Use Stage Management to automate and manage business process stages and gain control over the record stage progress. For Digital Origination for Lending, it restricts the Stage field values on an Application Form Product, allowing only defined transitions. You can offer applicants customizable actions after each transition. Define stage transition criteria on the Application Form Product object and create a transition plan for each process stage. Following each transition, Compliant Data Sharing participant records are created and updated to manage user visibility levels throughout the application process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong>
              Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

Set up Stage Management for Digital Origination for Lending using the tasks in this section.

A transition is any change to the value in the Stage field on an Application Form Product. A defined set of transitions prevents applicants from updating the stage to invalid values. For example, create a stage definition that enables the transition of the stage from Intake to Submitted, but prevents the transition from Submitted to Intake.

To set up Stage Management, use Compliant Data Sharing to govern data accessibility for users on the Application Form, Application Form Product, and Party Profile objects. Next, create a mapping between the participant role name and participant role ID using an Apex class and a flow. The user access level, visibility status, and stage value are determined by three decision matrices when the application form product is in a defined stage, such as Intake and Contract Generation. Finally, create and activate the Digital Origination for Lending Stage Management transitions.

- **[Use Case Example Stage Management for Digital Origination for Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_stage_management_example.htm&release=264.0.0&type=5)**  
    To learn how to restrict the Stage field values on an Application Form Product, review a personal loan application scenario, and then learn how to set it up.
- **[Example: Stage Management Plan for Application Form](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_stage_management_loan_example.htm&release=264.0.0&type=5)**  
    Define stages for the application form product object for unsecured loans. Use Stage Management to configure conditions for record transitions. Specify actions for when the record reaches a stage.
- **[Set Up and Assign Permissions for Stage Management](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_stage_management_assign_permissions.htm&release=264.0.0&type=5)**  
    Assign the Digital Lending and Stage Management permissions.
- **[Turn on Stage Management for Digital Origination for Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_stage_management_enable.htm&release=264.0.0&type=5)**  
    To create stage definitions for your business processes, enable the Stage Management setting.
- **[Set Up Compliant Data Sharing for Stage Management Digital Origination for Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_stage_management_compliant_data_sharing.htm&release=264.0.0&type=5)**  
    Admins and compliance managers can use Compliant Data Sharing to configure advanced data sharing rules, so that they can improve compliance with regulations and company policies. They can control and monitor what data gets shared with whom, without writing complex code.
- **[Create Permission Sets for Compliant Data Sharing for Digital Origination for Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_stage_management_cds_user_permission_set.htm&release=264.0.0&type=5)**  
    Create a permission set for the users who configure Digital Lending, Stage Management, and Compliant Data Sharing and another permission set for Compliant Data Sharing users.
- **[Enable Compliant Data Sharing for Objects for Digital Origination for Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_stage_management_cds_objects.htm&release=264.0.0&type=5)**  
    Turn on Compliant Data Sharing for the CRM and Experience Cloud users.
- **[Add Participant Roles for Digital Origination for Lending Objects](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_stage_management_participant_roles.htm&release=264.0.0&type=5)**  
    Create participant roles for the Application Form, Application Form Product, and Party Profile objects.
- **[Create Participant Groups for Compliant Data Sharing Digital Origination for Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_stage_management_participant_groups.htm&release=264.0.0&type=5)**  
    Create the Underwriter\_Group and Agent\_Group participant groups. Compliant Data Sharing uses participant groups to define groups of users with the same role in their record interactions.
- **[Create an Apex Class CDSCacheHelper](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_stage_management_apex_helper.htm&release=264.0.0&type=5)**  
    This Apex class creates a mapping from the participant role name to the participant role ID and from the participant group name to the participant group ID.
- **[Create an Apex Class CDSUtil](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_stage_management_apex_cdsutil.htm&release=264.0.0&type=5)**  
    Add a step that runs an Apex class when the stage transitions from Intake to Submitted by running a Flow. The business logic run after a stage transition is built into the Apex class, and a Salesforce Flow calls the Apex class.
- **[Create Digital Origination for Lending Stage Management Flow](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_stage_management_autolaunched_flow.htm&release=264.0.0&type=5)**  
    Create an AutoLaunched Flow with an Apex Action element that is set to run the AutoLoanCDSUtil Apex file.
- **[Create Decision Matrix for Digital Origination for Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_stage_management_decision_matrix.htm&release=264.0.0&type=5)**  
    A decision matrix matches input values to a table row and returns the row's output values. Expression sets and various digital procedures can call decision matrices. Decision matrices accept JSON input from, and return JSON output to the digital processes that call the matrices. Decision matrices are useful for implementing complex rules in a systematic, readable manner.
- **[Create a Stage Definition for Digital Origination for Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_stage_management_stage_definition.htm&release=264.0.0&type=5)**  
    Create a stage definition for the Application Form Product reference object and the Stage field.
- **[Set Up Stage Transitions for Digital Origination for Lending](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_stage_management_transition.htm&release=264.0.0&type=5)**  
    Activate the Digital Lending Stage Management stage definition. Stage transitions specify the criteria and conditions to facilitate the transition between the business process stages. Use stage transition to configure the movement from one stage to another.