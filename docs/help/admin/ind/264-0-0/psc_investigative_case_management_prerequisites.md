---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d30c5d8e94cc6086894916a36b43fd92c574fcbee29202484c09245ee935242f
title: Investigative Case Management Prerequisites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_investigative_case_management_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_investigative_case_management_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94d8ade5f0a28545dd1a8cb962a9141462b4d27fde80be401473b3ab45d3756e
description: Before you set up Investigative Case Management in Public Sector, complete the prerequisites. Enable care plans and program and benefit management settings only if you plan to use care plans and manage investigative cases for social programs. With Salesforce Go, you can set up and configure Investigative Case Management from one streamlined setup location.
products:
  - Public Sector
release: "264"
---
# Investigative Case Management Prerequisites

Before you set up Investigative Case Management in Public Sector, complete the prerequisites. Enable care plans and program and benefit management settings only if you plan to use care plans and manage investigative cases for social programs. With Salesforce Go, you can set up and configure Investigative Case Management from one streamlined setup location.

## Enable Timeline

Give investigators and caseworkers a chronological view of a case’s past, ongoing, and upcoming activities, such as new case participant or new regulatory code violation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23660e56">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23660e56 ">To configure a Timeline:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23660e56 ">Read and Edit access for the objects that you’re including on the
                Timeline</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Timeline and select it.
2. Turn on **Timeline Configuration**.
    
    Enabling Timeline is a one-time task. After you enable Timeline in your org, you can’t disable it.

After you enable Investigative Case Management, in the prerequisite task that follows, Salesforce configures the Timeline component with the Case object that serves as the basis of the timeline. These objects are configured as related objects:

- Action Plan
- Assessment
- Case Participant
- Custody Item Relation
- Regulatory Code Violation

