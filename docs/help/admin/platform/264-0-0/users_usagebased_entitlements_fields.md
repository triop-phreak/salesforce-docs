---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eadc625ae2a976d9f58218cb69cf95ad59ebefa451481ff3069f5bcb00df0c5f
title: Usage-Based Entitlement Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/users_usagebased_entitlements_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.users_usagebased_entitlements_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 398912baf1f69d7f618bdfb863027de654073ace065df6d4e9c3aa0ee388c9f3
description: The Usage-Based Entitlements related list displays these fields. The fields aren’t editable, and they’re only visible if your Salesforce org is entitled to a resource.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Usage-Based Entitlement Fields

The Usage-Based Entitlements related list displays these fields. The fields aren’t editable, and they’re only visible if your Salesforce org is entitled to a resource.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71068e69">Column name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71068e72">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Column name" class="slds-cell-wrap" style="vertical-align:top;" headers="d71068e69 ">
              <samp class="parmname">Resource</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d71068e72 ">What your company can use.</td>

          </tr>
          <tr class="">
            <td data-label="Column name" class="slds-cell-wrap" style="vertical-align:top;" headers="d71068e69 ">
              <samp class="parmname">Resource ID</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d71068e72 ">The unique identifier for this line item.</td>

          </tr>
          <tr class="">
            <td data-label="Column name" class="slds-cell-wrap" style="vertical-align:top;" headers="d71068e69 ">
              <samp class="parmname">Start Date</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d71068e72 ">The day your contract begins.If you have multiple contracts affecting this
              resource, this field reflects the earliest start date among your contracts.</td>

          </tr>
          <tr class="">
            <td data-label="Column name" class="slds-cell-wrap" style="vertical-align:top;" headers="d71068e69 ">
              <samp class="parmname">End Date</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d71068e72 ">The day your contract ends.If you have multiple contracts affecting this
              resource, this field reflects the latest end date among your contracts.</td>

          </tr>
          <tr class="">
            <td data-label="Column name" class="slds-cell-wrap" style="vertical-align:top;" headers="d71068e69 ">
              <samp class="parmname">Frequency</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d71068e72 ">
              <p>If Monthly, <samp class="parmname">Allowance</samp> is reset at the beginning of each
                month.</p>
              <p style="margin-bottom:0;">If Once, <samp class="parmname">Allowance</samp> is available until <samp class="parmname">End
                  Date</samp>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Column name" class="slds-cell-wrap" style="vertical-align:top;" headers="d71068e69 ">
              <samp class="parmname">Allowance</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d71068e72 ">The amount of a resource that your org can use. If
              <samp class="parmname">Frequency</samp> is Monthly, the month begins on your
              <samp class="parmname">Start Date</samp>.
            </td>

          </tr>
          <tr class="">
            <td data-label="Column name" class="slds-cell-wrap" style="vertical-align:top;" headers="d71068e69 ">
              <samp class="parmname">Amount Used</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d71068e72 ">The amount of this resource that your org is using. This field is updated only
              on active production orgs. Sandbox and trial orgs aren’t updated.</td>

          </tr>
          <tr class="">
            <td data-label="Column name" class="slds-cell-wrap" style="vertical-align:top;" headers="d71068e69 ">
              <samp class="parmname">Usage Date</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d71068e72 ">The date an event occurred that deducted from the tenant's entitlement.</td>

          </tr>
          <tr class="">
            <td data-label="Column name" class="slds-cell-wrap" style="vertical-align:top;" headers="d71068e69 ">
              <samp class="parmname">Last Updated</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d71068e72 ">The most recent date and time when Salesforce took a snapshot of your org’s
              usage for this resource. This field is updated only on active production orgs.
              Sandbox and trial orgs aren’t updated.</td>

          </tr>
        </tbody>
      </table>

For more information about resources your org is entitled to, contact your Salesforce account representative.

#### See Also

- [Usage-Based Entitlements](https://help.salesforce.com/s/articleView?id=platform.users_understanding_tenant_usage_entitlements.htm&release=264.0.0&type=5 "A usage-based entitlement is a limited resource that your organization can use on a periodic basis. For example, the allowed number of monthly logins to a Partner Community is a usage-based entitlement.")
- [View Your Salesforce Org’s Usage-Based Entitlements](https://help.salesforce.com/s/articleView?id=platform.users_usagebased_entitlements_viewing.htm&release=264.0.0&type=5 "Look at your company’s usage-based entitlements to know which resources your org is entitled to.")