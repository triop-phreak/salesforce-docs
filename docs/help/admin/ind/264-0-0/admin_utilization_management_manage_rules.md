---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1abca47b082f2ddf541333ad74533e7406c7e6158c6c1b84c0050e6ef757ec93
title: Manage Rules for Automating Authorization Request Workflows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_utilization_management_manage_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_utilization_management_manage_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bacbd6f0d0bf27f42581ce29742f16290a2cd2fd24c981ce345e079b0973993f
description: Use Business Rules Engine components and features to speed up and streamline approval processes, simplify complex lookups, and automate business decisions in your authorization request workflows.
products:
  - Health
release: "264"
---
# Manage Rules for Automating Authorization Request Workflows

Use Business Rules Engine components and features to speed up and streamline approval processes, simplify complex lookups, and automate business decisions in your authorization request workflows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
              Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

With the help of Expression Set Templates, Expression Sets, and Decision Matrices, you can define, customize, and activate rules for member eligibility check, document checklists, and auto approval of authorization requests.

- Expression Set Templates - Prebuilt, read-only rules. Templates provide an outline for building your expression set.
- Expression Sets - A series of rules created using expression set elements. Each element in an expression set represents a logical step that's run sequentially. Expression sets evaluate conditions, perform mathematical operations, look up decision matrices, and perform multiple transformations simultaneously.
- Decision Matrices - Lookup tables that match your input values to a row in the matrix. When the matrix finds an exact match, it returns the row's output value.

- **[Automate Workflows with Predefined Rules](https://help.salesforce.com/s/articleView?id=ind.admin_utlization_management_define_rules.htm&release=264.0.0&type=5)**  
    Simplify and expedite reviews of authorization requests by using built-in business rules and logic. Use the predefined expression set templates and define decision matrices to perform automatic validation, reduce administrative errors, and cut down on repetitive tasks.

#### See Also

- [_Salesforce Help_: Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.business_rules_engine.htm&type=5&language=en_US)