See [Configure Timeline](https://help.salesforce.com/s/articleView?id=ind.psc_admin_timelines.htm&type=5&language=en_US).

## Enable Investigative Case Management

Turn on investigative case management to activate the Investigative Case Management console app. Caseworkers can create and manage investigative cases, and work with Casework Overview, a predefined case record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23660e145">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23660e145 ">To enable investigative case management:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23660e145 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Program and Case Management, and then select **Investigative Case Management Settings**.
2. Turn on Let users access the Public Sector: Investigative Case Management console app and Casework Overview.

## Enable Path

Turn on path so that the Path component is visible on the case record page.

1. From Setup, in the Quick Find box, enter Path, and then select **Path Settings**.
2. Click **Enable**.

See [Enable Path](https://help.salesforce.com/s/articleView?id=sales.path_enable.htm&type=5&language=en_US).

## Enable Case Proceedings

Turn on case proceedings so that caseworkers can manage and track legal proceedings and their related investigations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23660e256">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23660e256 ">To enable case proceedings:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23660e256 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Program and Case Management, and then select **Case Proceedings Settings**.
2. Turn on Create and manage case proceedings.

## Enable Evidence Management

Turn on evidence management so that investigators and caseworkers can create and manage evidence, which is recorded as a custody item for a case.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23660e323">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23660e323 ">To enable evidence management:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23660e323 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Evidence, and then select **Evidence Management Settings**.
2. Turn on Evidence Management.

## Enable Care Plans

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23660e387">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23660e387 ">To enable care plans:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23660e387 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Care, and then select **Care Plan Settings**.
2. Turn on Create and manage care plans.

## Enable Program and Benefit Management

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23660e451">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23660e451 ">To enable program and benefit management settings:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23660e451 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Benefit, and then select **Program and Benefit Management Settings**.
2. Turn on Create and manage your programs, benefits, and goals.
3. Select **Benefit Disbursement Settings**, and then turn on Create and manage benefit disbursements.

## Set Field-Level Security

Give users access to fields that aren't visible or accessible by default so that the fields are available for managing investigative cases

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23660e527">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23660e527 ">To set field-level security:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23660e527 ">
                <p>Manage Profiles and Permission Sets </p>
                <p>AND</p>
                <p style="margin-bottom:0;">Customize Application</p>
              </td>

            </tr>
          </tbody>
        </table>

See [Modify Field Access Settings](https://help.salesforce.com/s/articleView?id=platform.modifying_field_access_settings.htm&type=5&language=en_US) and [Set Field-Level Security for a Field on All Profiles](https://help.salesforce.com/s/articleView?id=platform.users_fields_fls.htm&type=5&language=en_US).

1. On the Custody Item object, make Description and Status visible to all profiles.
2. On the Custody Chain Entry object, make Custody Item ID visible to all profiles.

## Set Up Group Membership

To show group representation in the Actionable Relationship Center (ARC) graphs on the Case Relationships and Case Participants tabs in Casework Overview, enable group membership.

The ARC graphs show your case’s relationships with other objects, and the relationships of the different participants involved in a case. For example, to show the relationship between defense council members, represent them as a group that includes defense lawyer and defendant.

See [Set Up Group Membership](https://help.salesforce.com/s/articleView?id=ind.group_membership_set_up.htm&type=5&language=en_US).

## Set Up Interaction Summaries

Help investigators, caseworkers, and other users capture and manage interaction notes by using interaction summaries.

The enhanced interaction note interface enables users to seamlessly create meeting notes; add interaction details, attendees, and interest tags; and share the notes with other users. See [Set Up Interaction Summaries](https://help.salesforce.com/s/articleView?id=ind.psc_interaction_summaries.htm&type=5&language=en_US).

## Set Up Dynamic Assessments for Investigative Cases

To help incident managers conduct preliminary assessments and to support investigators perform case and risk evaluations, set up dynamic assessments.

1. Assign these permission sets to the users who set up and work with Dynamic Assessments.
    
    - Action Plans
    - Dynamic Assessment Access
    - Industries Assessment
    - OmniStudio Admin
    
    Alternatively, assign the admins the Public\_Sector\_Solutions\_Admin permission set group to assign them the required permission sets. The permission set group also provides access to additional common features that the admins can set up for users.
    
    See [View and Assign Permission Sets in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_admin_concept_psc_permsets.htm&release=264.0.0&type=5 "Understand permission sets in Public Sector and how to assign them to users.") and [View and Assign Permission Set Groups in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_view_and_assign_permission_set_groups.htm&release=264.0.0&type=5 "Use permission set groups to assign users the permission sets they require based on their persona or job function.").
2. Assign these permission sets to the users who work with Dynamic Assessments. For example, case managers, caseworkers, and investigators.
    
    - Dynamic Assessment Access
    - Industries Assessment
    - Action Plans
    - OmniStudio User
    - For Dynamic Assessments involving regulatory compliance, Public Sector Access
    - For onsite Dynamic Assessments, Industries Visit
    
    Alternatively, assign the users the Investigative\_Case\_Management\_Officer permission set group to assign them the required permission sets. The permission set group also provides access to additional common features.
    
    See [View and Assign Permission Sets in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_admin_concept_psc_permsets.htm&release=264.0.0&type=5 "Understand permission sets in Public Sector and how to assign them to users.") and [View and Assign Permission Set Groups in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_view_and_assign_permission_set_groups.htm&release=264.0.0&type=5 "Use permission set groups to assign users the permission sets they require based on their persona or job function.").
3. [Turn on Discovery Framework](https://help.salesforce.com/s/articleView?id=ind.psc_dynamic_assessments_prerequisites.htm&type=5&language=en_US).

## Add Action Plans, Case Episodes, and Case Proceedings Related Lists to Cases

Make action plans, case episodes, and case proceedings available as related lists for a case.

1. From the object management settings for cases, select **Case Page Layouts**.
2. Click **Case Layout**.
3. In the palette, click **Related Lists**.
4. Drag Action Plans, Case Episodes, and Case Proceedings to the Related Lists area of the layout.
5. Save your changes.

## Assign Permissions

1. Assign these permission sets to anyone who sets up Investigative Case Management, for instance a Salesforce admin.
    
    - Action Plans
    - ARC Access
    - Care Plans Access
    - Case Proceedings
    - Dynamic Assessment Access
    - Evidence Management
    - Group Membership
    - Industries Visit
    - Interaction Summary
    - Investigative Case Management
    - OmniStudio Admin
    - Public Sector Access
    
    Alternatively, assign the users the Investigative\_Case\_Management\_Officer permission set group to assign them the required permission sets. The permission set group also provides access to additional common features.
2. Assign these permission sets to an internal user who works with investigative cases, for instance investigators or caseworkers.
    
    - Action Plans
    - ARC Access
    - Care Plans Access
    - Case Proceedings
    - Complaints Management Access
    - Dynamic Assessment Access
    - Evidence Management
    - Group Membership
    - Industry Assessment
    - Industries Visit
    - Interaction Summary
    - Investigative Case Management
    - OmniStudio User
    - Public Sector Access
    
    Alternatively, assign the users the Investigative\_Case\_Management\_Officer permission set group to assign them the required permission sets. The permission set group also provides access to additional common features.

See [View and Assign Permission Sets in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_admin_concept_psc_permsets.htm&release=264.0.0&type=5 "Understand permission sets in Public Sector and how to assign them to users.") and [View and Assign Permission Set Groups in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_view_and_assign_permission_set_groups.htm&release=264.0.0&type=5 "Use permission set groups to assign users the permission sets they require based on their persona or job function.").

#### See Also

- [Casework Overview Components](https://help.salesforce.com/s/articleView?id=ind.psc_casework_overview_components.htm&type=5&language=en_US)