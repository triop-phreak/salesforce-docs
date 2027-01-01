---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d6aec8a278023a117886f52743df3d59f901066f01b306d138e1a46e3559c8c
title: Guidelines for Writing a Formula
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/guidelines_kpi_definition_formula.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.guidelines_kpi_definition_formula.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0bae34e82df05d3425ebe73f898f50121f918da9230ff1df7f2b7c89e28a286
description: A KPI definition’s formula, which is JavaScript, is validated to prevent the use of code that can impact the security and stability of the system.
products:
  - Consumer Goods
release: "264"
---
# Guidelines for Writing a Formula

A KPI definition’s formula, which is JavaScript, is validated to prevent the use of code that can impact the security and stability of the system.

Here’s an example of a formula.

```
(ProLEGrossRevenue,ProLETotalPromoSpend,ProLENonPromoSpend) => {return ProLEGrossRevenue - ProLETotalPromoSpend - ProLENonPromoSpend;}
```

Follow these rules when you add a KPI definition formula.

## General Rules

Don’t use these terms in a KPI definition formula:

- config
- console
- context
- \_dirname
- exports
- \_filename
- logger
- module
- process
- require
- util

In the KPI definition formula, Math, calcHelper, and CalcErrors act as read-only global variables.

## JavaScript Rules

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100998e99">RuleID</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100998e102">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d100998e99 d100998e102 ">
              <strong>Possible Errors</strong>
            </td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-compare-neg-zero</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">Comparing against negative zero isn’t allowed</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-cond-assign</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">An assignment operator in a conditional expression isn’t allowed</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-console</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">Use of console objects isn’t allowed</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-constant-condition</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">Constant expressions in conditions aren’t allowed</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-control-regex</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">Control characters in regular expressions aren’t allowed</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-debugger</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">Debugger isn’t allowed</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-dupe-args</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">Duplicate arguments in function definitions aren’t allowed</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-dupe-keys</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">Duplicate keys in object literals aren’t allowed</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-duplicate-case</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">Duplicate case labels aren’t allowed</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-empty</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">Empty block statements aren’t allowed</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-empty-character-class</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">Empty character classes in regular expressions aren’t allowed</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-ex-assign</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">Reassigning exceptions in catch clauses isn’t allowed</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-extra-semi</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">Unnecessary semicolons aren’t allowed</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-func-assign</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">Reassigning function declarations isn’t allowed</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-function-to-variable</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">Assigning functions to variables isn’t allowed</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-inner-declarations</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">Variable or function declarations in nested blocks aren’t allowed</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-invalid-regexp</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">Invalid regular expression strings in RegExp constructors aren’t allowed</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-obj-calls</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">Calling global object properties as functions isn’t allowed</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-regex-spaces</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">Multiple spaces in regular expressions aren’t allowed</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-sparse-arrays</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">Sparse arrays aren’t allowed</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-unexpected-multiline</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">Confusing multiple line expressions isn’t allowed</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-unreachable</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">Unreachable code after return, throw, continue, and break statements isn’t
              allowed</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-unsafe-finally</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">Control flow statements in the final blocks aren’t allowed</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-unsafe-negation</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">Negating the left operand of relational operators isn’t allowed</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">use-isnan</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">Require calls to isNaN() when checking for NaN</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">valid-typeof</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">Enforce comparing type of expressions against valid strings</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d100998e99 d100998e102 ">
              <strong>Best Practices</strong>
            </td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-case-declarations</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">Lexical declarations in case clauses aren’t allowed</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-empty-pattern</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">Empty destructuring patterns aren’t allowed</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-fallthrough</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">Fall through of case statements isn’t allowed</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-global-assign</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">Assignments to native objects or read-only global variables aren’t allowed</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-octal</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">Octal literals aren’t allowed</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-redeclare</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">Variable redeclaration isn’t allowed</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-self-assign</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">Assignments where both sides are the same isn’t allowed</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-unused-labels</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">Unused labels aren’t allowed</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-useless-escape</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">Unnecessary escape characters aren’t allowed</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d100998e99 d100998e102 ">
              <strong>Variables</strong>
            </td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-delete-var</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">Deleting variables isn’t allowed</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-undef</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">Use of undeclared variables unless mentioned in global comments isn’t allowed</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-unused-vars</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">Unused variables aren’t allowed</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d100998e99 d100998e102 ">
              <strong>Other</strong>
            </td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">constructor-super</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">Require super calls in constructors</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-class-assign</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">Reassigning class members isn’t allowed</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-const-assign</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">Reassigning <code>const</code> variables isn’t allowed</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-dupe-class-members</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">Duplicate class members aren’t allowed</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-new-symbol</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">New operators with the Symbol object aren’t allowed</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-this-before-super</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 "><code>this</code> before calling super() in constructors isn’t
              allowed</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">require-yield</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">Require generator functions to contain yield</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d100998e99 d100998e102 ">
              <strong>Security</strong>
            </td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-while-loops</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 "><code>while</code> loops aren’t allowed</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-do-while-loops</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 "><code>do...while</code> loops aren’t allowed</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-for-loop</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 "><code>For...in</code> loops aren’t allowed</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-accessing-globals</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">Accessing globals isn’t allowed</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-eval</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">Usage of any statement that is used to define or execute new functions isn’t
              allowed</td>

          </tr>
          <tr class="">
            <td data-label="RuleID" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e99 ">no-extend</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100998e102 ">Extending native JavaScript objects isn’t allowed</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note In JavaScript, we recommend using `for-of` to iterate over arrays and `for-in` to iterate over objects.

- **[Other KPIs References In a Formula](https://help.salesforce.com/s/articleView?id=ind.reference_other_kpis.htm&release=264.0.0&type=5)**  
    Reference other KPIs as input parameters in a formula, including KPIs of a different time granularity or the total value of a KPI.
- **[Calculation Helper Functions In a Formula](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_calculation_tree_helper_functions.htm&release=264.0.0&type=5)**  
    In general, a formula for calculating a KPI can access only the parameters specified in the formula. However, a formula can access a calculation helper without specifying the helper as an input parameter.
- **[Referencing Variables](https://help.salesforce.com/s/articleView?id=ind.concept_referencing_variables.htm&release=264.0.0&type=5)**  
    Depending on the scope of a KPI, you can reference a promotion or a tactic variable in a formula.