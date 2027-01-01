---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 319023e7e95144d6c3bcaee8f35f21af1de5f260d47bd2dc73d775f1d01c97a5
title: How Do Permissions for Territories Affect Feature and Data Access?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/tm2_how_access_permissions_work.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.tm2_how_access_permissions_work.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 653a66750d8f9277b9a37eed102be1bbdba3504bb5f6360959dafdb56e3a5319
description: Anticipate how permissions for Sales Territories affect administration and provide access to records and data.
products:
  - Sales Cloud
release: "264"
---
# How Do Permissions for Territories Affect Feature and Data Access?

Anticipate how permissions for Sales Territories affect administration and provide access to records and data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic for some features and Lightning Experience for all features</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

Make sure that user permissions provide the appropriate level of access for users. For example, if you want Sales Operations managers and selected Sales managers to be able to manage territories, assign the Manage Territories permission to them. Anyone who also creates account assignment rules needs the View All Records permission on Accounts.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note Sales Territories operations that require Manage Territories also require View Setup and Configuration for accessing Setup. View Setup and Configuration isn’t required for performing those operations via API.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:65.39792387543253%">
        <col style="width:34.602076124567475%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d63355e83">Responsibility</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d63355e86">Required permissions, roles, or ownership</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Responsibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d63355e83 ">Administer specific territories and their descendants</td>

          <td data-label="Required permissions, roles, or ownership" class="slds-cell-wrap" style="vertical-align:top;" headers="d63355e86 ">
            <p>Administer Territory Operations</p>
            <p style="margin-bottom:0;">Also requires configuration for the
              TerritoryAdminAssignment standard object through Salesforce API version 63 and
              later.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Responsibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d63355e83 ">
            <ul>
              <li>Create territory models and all related records (such as territory
                types)</li>

              <li>View and manage territory models in all states:
                <samp>Planning</samp>,
                <samp>Active</samp>, and
                <samp>Archived</samp>
              </li>

              <li>Activate, archive, delete, or clone territory models</li>

              <li>View territory information on territory-assigned accounts and leads for
                territories in models in <em>all</em> states
                (<samp>Planning</samp>,
                <samp>Active</samp>, and
                <samp>Archived</samp>)
              </li>

            </ul>
          </td>

          <td data-label="Required permissions, roles, or ownership" class="slds-cell-wrap" style="vertical-align:top;" headers="d63355e86 ">Manage Territories</td>

        </tr>
        <tr class="">
          <td data-label="Responsibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d63355e83 ">
            <ul>
              <li>Create or edit account assignment rules</li>

            </ul>
          </td>

          <td data-label="Required permissions, roles, or ownership" class="slds-cell-wrap" style="vertical-align:top;" headers="d63355e86 ">
            <p>View All Records on Accounts AND Manage Territories </p>
            <p>AND</p>
            <p>View Setup and
              Configuration OR Customize Application</p>
            <p style="margin-bottom:0;">The fields available for account assignment
              rules depend on account field-level security settings. For example, a user has
              permissions to create account assignment rules, but their profile prevents them from
              viewing <samp class="parmname">Annual Revenue</samp> on accounts. They can’t create account
              assignment rules that include that field.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Responsibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d63355e83 ">
            <ul>
              <li>View the Salesforce Setup tree, including territories settings</li>

              <li>View the territory model in <samp>Active</samp> state,
                including its related records (such as territory types and assignment
                rules) and other elements (such as the territory hierarchy)</li>

              <li>View the names of all accounts and leads assigned to territories in the
                <samp>Active</samp> territory model
              </li>

              <li>View territory information on territory-assigned accounts and leads for
                territories in models in the <samp>Active</samp> state
                only</li>

            </ul>
          </td>

          <td data-label="Required permissions, roles, or ownership" class="slds-cell-wrap" style="vertical-align:top;" headers="d63355e86 ">View Setup and Configuration</td>

        </tr>
        <tr class="">
          <td data-label="Responsibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d63355e83 ">
            <p style="margin-bottom:0;" dir="ltr" id="tm2_how_access_permissions_work__docs-internal-guid-d039fcc4-bd87-f209-1ff1-fb0ace91e1ab"><a name="tm2_how_access_permissions_work__docs-internal-guid-d039fcc4-bd87-f209-1ff1-fb0ace91e1ab"><!-- --></a>View
              data for models in <samp>Planning</samp> and
              <samp>Archived</samp> states on reports that include
              territories, assigned records, or rules
            </p>
          </td>

          <td data-label="Required permissions, roles, or ownership" class="slds-cell-wrap" style="vertical-align:top;" headers="d63355e86 ">Manage Territories</td>

        </tr>
        <tr class="">
          <td data-label="Responsibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d63355e83 ">Manually assign a territory to an opportunity</td>

          <td data-label="Required permissions, roles, or ownership" class="slds-cell-wrap" style="vertical-align:top;" headers="d63355e86 ">Manual assignment capabilities depend on a few factors. See <a href="https://help.salesforce.com/s/articleView?id=sales.tm2_assign_territory_to_opportunity_considerations.htm&amp;release=264.0.0&amp;type=5" title="Set your expectations for when you assign opportunities to territories manually through Sales Territories. Assignment options depend on your access to those opportunities’ parent records and your Salesforce user interface.">Requirements for Assigning
              Opportunities to Territories Manually</a>.</td>

        </tr>
      </tbody>
    </table>