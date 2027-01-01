---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc85cf1ed98afa19354c5345f3db9bb46c04e21f9f5ffcdce959170d15f76b9d
title: Assessment Tasks Based Visit Planning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_assessment_tasks_based_visit_planning.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_assessment_tasks_based_visit_planning.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1766ccc40dd70aa8c2bf05862be359c58feed9661cfb8fd40c4620cd88ee99d
description: Create visits for accounts that have non-standard assessment tasks assigned to them.
products:
  - Consumer Goods
release: "264"
---
# Assessment Tasks Based Visit Planning

Create visits for accounts that have non-standard assessment tasks assigned to them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Edition</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d5647e49">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5647e49 ">To create visits based on assessment tasks:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5647e49 ">Visit Planning</td>
          </tr>
        </tbody>
      </table>

Note: You can use this capability by creating visits from job lists in the mobile app.

The start time of visits is determined using these criteria:

- The operating hours configured for the user in the Internal Organization Unit settings.
- If no operating hours are configured for the user in the Internal Organization Unit, the visit is created with a default start time of 9:00 AM and its status is set to Unscheduled.

1. From the App Launcher, find and select Visits.
2. Click Generate Visits.
3. On the Select a visit planning option screen, select Assessment Based and click Next.
4. On the Assessment Task Filters screen, select an Internal Organization Unit and a Date and click Next.
5. On the Select Accounts screen, select at least one account to include in the visit and click Next.
    
    Only accounts that are linked to the selected Internal Organization Unit are listed.
6. On the Review User–Account Assignments screen, select at least one user–account assignment to include in the visit and click Next.
    
    The assignments listed are based on the account team member periods that are active on the selected date.
7. On the Assessment Task Results screen, review the non-standard assessment tasks that match your selected criteria. Select the tasks for which you want to create visits and save your changes.
    
    The system creates visits for the selected assessment tasks and displays a confirmation. To avoid duplicates, the system skips visit creation if a visit already exists for the same user, account, and date with an overlapping time window.