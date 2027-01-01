---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd2f8c9a4ecba273eee8f8bcea7b389b27123df7bbea4e4274c4b67e9b466111
title: Underwriting (Workflow) Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_underwritingworkflowrules_607457.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_underwritingworkflowrules_607457.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8609e9cb500a5b9b1f93a9bba0ff69e09c05a6170d4d3a4d3ea13c56db4d5317
description: Underwriting (workflow) rules can help automate your business processes as quotes get issued as policies, when policies become eligible for mid-term adjustments (MTAs), when it's time to renew or cancel a policy, and for claims processing.
products:
  - Insurance
release: "264"
---
# Underwriting (Workflow) Rules

Underwriting (workflow) rules can help automate your business processes as quotes get issued as policies, when policies become eligible for mid-term adjustments (MTAs), when it's time to renew or cancel a policy, and for claims processing.

Although the UI calls them **Underwriting Rules**, in fact, this type of rule can be used in any scenario when a record advances from one state to another, such as from Draft to Underwriting Review, or from Draft to Adjuster Review, or from Review to Issued.

For example, you can create an underwriting rule that automatically declines quotes that meet specified criteria. If any rule evaluates to true, the record's state transitions to declined and the specified action runs.

Here are some examples of underwriting rules:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87662e59">
              <p style="margin-bottom:0;">Scenario</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87662e65">
              <p style="margin-bottom:0;">Applicable Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87662e71">
              <p style="margin-bottom:0;">Transition Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87662e77">
              <p style="margin-bottom:0;">True Action</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87662e83">
              <p style="margin-bottom:0;">Rule Scope</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87662e90">
              <p style="margin-bottom:0;">Expression</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d87662e59 ">
              <p style="margin-bottom:0;">Automatically decline a quote if the vessel is over 25 years old.</p>
            </td>

            <td data-label="Applicable Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d87662e65 ">
              <p style="margin-bottom:0;">Quote</p>
            </td>

            <td data-label="Transition Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d87662e71 ">
              <p style="margin-bottom:0;">Submit &gt; Decline</p>
            </td>

            <td data-label="True Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d87662e77 ">
              <p style="margin-bottom:0;">Decline Quote</p>
            </td>

            <td data-label="Rule Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d87662e83 ">
              <p style="margin-bottom:0;">Watercraft</p>
            </td>

            <td data-label="Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d87662e90 ">
              <p style="margin-bottom:0;">WC.wcAge &gt; 25</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d87662e59 ">
              <p style="margin-bottom:0;">Automatically decline a quote if the vessel is taken more than 100 miles off shore.</p>
            </td>

            <td data-label="Applicable Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d87662e65 ">
              <p style="margin-bottom:0;">Quote</p>
            </td>

            <td data-label="Transition Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d87662e71 ">
              <p style="margin-bottom:0;">Submit &gt; Decline</p>
            </td>

            <td data-label="True Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d87662e77 ">
              <p style="margin-bottom:0;">Decline Quote</p>
            </td>

            <td data-label="Rule Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d87662e83 ">
              <p style="margin-bottom:0;">Watercraft</p>
            </td>

            <td data-label="Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d87662e90 ">
              <p style="margin-bottom:0;">WC.wcDistance &gt; 100</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d87662e59 ">
              <p style="margin-bottom:0;">Refer to underwriting if an operator's licensing points is greater than or equal to five.</p>
            </td>

            <td data-label="Applicable Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d87662e65 ">
              <p style="margin-bottom:0;">Quote</p>
            </td>

            <td data-label="Transition Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d87662e71 ">
              <p style="margin-bottom:0;">Submit &gt; Underwriting</p>
            </td>

            <td data-label="True Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d87662e77 ">
              <p style="margin-bottom:0;">Refer to Underwriting.</p>
            </td>

            <td data-label="Rule Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d87662e83 ">
              <p style="margin-bottom:0;">Pilot</p>
            </td>

            <td data-label="Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d87662e90 ">
              <p style="margin-bottom:0;">wcOperator.opPoints &gt;= 5</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d87662e59 ">
              <p style="margin-bottom:0;">Refer to underwriting if the vessel is taken 50 or more miles off shore.</p>
            </td>

            <td data-label="Applicable Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d87662e65 ">
              <p style="margin-bottom:0;">Quote</p>
            </td>

            <td data-label="Transition Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d87662e71 ">
              <p style="margin-bottom:0;">Submit &gt; Underwriting</p>
            </td>

            <td data-label="True Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d87662e77 ">
              <p style="margin-bottom:0;">Refer to Underwriting</p>
            </td>

            <td data-label="Rule Scope" class="slds-cell-wrap" style="vertical-align:top;" headers="d87662e83 ">
              <p style="margin-bottom:0;">Watercraft</p>
            </td>

            <td data-label="Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d87662e90 ">
              <p style="margin-bottom:0;">WC.wcDistance &gt;= 50</p>
            </td>

          </tr>
        </tbody>
      </table>

