---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f153a607eda5fe5825a987ee25218fa67d71cc08bd5349a20c5dcedf91c47af9
title: Assign Permissions to Health Cloud’s Embedded AI Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_einstein_embedded_ai_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_einstein_embedded_ai_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68e2860ce7ea344fde98e3c76fb3258cf1b9b9fb30d7ace18384759804d1025e
description: Provide users with the permission sets and permission set licenses required to access and use the Embedded AI features in Health Cloud.
products:
  - Health
release: "264"
---
# Assign Permissions to Health Cloud’s Embedded AI Users

Provide users with the permission sets and permission set licenses required to access and use the Embedded AI features in Health Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and Einstein for Service or Einstein for Sales add-on license</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Health Cloud Einstein 1 Edition</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28372e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28372e68 ">To assign permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28372e68 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Select the appropriate user.
3. In the Permission Set License Assignment related list, click **Edit Assignment**.
4. Select this permission set license:
    - Einstein GPT Sales Emails
5. Save your changes.
6. In the Permission Set Assignments related list, click **Edit Assignment**.
7. Move these permission sets to the Enabled Permission Sets list:
    - Action Plans
    - Care Plans Access
    - Health Cloud Foundation
    - Einstein for Service Innovations
    - Einstein Sales Emails
8. Save your changes.

#### See Also

- [_Salesforce Help_: Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai.htm&type=5&language=en_US)
- [_Salesforce Help_: Einstein for Health Cloud](https://help.salesforce.com/s/articleView?id=ind.hc_einstein_embedded_ai.htm&type=5&language=en_US)