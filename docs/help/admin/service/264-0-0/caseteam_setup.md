---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e13de5e45a5b146dc9f95db38044a872dd914f7926283d228724ffc61407937
title: Case Teams
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/caseteam_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.caseteam_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e8617da26caf44502fc46e3d785ec0acffec28ee162582a7c7aac46ffb3e0b43
description: Create case teams to help groups of people work together to solve cases. Before you create case teams, define team roles.
products:
  - Service Cloud
release: "264"
---
# Case Teams

Create case teams to help groups of people work together to solve cases. Before you create case teams, define team roles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d90202e55">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90202e55 ">To set up and manage case teams:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90202e55 ">
            <p>Customize Application</p>
            <p>Manage Users</p>
            <p style="margin-bottom:0;">Edit on cases</p>
          </td>

        </tr>
      </tbody>
    </table>

To let people create and work on case teams, add the Case Team related list to case page layouts.

Here’s what you can do with case teams:

- Predefine case teams so that users can quickly add people with whom they work.
- Create assignment rules that add predefined teams to cases that match specific criteria, such as when cases originate from emails.
- Create email alerts that notify team members when an action happens on a case, such as when a comment is added.

After you set up case teams, users can:

- Add people to the Case Team related list on cases.
- Choose one of the predefined roles that the person plays on the case. Roles determine the level of access to a case, such as read-only or read and write access.
- Add contacts to case teams, but they can only access cases when they’re enabled as customer portal users assigned to case page layouts. Customer portal users can’t update case teams or view case team roles.
- Filter case lists when they’re a team member, by choosing My Case Teams.
- Run a case report by choosing My team's cases from the View filter.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note Case teams count toward your org’s overall storage limit. Each team member on a case counts as 2 KB of storage space.

- **[What’s a Case Team?](https://help.salesforce.com/s/articleView?id=service.caseteam_def.htm&release=264.0.0&type=5)**  
    A case team is a group of people that work together to solve cases. For example, a case team can include support reps, support managers, and product managers.
- **[Create Case Team Roles](https://help.salesforce.com/s/articleView?id=service.caseteam_roles.htm&release=264.0.0&type=5)**  
    Before you set up case teams or predefine case teams, create roles to determine team members level of access to cases.
- **[Enable Role-Based Reporting](https://help.salesforce.com/s/articleView?id=service.caseteam_role_based_reporting.htm&release=264.0.0&type=5)**  
    Analyze and manage team member workloads better by creating custom reports that include team member roles.
- **[Predefine Case Teams](https://help.salesforce.com/s/articleView?id=service.caseteam_predefine_team.htm&release=264.0.0&type=5)**  
    After you define case team roles, you can predefine case teams so that service reps can quickly add frequent collaborators to cases.
- **[Set Up Email Alerts for Case Teams](https://help.salesforce.com/s/articleView?id=service.caseteam_setup_email_alerts.htm&release=264.0.0&type=5)**  
    Create email alerts for case teams so that each time a case is created or updated, team members are notified.
- **[Case Team Fields](https://help.salesforce.com/s/articleView?id=service.caseteam_fields.htm&release=264.0.0&type=5)**  
    Case teams have the following fields, listed in alphabetical order. Availability of fields depends on how your admin set up Salesforce.