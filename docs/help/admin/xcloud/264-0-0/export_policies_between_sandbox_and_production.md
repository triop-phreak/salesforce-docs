---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 26b83ae212cc9a8a800264c9cc9858b297d1558839271fb72ed142e23999cfae
title: Export Policies Between Sandbox and Production
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/export_policies_between_sandbox_and_production.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.export_policies_between_sandbox_and_production.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 747ccbffd83a4fbbe465296a4196b84f45d68c27c7d7da53d3938cae9f97a7e0
description: You can export privacy policies directly between your sandbox and production org. Use this feature to develop, test, and troubleshoot privacy policies while quickly converting them between your Salesforce environments.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Export Policies Between Sandbox and Production

You can export privacy policies directly between your sandbox and production org. Use this feature to develop, test, and troubleshoot privacy policies while quickly converting them between your Salesforce environments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Requires the Privacy Center license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23893e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23893e60 ">To create, edit, and schedule Privacy Policies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23893e60 ">Manage Privacy Center Policies</td>

          </tr>
        </tbody>
      </table>

Before you begin:

- To successfully export a policy from one org to another, ensure that the objects and fields targeted by the policy are present in the new org.
- If you create a policy in a pre-release sandbox, you can't import the policy to your production org until your production org is on the new release version. For example, a policy from a Spring '25 sandbox isn't compatible with a Winter '25 production org. Because policies gain new features and enhancements with each release, they're incompatible with prior-release orgs.

This task involves separate steps to complete in your sandbox and your production org.

Complete these steps in the org that you want to export the policy from.

1. In Privacy Center, click the **Privacy Policies** tab.
2. Locate the policy you want to export, click the associated dropdown arrow, and then click **Import or Export**.
    
    The policy export page opens in a new browser tab, with the Policy Id field prepopulated.
3. Click **Export**.
    
    The policy payload is generated in the Exported Policy field.
4. Copy the entire string for the exported policy.

Complete these steps in the org that you want to import the policy to.

- From the Privacy Policies list page, click **Import or Export**.
- Click the **Import Policy** tab.
- In the Policy to Import field, paste the string for the policy that you exported.
- Click **Import**.

The policy is now available for use in the new org.