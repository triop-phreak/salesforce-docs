---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b29fe7bde5e4357a098e2a54087b897cc992807530e6859b199f47b393b7eec
title: Control Access by Using Eligibility Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/uc_control_access_using_eligibility_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.uc_control_access_using_eligibility_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c3e30336130e1673ed07e9189502b966909880c3ecc72b0ba672df2efa9af3d
description: Use eligibility rules to determine which requestors can view and submit a service process in Unified Catalog.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Control Access by Using Eligibility Rules

Use eligibility rules to determine which requestors can view and submit a service process in Unified Catalog.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.uc_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the required permissions for Unified Catalog and learn how to assign them based on user roles.">Unified Catalog Editions and Permissions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2052e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2052e58 ">To configure eligibility rules for a service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2052e58 ">
              <p>Unified Catalog Admin </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Required Business Rules Engine permission</p>
            </td>

          </tr>
        </tbody>
      </table>

Before configuring eligibility rules, [create a decision table](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_dt_for_product.htm&type=5&language=en_US), [configure product discovery settings](https://help.salesforce.com/s/articleView?id=ind.qocal_set_up_product_discovery.htm&type=5&language=en_US), select a qualification procedure from the Select Qualification Procedure list on the Product Discovery Settings page, and verify that the procedure uses the context definition configured for orchestration.

Eligibility rules use decision tables and requestor attributes to determine whether a service process is visible and available to a requestor. A rule can qualify or disqualify a requestor based on conditions that use logical operators such as `AND` and `OR`. For example, a rule can evaluate custom attributes such as employee tenure, department, and location.

1. From the Service Processes tab, open the service process for which you want to configure eligibility rules.
2. Select the Eligibility Rules tab.
    
    The page shows the default decision table and its associated rules.
3. If no rules are defined, click **Create Eligibility Rule**.
    
    The Define Qualification Rules page opens.
4. Review the decision table associated with the service process.
    
    To use a different decision table, select one from the list.
5. Review the conditions for the decision table.
    
    To define an eligibility rule, click **Create Eligibility Rule**, and then add the condition criteria. Depending on the admin settings, you can edit the condition type and operators for optional fields.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-unified_catalog-264-0-0-production-enus/97738293-4cdf-4a91-bbf7-2f78a7a4b015/images/icon_note.png)
    
    Note An admin can configure the available condition types, such as all, any, or custom condition, and the logical operators for decision table conditions. An admin can also allow designers to define condition logic or change condition types and operators. To allow row-level operators to override column-level operators, turn on **Allow the row level operators to override column level operators** in the Conditions section of the Behaviours page for the decision table definition. See [Decision Tables for Qualification Rules](https://help.salesforce.com/s/articleView?id=ind.product_catalog_decision_tables_for_product_catalog_management.htm&type=5&language=en_US).
6. Save the eligibility rule.
7. To modify an eligibility rule, click **Edit**.
    
    You can edit values only for fields that an admin configured as optional.
8. To remove an eligibility rule, click **Delete**.

The saved eligibility rules determine whether requestors can view and submit the service process.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-unified_catalog-264-0-0-production-enus/97738293-4cdf-4a91-bbf7-2f78a7a4b015/images/icon_example.png)

Example

**New Employee Onboarding Kit example**

This example defines eligibility rules for the New Employee Onboarding Kit service process. The service process is available only to new, full-time employees in New York or London.

- **Service process:** New Employee Onboarding Kit
- **Goal:** Make the kit available only to new, full-time employees in New York or London.
- **Logic:** `[Rule 1: New York Staff] OR [Rule 2: London Staff]`

**Eligibility Rule Logic in Unified Catalog**

![Eligibility Rules page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-unified_catalog-264-0-0-production-enus/97738293-4cdf-4a91-bbf7-2f78a7a4b015/unified_catalog/images/260_uc_EligibilityRules.png)

**Logic structure**

`[Rule 1 Conditions] OR [Rule 2 Conditions]`

**How the rule runs**

The service process is available when a requestor satisfies all conditions in Rule 1 or all conditions in Rule 2.

      
| User Profile | Location | Status | Type | Satisfies Rule 1? | Satisfies Rule 2? | Result (Service Availability) |
| --- | --- | --- | --- | --- | --- | --- |
| Sarah | New York | New Hire | Full-Time | Yes | No | Eligible |
| Mark | Austin | New Hire | Full-Time | No | No | Ineligible |
| Lisa | New York | Existing | Full-Time | No | No | Ineligible |
| David | London | New Hire | Full-Time | No | Yes | Eligible |