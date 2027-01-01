---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61e51d3d45925f7e782a1c5e2904f79c11d382db4ef5c0945515166dd92f1172
title: Manage User Access for Business Relationship Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_business_relationship_plan_manage_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_business_relationship_plan_manage_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 067867c7ae11bd7c2e71121a69b55cf903b83a58c8d24bcd190aeb7be6f47142
description: To get your relationship team started with business relationship planning, assign relevant permissions to them.
products:
  - Financial Services
release: "264"
---
# Manage User Access for Business Relationship Plan

To get your relationship team started with business relationship planning, assign relevant permissions to them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with <span>Financial Services Cloud</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d267887e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d267887e62 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d267887e62 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d267887e62 ">To set field-level security and to edit object permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d267887e62 ">
              <p>Manage Profiles and Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

To provide your relationship managers access to business relationship plans, assign relevant permissions to them for Account Plans. See [Select Who Can Use Account Plans](https://help.salesforce.com/s/articleView?id=sales.account_plans_setup_assign_users.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note When you share account plans with other users, the account plan objective records automatically become accessible to them. This rule also applies to account plan objective measure records and account plan objective measure relation records. You can manage sharing of Account Plan Objective object by setting Organization-wide sharing to Controlled by Parent, Private, Public Read Only, or Public Read/Write.