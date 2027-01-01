---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e2be851de8851cb5d037a2befe97a4e230d2b13163535da4727f3e841ac95ff
title: Enable Financial Account Management Standard Objects and Configure Context Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/collections_compliance_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.collections_compliance_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 111f8400aced3d76c931972f16401a3cab531289b752ced3ba8f304f22bbee16
description: To use the Financial Account and related standard objects, enable Financial Account Management Standard Objects. To access and configure context definitions, enable Context Definitions.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Enable Financial Account Management Standard Objects and Configure Context Definitions

To use the Financial Account and related standard objects, enable Financial Account Management Standard Objects. To access and configure context definitions, enable Context Definitions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.collections_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Collections. Then learn how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13855e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13855e68 ">To enable Financial Account Management Standard Objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13855e68 ">
              <p>Industry Service Excellence OR Industry Sales Excellence</p>
              <p>AND</p>
              <p>OmniStudio User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Financial Services Cloud Extension OR FSC Foundation OR FSC Service OR FSC Sales</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13855e68 ">To enable Context Definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13855e68 ">Context Service Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. In Setup, find and select **Financial Account Settings**, and then turn on Financial Account Management Standard Objects.
2. In Setup, find and select **Context Service Settings**, and then turn on Context Definitions.
3. Make sure that you set up a compliance application that can verify the call compliance rules based on your business requirements. You can set up [the Salesforce compliance application, Process Compliance Navigator](https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite.htm&language=en_US), or a third-party application.