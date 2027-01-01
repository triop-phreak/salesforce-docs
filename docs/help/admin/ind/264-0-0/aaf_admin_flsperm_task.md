---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6a4f5f517bbdf1a542e36af2821cb05c8910cdaec134425551fbce75a1a7d0e
title: Set Field-Level Security for Advanced Account Forecasting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aaf_admin_flsperm_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aaf_admin_flsperm_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd5bd31c11912c8d86ceb875c48e089020937fea65423d1ccb5fb7c96283ad50
description: To differentiate the forecast data that various users can view, configure the field-level security for the Advanced Account Forecast Set Use object and the forecast fact object.
products:
  - Manufacturing
release: "264"
---
# Set Field-Level Security for Advanced Account Forecasting

To differentiate the forecast data that various users can view, configure the field-level security for the Advanced Account Forecast Set Use object and the forecast fact object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d111708e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d111708e72 ">To modify field-level security:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d111708e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Any changes to the Forecast Context, Advanced Account Forecast Set, and Name fields on the Advanced Account Forecast Set Use object can disrupt your forecast data, so we recommend that you limit access to these fields. You can choose to provide read-only access to these fields for all profiles other than the System Administrator profile.

1. In Setup, from the object management settings for Advanced Account Forecast Set Use, go to **Fields & Relationships**.
2. Select the field you want to modify.
3. Click **Set Field-Level Security**.
4. Specify the field's access level.
5. Save your changes.
6. Repeat the steps to specify field-level access for the forecast fact object.

#### See Also

- [Field-Level Security](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&type=5&language=en_US)