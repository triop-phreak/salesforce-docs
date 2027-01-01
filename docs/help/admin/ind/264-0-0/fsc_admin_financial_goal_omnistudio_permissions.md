---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f939381e949a1ebb3de0e5a2512792dd8fd2709ffd7b2e154b87ebeba1ea3ca9
title: Assign OmniStudio Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_financial_goal_omnistudio_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_financial_goal_omnistudio_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d36074c4e5348dd07aa5701e61ddf1f1ad17d63a10078edb6f5601d1a9f55879
description: Financial plans and goals use OmniStudio to create a customized experience for creating, editing, and deleting financial goals. Give users access to OmniStudio so that they can create and run OmniScripts, Data Mappers, FlexCards, and Integration Procedures.
products:
  - Financial Services
release: "264"
---
# Assign OmniStudio Permissions

Financial plans and goals use OmniStudio to create a customized experience for creating, editing, and deleting financial goals. Give users access to OmniStudio so that they can create and run OmniScripts, Data Mappers, FlexCards, and Integration Procedures.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d249506e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d249506e69 ">To use financial plans and goals, OmniScript, Data Mappers, FlexCards, and Integration
              Procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d249506e69 ">
              <p dir="ltr">Financial Services Cloud Extensions OR FSC Sales</p>
              <p>AND</p>
              <p style="margin-bottom:0;">OmniStudio User OR OmniStudio Admin permissions set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Make sure that the OmniStudio Admin or OmniStudio User permission set is assigned to your users.
3. If a permission set isn't assigned to a user, follow these steps:
    1. In the Permission Set Assignments related list, click **Edit Assignments**.
    2. Add the OmniStudio Admin or OmniStudio User permission set to Enabled Permission Sets.
    3. Save your changes.

#### See Also

- [OmniStudio](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&type=5&language=en_US)