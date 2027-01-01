---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab8bf752d879d5d74089f97a9155068878fc41469a0a646af03277282801256b
title: Enable and Configure Features for Volunteer Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/volunteer_mgmt_configure_volunteer_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.volunteer_mgmt_configure_volunteer_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49380553aa29799a9bc986b357db0c9db2e1709d698afba23dcc3c88ae7401d8
description: Set up the components and tools that give you deeper insight into your volunteer data and provide automation around volunteer management processes.
products:
  - Nonprofit
release: "264"
---
# Enable and Configure Features for Volunteer Management

Set up the components and tools that give you deeper insight into your volunteer data and provide automation around volunteer management processes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where Volunteer Management is enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d39850e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39850e71 ">To turn on Salesforce common components:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39850e71 ">Manage Volunteer Data permission set</td>

          </tr>
        </tbody>
      </table>

1. Set up [Action Plans](https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans.htm&language=en_US)— Define the required tasks for a process such as a volunteer initiative or other activities.
    
    Actions plans can be applied to the Application Form, Position, and Job Position objects.
2. To create and review applications, set up [Form Framework](https://help.salesforce.com/s/articleView?id=ind.grmk_form_framework.htm&language=en_US).
3. Add [Form Framework components](https://help.salesforce.com/s/articleView?id=ind.grmk_form_application_components.htm&language=en_US) to Lightning Record Pages.
4. To track stages for certain objects, set up [Stage Management](https://help.salesforce.com/s/articleView?id=ind.stage_management.htm&language=en_US).
    
    Stage Management can track stages for these objects.
    
    - Volunteer Initiative — For example, track an initiative’s progress through stages and internal approvals, from upcoming and in progress statuses, to completion.
    - Job Position Assignment — For example, track assignments that need approvals or that need hours approved.
    - Job Position Shift — For example, track stages to prepare internally for when a shift is upcoming or completed.
    - Job Position — For example, track stages to support the job positions, from development to fulfillment, and the internal review processes.
    - Position — For example, track stages to support positions, from development to fulfillment, and the internal review processes.
    - Application Form — For example, track stages to review and approve applications.
5. Add [Stage Management components](https://help.salesforce.com/s/articleView?id=ind.stage_management_record_stage_overview.htm&language=en_US) to Lightning Record Pages.
6. Set up an [approval process](https://help.salesforce.com/s/articleView?id=platform.approvals_getting_started.htm&language=en_US) for your volunteer initiatives.
7. As a prerequisite to creating an Experience Cloud site, [Enable Digital Experiences](https://help.salesforce.com/s/articleView?id=experience.networks_enable.htm&language=en_US).
8. [Create an Experience Cloud site](https://help.salesforce.com/s/articleView?language=en_US&id=experience.networks_creating.htm).
    
    A volunteer portal helps volunteers complete tasks. For example, a portal built on an Experience Cloud site can provide a place for volunteers to register, complete onboarding, attend training or continuing education, view and sign up for volunteer opportunities, upload documentation, and track the hours they’ve volunteered.