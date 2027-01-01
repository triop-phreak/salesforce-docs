---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 930e7f7066baef485856f59225565a4b2f1533aeba372f88c61730be6f4b1036
title: Create Sharing Rules for Advanced Account Forecasting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aaf_admin_create_sharing_rules_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aaf_admin_create_sharing_rules_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc4f0f64c7669968699bb59fb1f54255ffd198c1315675d7c79589303418da2c
description: Define sharing rules to give users, such as regional managers and account managers, access to Advanced Account Forecast Set Use and forecast fact records. Sharing rules extend your organization-wide default settings. You can create rules based on the record owner or other criteria.
products:
  - Manufacturing
release: "264"
---
# Create Sharing Rules for Advanced Account Forecasting

Define sharing rules to give users, such as regional managers and account managers, access to Advanced Account Forecast Set Use and forecast fact records. Sharing rules extend your organization-wide default settings. You can create rules based on the record owner or other criteria.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d93255e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93255e72 ">To create sharing rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93255e72 ">Manage Sharing</td>

          </tr>
        </tbody>
      </table>

To create a sharing rule based on record ownership by a public group, first create the group. Likewise, to create a rule based on record ownership by a role, first create the roles and role hierarchy.

You can give your account managers and regional managers different levels of access for forecast measures. For example, provide edit access to regional managers for all the quantity and revenue measures. And restrict access to account managers to view or edit the fields that contain forecast data that the regional manager modified.

1. From Setup, in the Quick Find box, enter Sharing Settings, and then select **Sharing Settings**.
2. In the Advanced Account Forecast Set Use Sharing Rules section, click **New**.
3. Enter a rule name, label, and description.
4. Select a rule type.
5. Specify the users that can access records.
6. Specify the level of access for the users.
7. Similarly, create sharing rules for the forecast fact object.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_example.png)

Example

Sample sharing rule based on record owner and group: To allow all users that belong to the Account Managers public group to view each other’s Advanced Account Forecast Set Use records, specify these values.

- Rule Type: Based on Record Owner
- Advanced Account Forecast Set Use: owned by members of: Public Groups: Account Managers
- Share with: Public Groups: Account Managers
- Access Level: Read Only

Sample sharing rule based on record Owner and role: In this example, this role hierarchy is used.

- VP Sales (Global)
    - VP Sales (APAC)
        - Regional Manager Sales (APAC)
            - Account Manager Sales (APAC)

To allow all users with the Regional Manager Sales (APAC) role to view each other’s Advanced Account Forecast Set Use records, specify these values.

- Rule Type: Based on Record Owner
- Advanced Account Forecast Set Use: owned by members of: Roles: Regional Managers APAC (Sales)
- Share with: Public Groups: Roles: Regional Managers APAC (Sales)
- Access Level: Read Only

In this rule, the roles that are above Regional Manager Sales (APAC) in the hierarchy can also view the records. However, users with the Account Manager Sales (APAC) role can’t view the records that the roles above them own.

#### See Also

- [Sharing Rules](https://help.salesforce.com/s/articleView?id=platform.security_sharing_owd_about.htm&type=5&language=en_US)
- [Organization-Wide Sharing Defaults](https://help.salesforce.com/s/articleView?id=platform.security_about_sharing_rules.htm&type=5&language=en_US)