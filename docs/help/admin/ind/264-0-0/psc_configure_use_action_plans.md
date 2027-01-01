---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b211e4ddd3ddf380c60ee02bffca55b648f89661016ae3b11339c6903612a28e
title: Configure and Use Action Plans in Public Sector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_configure_use_action_plans.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_configure_use_action_plans.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13d821a51c4593abc30820fdc49aa6daa243989d53dd560775e536343c2c78bd
description: Create plans to complete tasks that are required for business processes, such as application reviews and approvals.
products:
  - Public Sector
release: "264"
---
# Configure and Use Action Plans in Public Sector

Create plans to complete tasks that are required for business processes, such as application reviews and approvals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d64285e61">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64285e61 ">To set up and use Action Plans:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64285e61 ">Action Plans permission set</td>

        </tr>
      </tbody>
    </table>

Action Plans contain sets of tasks or checklist items that you can use to track and automate processes with repeatable steps. You can assign each task a priority, a deadline, and an owner, making it easy to collaborate among reviewers, inspectors, caseworkers, and other team members. Create Action Plan Templates with tasks for recurring processes, and then assign and customize the plans as necessary.

Use action plans to define and track:

- Assessment tasks, questions, and signature tasks for inspections and dynamic assessments
- Due diligence tasks, such as collecting audited financials from grant recipients
- Volunteer tasks for emergency program management
- Employee onboarding requirements
- Tasks associated with determining benefit eligibility
- Application review steps
- Evaluation sections for multi-stage grant application reviews, such as initial screening, technical review, and legal assessment
- Preparation and follow-up tasks from meetings and engagements with constituents

Here are the high-level tasks to grant users access to action plans.

For internal users:

- Assign the Action Plans permission set.
- Set up the Document Tracking and Approvals feature, if necessary.
- Enable access to the Action Plan, Action Plan Template, Document Checklist Item, and Recurrence Schedule objects on the user's profiles.

For constituents or partners on Experience Cloud sites:

- Enable access to the Action Plan, Action Plan Template, and Document Checklist Item, and Recurrence Schedule objects on the customer or partner community profiles.
- Create a permission set based on Licensing and Permitting Management For Communities or Benefit Assistance For Communities permission set license, depending on the use case. In the permission set, make sure that the Action Plans feature permission is enabled.
    
    See [License and Permit Site Prerequisites](https://help.salesforce.com/s/articleView?id=ind.psc_license_permit_site_prerequisites.htm&language=en_US&type=5) and [Benefit Assistance Site Prerequisites](https://help.salesforce.com/s/articleView?id=ind.psc_benefit_assistance_comm_settings.htm&language=en_US&type=5#psc_benefit_assistance_comm_settings).

#### See Also

- [Action Plans](https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans.htm&type=5&language=en_US)
- [Public Sector Solutions Product Licenses](https://docs.google.com/spreadsheets/d/1PvYbcxy1o4ef1LHL_NhyH_PKKKZvDTEmRt8Rm1DXKDQ/edit?gid=38008646#gid=38008646)