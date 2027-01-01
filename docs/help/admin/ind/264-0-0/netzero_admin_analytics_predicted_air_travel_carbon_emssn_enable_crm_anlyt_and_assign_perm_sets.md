---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8ff4a15af0d7ccbb319f900f5b6c5e27eaeb594ac46eb37be506240aba06780
title: Enable CRM Analytics and Assign Permission Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_admin_analytics_predicted_air_travel_carbon_emssn_enable_crm_anlyt_and_assign_perm_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_admin_analytics_predicted_air_travel_carbon_emssn_enable_crm_anlyt_and_assign_perm_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 97392d944e4b84502fc0cd6443c54242b5469b991899700f7821c0a2c9ab7565
description: Enable CRM Analytics in your instance, assign the required permission sets to your admins and users, and give the Analytics Cloud Integration User profile access to the fields that the app uses.
products:
  - Net Zero
release: "264"
---
# Enable CRM Analytics and Assign Permission Sets

Enable CRM Analytics in your instance, assign the required permission sets to your admins and users, and give the Analytics Cloud Integration User profile access to the fields that the app uses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Developer</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15132e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15132e69 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15132e69 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. [Enable CRM Analytics](https://help.salesforce.com/s/articleView?id=analytics.bi_help_setup_basic.htm&type=5&language=en_US).
2. Assign admins the Net Zero Analytics Admin permission set to create and manage the app.
3. Assign the Net Zero Analytics User permission set to users who only need read access to dashboards installed by the app.
4. Give the Analytics Cloud Integration User profile access to the Air Travel Energy Use fields that the app uses.

#### See Also

- [Set Field Permissions in Permission Sets and Profiles](https://help.salesforce.com/articleView?id=platform.users_profiles_fls.htm&type=5&language=en_US)