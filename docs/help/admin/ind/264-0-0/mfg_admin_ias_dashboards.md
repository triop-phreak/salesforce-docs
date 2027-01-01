---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2de60ca6a923e23609c5b569394a69089c19594701e470979986e62fb20cd24c
title: Enable the Default Analytics Dashboard for Manufacturing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_admin_ias_dashboards.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_admin_ias_dashboards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc68d4de34675bbaf00140b4fce7a04000c54345a00c77bee2e26b2aadf7563e
description: Key account managers can compare planned and actual revenue values, understand account performance, and track planned revenue from sales agreements with the Default Analytics Dashboard. Enable the dashboard so that key account managers can view it on the Manufacturing home page.
products:
  - Manufacturing
release: "264"
---
# Enable the Default Analytics Dashboard for Manufacturing

Key account managers can compare planned and actual revenue values, understand account performance, and track planned revenue from sales agreements with the Default Analytics Dashboard. Enable the dashboard so that key account managers can view it on the Manufacturing home page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42939e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42939e63 ">To enable Default Analytics Dashboard:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42939e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Assign the Analytics View Only Embedded App permission set to your users.
    1. In Setup, enter Users in the Quick Find box, and then select **Permission Sets**.
    2. Click **Analytics View Only Embedded App**.
    3. Click **Manage Assignments** and then **Add Assignments**. Select the checkboxes next to the names of the users you want assigned to this permission set, and click **Assign**.
2. Enable CRM Analytics.
    1. In Setup, enter Analytics in the Quick Find box, and then select **Getting Started**.
    2. Enable CRM Analytics.
3. Set field-level security for the Analytics Cloud Integration User profile.
    1. In Object Manager, select Account.
    2. In Fields & Relationships, select Account Number, and then click **Set Field-Level Security**.
    3. Provide Visible and Read-Only for the Analytics Cloud Integration User profile.
    4. Repeat these steps for the Ownership and Rating fields.
4. Enable the Default Analytics Dashboard.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)
    
    Note The Manufacturing Default Analytics Dashboard does not work if there are no records in the Sales Agreement, Sales Agreement Product, and Sales Agreement Product Schedule objects. Create a sales agreement, add a product to the sales agreement, and activate it before enabling the dashboard.
    
    1. In Setup, enter Manufacturing in the Quick Find box, and then select **Sales Agreements**.
    2. Enable Default Analytics Dashboards.

#### See Also

- [View Your Business Performance in a Single Dashboard](https://help.salesforce.com/s/articleView?id=ind.mfg_user_ias_dashboards.htm&release=264.0.0&type=5 "Stay on top of your Manufacturing business with an at-a-glance view of your organization’s performance. Use the Business Overview dashboard to compare planned and actual revenue values, understand account performance, and track upcoming renewals from sales agreements.")
- [Field-Level Security](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&type=5&language=en_US)