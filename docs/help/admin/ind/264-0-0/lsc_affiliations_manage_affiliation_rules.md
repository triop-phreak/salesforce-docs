---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8dcd2da6cceb3637749779c9b526d3edee5604772b4d52fd99443084a9c33c8
title: Manage Affiliation Alignment Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_affiliations_manage_affiliation_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_affiliations_manage_affiliation_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5fc41d3d2819b82c07c347e0c7298291d6fd949e5df9172b81e09b85054effe4
description: Define affiliation alignment rules to automatically align affiliated accounts to specific territories. Create rules based on criteria such as account type, affiliation role, and specialty to ensure accounts are assigned correctly.
products:
  - Life Sciences
release: "264"
---
# Manage Affiliation Alignment Rules

Define affiliation alignment rules to automatically align affiliated accounts to specific territories. Create rules based on criteria such as account type, affiliation role, and specialty to ensure accounts are assigned correctly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d169876e65">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d169876e65 ">To define affiliation alignment rule</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d169876e65 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Prerequisites:

- - Add picklist values for the Affiliation Role field on the Territory Provider Affiliation Assignment Rule object. See [Picklist Values Customization for Affiliations](https://help.salesforce.com/s/articleView?id=ind.lsc_affiliations_customize_picklist_values.htm&release=264.0.0&type=5 "To make it easier for your sales rep to select the appropriate options, customize the picklist values for fields in the Provider Affiliation object.").
- [Create Care Specialty Records](https://help.salesforce.com/s/articleView?id=ind.lsc_create_care_specialties.htm&language=en_US).

1. From the App Launcher, find and select **Admin Console**.
2. Select **Territories**, and then select **Affiliation Rules**.
3. Click **New**.
4. Select the required territory and its subordinates from the appropriate level in the territory hierarchy, and click **Next**.
5. To apply the rule to child territories, select **Apply Rule to Child Territories**.
6. Select an account type, and select an affiliation role.
7. Optionally, select **Specialty**, and click **Submit**.
8. Save your changes.
    
    When you delete an affiliation alignment rule for a parent territory that has the Apply Rule to Child Territories option enabled, all the corresponding child affiliation alignment rules are also deleted.
    
    Similarly, if you edit an affiliation alignment rule and deselect Apply Rule to Child Territories, the child affiliation alignment rules are deleted.

After you define the affiliation alignment rules, run the territory management jobs to align affiliated accounts according to those rules. See [Run Territory Management Jobs](https://help.salesforce.com/s/articleView?id=ind.lsc_territory_management_batch_jobs.htm&release=264.0.0&type=5 "Territory Management relies on automated batch jobs to handle large-scale data processing. The batch jobs align accounts to specific territories, either through explicit mappings loaded from external systems, or based on geographical representations such as zip/postal codes or bricks.").