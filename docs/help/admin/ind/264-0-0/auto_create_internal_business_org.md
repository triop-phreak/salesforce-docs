---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ccd39141211c845159e6b9277f290a776a5995297ee56f85a309b9f5d8879d05
title: Create Internal Organizational Units in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_create_internal_business_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_create_internal_business_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b661828ce44e8e7c8cb4a1fe3274ebe26b7132999d71a50c1753bc086beedc50
description: In Automotive Cloud, stakeholder groups are modeled as accounts. To simplify reporting and target-setting, create internal organizational units that identify your departments or account structures. For example, you can create an internal organizational unit for all sales dealer accounts, and each dealership account can be related to the unit.
products:
  - Automotive
release: "264"
---
# Create Internal Organizational Units in Automotive Cloud

In Automotive Cloud, stakeholder groups are modeled as accounts. To simplify reporting and target-setting, create internal organizational units that identify your departments or account structures. For example, you can create an internal organizational unit for all sales dealer accounts, and each dealership account can be related to the unit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d87819e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d87819e63 ">To create internal organization units:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d87819e63 ">Automotive Foundation User permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Internal Organization Units**.
2. Click **New**.
3. Search for and select an account.
4. Enter a name for the unit.
5. Enter an organization code.
6. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_example.png)

Example

Neo Cars USA is a parent account and there are multiple child accounts linked to this parent account. For example, Neo Seattle, Neo San Francisco, Neo Miami, and Neo Dallas are dealerships in different geographical locations but they all roll up to the Neo Cars USA account.

To organize accounts by geography, you can create the following records.

- Record 1
    - Organization Code: 0001
    - Organization Name: Neo West USA Account Group
    - Account: Neo Seattle
- Record 2
    - Organization Code: 0001
    - Organization Name: Neo West USA Account Group
    - Account: Neo San Francisco
- Record 3
    - Organization Code: 0001
    - Organization Name: Neo South USA Account Group
    - Account: Neo Miami
- Record 4
    - Organization Code: 0001
    - Organization Name: Neo South USA Account Group
    - Account: Neo Dallas

![An internal organization unit record.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_stakeholder_internal_organization_unit.png)