The system logs underwriting (workflow) rules after they're run, and displays them in the Rules Log.

## Services and UIs that Run Underwriting Rules

Many Insurance and Vlocity Health services run underwriting rules. You can add these services to OmniScripts and Integration Procedures when you want the rules to run.

These are the invoke rules services:

- [InsClaimService:invokeProductRules](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimservice__invokeproductrules.htm&release=264.0.0&type=5 "Use this service in claim flows to invoke underwriting rules you've added to a product.")
- [InsContractService:invokeProductRules](https://help.salesforce.com/s/articleView?id=ind.insurance_inscontractservice__invokeproductrules.htm&release=264.0.0&type=5 "Use this service in contract flows to invoke underwriting rules you've added to a product.")
- [InsPolicyService:invokeProductRules](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__invokeproductrules.htm&release=264.0.0&type=5 "Use this service with a policy to invoke underwriting rules you've added to a product.")
- [InsQuoteService:invokeProductRules](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__invokeproductrules.htm&release=264.0.0&type=5 "Use this service in quote flows to invoke underwriting rules you've added to a product.")

These LWC-based UIs also call services that run underwriting (workflow) rules:

- Quote
- Claim

## Limiting the Scope of Rules for Quotes and Insurance Policies

For quotes and insurance policies, use Rule Scope to apply an underwriting rule to a particular type of insured item or insured party. Your processes run more efficiently and accurately because each rule runs for exactly the right line items in a quote or insurance policy.

For example, if a root product includes Auto (1) and Driver (2) as insured items, underwriting rules for that product can have a rule scope of either Auto or Driver (3). If you add a rule that evaluates the monetary value of an automobile, define its Rule Scope as Auto so that it runs just for automobiles, not for drivers.

![Insured Items list and related rule with Rule Scope highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/policy_ruleslog_comm_multilevel.png)

If Rule Scope is None, the default rule scope is the root product, and the rule behaves the same way as it did in Summer ‘22 and earlier.

If a quote or insurance policy includes multiple root products, rules defined for each root product run separately.

## Underwriting Rules by Instance

For quotes and insurance policies, set up underwriting rules at the root product level. Specify Rule Scope to apply the rules to particular types of insured items or insured parties. By limiting the scope of the rule, you limit the number of times the rule runs, which improves performance.

For example, an auto insurance policy has two cars, a Toyota and a Honda. Kelly drives one of the cars, and the other car is kept in an insured garage.

![Diagram of product structure](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/d/diagram_root_2auto_1driver1garage.png)

With Rule Scope defined as:

- Driver, the rule runs for Kelly.
- Car, the rule runs for the Toyota and the Honda.
- None, the rule runs for Kelly and the Garage, taking into account additional attribute data from their parent instances.

For assets, contracts, insurance claims, and claim coverages, underwriting rules are invoked on a per-instance basis. You still set up underwriting rules at the root product level. For multi-instance scenarios, make sure the instance key is populated on the insured item or insured party.

- **[Create an Underwriting Rule](https://help.salesforce.com/s/articleView?id=ind.insurance_create_an_underwriting_rule_607603.htm&release=264.0.0&type=5)**  
    Use underwriting rules to automate quoting, policy, and claims management business processes.For quotes and policies, apply underwriting rules to specific types of insured items or parties, and trigger unique messaging and actions based on whether each rule passes or fails.