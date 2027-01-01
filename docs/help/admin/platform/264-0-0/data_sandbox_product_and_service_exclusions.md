---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6f6519c6a1458bb5dc80e9aa93bd98d6cb76546288553f2bd0f439ac90551cf
title: Product and Service Exclusions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/data_sandbox_product_and_service_exclusions.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.data_sandbox_product_and_service_exclusions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ad6d6671391a9ffe27d40c18489f27b2d1e2263ca97fbe0f31ead727b956846
description: Some products and services are enabled in production orgs and disabled by default in sandboxes. Some can be re-enabled, while others cannot.
products:
  - Salesforce Platform
release: "264"
---
# Product and Service Exclusions

Some products and services are enabled in production orgs and disabled by default in sandboxes. Some can be re-enabled, while others cannot.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19240e73">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19240e73 ">To view a sandbox:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19240e73 ">View Setup and Configuration</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19240e73 ">To create, refresh, activate, and delete a sandbox:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19240e73 ">Manage Dev Sandboxes (Developer or Developer Pro only) or Manage Sandboxes (all
            sandbox types)</td>

        </tr>
      </tbody>
    </table>

The following features are disabled and can’t be enabled in sandboxes.

- Contract expiration warnings
- Case escalation
    
    Contract expiration warnings and case escalation are disabled because they automatically send email to contacts, customers, and production org users.
- Subscription summary
- Data exports (by clicking **Export Now** or **Schedule Export** on the Weekly Export Service page in Setup)
- The ability to create Salesforce sandboxes
- The ability to copy email service addresses that you create in your sandbox to your production org
- The ability to publish Site.com sites

When creating a sandbox, some products that are enabled in your production org are disabled by default in the associated sandbox org. You can enable some of these disabled products in the sandbox org. Products that are disabled by default, and can be enabled in a sandbox.

- Sales Engagement
- Salesforce Inbox