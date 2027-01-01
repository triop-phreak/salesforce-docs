---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c0afaa1ce83727d5a86dc2c266186c5d377adfd03ecf52a72aad648f48a1d35
title: Set Up Access for Your Suppliers, Partners, and Affiliates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_setup_access_for_your_suppliers_partners_and_affiliates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_setup_access_for_your_suppliers_partners_and_affiliates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 80fe8f480d28ccc13d80cb42e865d75ba4bb46344cadde3be1e7c99f1fa9610b
description: Set up roles and permissions so that your stakeholders—suppliers, partners, and affiliates—can upload their sustainability data directly into Net Zero Cloud by using the Experience Cloud site that you create.
products:
  - Net Zero
release: "264"
---
# Set Up Access for Your Suppliers, Partners, and Affiliates

Set up roles and permissions so that your stakeholders—suppliers, partners, and affiliates—can upload their sustainability data directly into Net Zero Cloud by using the Experience Cloud site that you create.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions&nbsp;with the <span>Net Zero Cloud</span> Growth license and <span>Net Zero Cloud</span> External Engagement Management AddOn license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3664e82">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3664e82 ">To create profiles and permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3664e82 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3664e82 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3664e82 ">Assign Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3664e82 ">To create users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3664e82 ">Manage Internal Users</td>

          </tr>
        </tbody>
      </table>

- Suppliers can enter their emissions data such as sustainability scorecards, helping you increase the accuracy of your scope 3 accounting. Product Emissions Factors, Supplier, Supplier Products, and Sustainability Scorecard are the only objects available to suppliers in Experience Cloud.
- Partner community users such as franchisees or investors can enter their emissions data and do their carbon accounting, which Net Zero Cloud then consolidates in the reporting company’s emissions inventory.
- Affiliate companies can manage their social and governance data, while keeping it separate from the parent company’s social and governance data.

#### See Also

- [Carbon Accounting for Partner Community Users](https://help.salesforce.com/articleView?id=ind.netzero_manager_carbon_accounting_partner_community_users.htm&language=en_US)
- [Engage Suppliers for Emissions Reduction](https://help.salesforce.com/articleView?id=ind.netzero_manager_engage_suppliers_for_emissions_reduction.htm&language=en_US)
- [Social and Governance Data for Affiliates](https://help.salesforce.com/articleView?id=ind.netzero_manager_social_and_governance_reports_for_affiliates.htm&language=en_US)
- [Experience Cloud](https://help.salesforce.com/s/articleView?id=experience.networks_overview.htm&type=5&language=en_US)

## Set Up Salesforce Roles and Profiles

Set up roles and permissions for suppliers, partners, and affiliates to upload their sustainability data directly into Net Zero Cloud.

1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **Settings**.
2. If needed, select **Enable Digital Experiences**, and then save your changes.
3. Refresh the page, select **Allow using standard external profiles for self-registration, user creation, and login**, and then save your changes.
4. Create at least one role in the role hierarchy and assign it to yourself.

## Set Up an Account for the Supplier, Partner, or Affiliate

Set up user accounts for suppliers, partners, and affiliates to upload their sustainability data directly into Net Zero Cloud by using the Experience Cloud site that you create.

1. From the App Launcher, find and select **Accounts**.
2. Click **New**.
3. Enter the account name and other information as needed, and then save your changes.
4. On the new account record, from the actions menu, select **Enable As Partner**.
5. On the Related tab, in the Contacts section, click **New**.
6. Enter the contact name details and other information as needed, and then save your changes.
7. Open the new contact record, and from the actions menu, select **Enable Partner User**.
8. On the Users page, make sure that the user license is Partner Community and that the profile is Partner Community User.
9. Enter other information as needed, and then save your changes.
10. Open the new user record, and assign these permission sets:
    1. For suppliers: External Engagement Supplier User
    2. For partner community users and affiliates: Net Zero Cloud: Carbon Accounting for Partners
11. Save your changes.