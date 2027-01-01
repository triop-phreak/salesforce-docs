---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c905c03feabb56a763920f12d4e47b92ec21ca53f0c15c5868da56158586c817
title: State Transition Rule Examples
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_state_transition_rule_examples_182085.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_state_transition_rule_examples_182085.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 37130d947958c014e9a08ff6749bceb6f062e84b86aac8c58575823145f59979
description: There are many ways to use expressions to reference base object and linked object fields in State Transition Rules.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# State Transition Rule Examples

There are many ways to use expressions to reference base object and linked object fields in State Transition Rules.

An expression in a State Transition Rule:

- Can include any operators and functions in the Function Reference.
- Must evaluate to true or false
- Is usually based on field values in the base object and/or linked objects

A base object and a linked object can be related in two ways:

- The base object has a lookup field that references the linked object directly, such as ContactId.
- One or more base object field values match one or more linked object field values. For example, an Application\_\_c object and a ProviderContactLicense\_\_c object both have fields that reference a Contact Id.

In either case, the linked object must be configured for use in the rules. For details, see [Workflow for Creating State Transition Rules](https://help.salesforce.com/s/articleView?id=ind.os_workflow_for_creating_state_transition_rules_181039.htm&release=264.0.0&type=5 "In Spring '20 and later releases, State Transition Rules (also called State Rules) determine whether transitions between states in a State Model can occur. A non-alternate State Transition can be subject to no rules, one rule, or multiple rules.").

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_important.png)

Important

The rule expressions in this topic use the namespace `vlocity_ins` for custom objects and fields. If your org has a different namespace, `vlocity_cmt` or `vlocity_ps`, use that instead.

The following table lists examples of ways to reference base object and linked object fields in State Transition Rules.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d133493e82">
            <p style="margin-bottom:0;">Referenced Fields</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d133493e87">
            <p style="margin-bottom:0;">Example</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Referenced Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d133493e82 ">
            <p style="margin-bottom:0;">Base object field</p>
          </td>
          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d133493e87 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">vlocity_ins__Application__c.vlocity_ins__Status__c == 'New'
</code></pre>
          </td>
        </tr>
        <tr class="">
          <td data-label="Referenced Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d133493e82 ">
            <p style="margin-bottom:0;">Base object direct lookup of linked object field</p>
          </td>
          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d133493e87 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">vlocity_ins__Application__c.vlocity_ins__PrimaryContactId__r.Name == 'Jane'
</code></pre>
          </td>
        </tr>
        <tr class="">
          <td data-label="Referenced Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d133493e82 ">
            <p style="margin-bottom:0;">Linked object field with no base object lookup</p>
          </td>
          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d133493e87 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">ISNOTBLANK(FILTER(LIST(vlocity_ins__ProviderEducation__c), 'Name = "High School"'))
</code></pre>
          </td>
        </tr>
        <tr class="">
          <td data-label="Referenced Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d133493e82 ">
            <p style="margin-bottom:0;">Linked object field with no base object lookup, but linked object lookup</p>
          </td>
          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d133493e87 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">ISNOTBLANK(FILTER(LIST(vlocity_ins__ProviderEducation__c), 'vlocity_ins__ContactId__r.Name = "Jane"'))
</code></pre>
          </td>
        </tr>
        <tr class="">
          <td data-label="Referenced Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d133493e82 ">
            <p style="margin-bottom:0;">Combination of base object field and linked object field with no base object lookup</p>
          </td>
          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d133493e87 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">vlocity_ins__Application__c.vlocity_ins__Status__c == 'New' AND ISNOTBLANK(vlocity_ins__ProviderContactLicense__c)
</code></pre>
          </td>
        </tr>
        <tr class="">
          <td data-label="Referenced Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d133493e82 ">
            <p style="margin-bottom:0;">Combination of base object field, direct lookup, linked object field, and linked object lookup</p>
          </td>
          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d133493e87 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">vlocity_ins__Application__c.vlocity_ins__Status__c == 'New' AND vlocity_ins__Application__c.vlocity_ins__PrimaryContactId__r.Name == 'Jane' AND ISNOTBLANK(FILTER(LIST(vlocity_ins__ProviderEducation__c), 'Name = "High School"')) AND ISNOTBLANK(FILTER(LIST(vlocity_ins__ProviderEducation__c), 'vlocity_ins__ContactId__r.Name = "Jane"'))
</code></pre>
          </td>
        </tr>
      </tbody>
    </table>