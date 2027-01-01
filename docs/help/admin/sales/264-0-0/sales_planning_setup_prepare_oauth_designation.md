---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4dcb5642604a03a3250f80edf70cf895320d50b68e6ad518de0bbf71bc54b69d
title: Designate an OAuth User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_planning_setup_prepare_oauth_designation.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_planning_setup_prepare_oauth_designation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df95a5fc85bc4681b04a76058c72e50240a9d052cc41564b22d3214b57bfcff1
description: Assign yourself or a colleague as the OAuth user. Sales Planning processes data management and optimizations through the OAuth user. That way, nobody’s affected during intensive system processing.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Designate an OAuth User

Assign yourself or a colleague as the OAuth user. Sales Planning processes data management and optimizations through the OAuth user. That way, nobody’s affected during intensive system processing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Sales Planning in English only, and only if you have Web Services API enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46194e68">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46194e68 ">To designate an OAuth user:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46194e68 ">Sales Planning Admin permission set</td>

          </tr>
        </tbody>
      </table>

Regardless of who creates and manages sales plans, Sales Planning processes that work through the OAuth user. The designated user requires access to Sales Planning and any Salesforce objects involved in the data import process, such as the Account and Contact objects.

1. Familiarize yourself with the required permission set license and permission sets for the OAuth user in [Roles, Permissions, and Allocations](https://help.salesforce.com/s/articleView?id=sales.sales_planning_setup_prepare_permission_sets_considerations.htm&release=264.0.0&type=5 "Determine each team member’s level of authority based on their roles and responsibilities. And anticipate query allocations in Sales Planning."). Then add them for that user.
2. To designate yourself as the OAuth user, log in to Salesforce. Or to designate a teammate, ask that teammate to log in to Salesforce.
    
    Whomever you designate as the OAuth user completes the rest of this procedure.
3. Click the **Sales Planning Settings** tab.
4. Click **Authorize**.