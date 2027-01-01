---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79c87cd958f95dd60fb8d4b9d57b61f702c8f5cf12aabbf2e82dbc861bf05833
title: Create an Auto-Launched Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_set_up_bulk_renewal_auto_launched_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_bulk_renewal_auto_launched_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 476a7b5cae23c4b67a172845be22862a50421d84f9d9b1e9047c9ac868851695
description: Build a flow that receives input from the batch job and calls the renewInsurancePolicies invocation action for each policy record.
products:
  - Insurance
release: "264"
---
# Create an Auto-Launched Flow

Build a flow that receives input from the batch job and calls the renewInsurancePolicies invocation action for each policy record.

1. In Setup, find and select **Flows**.
2. Click **New Flow**.
3. Select **Auto-Launched Flow (No Trigger)**.
4. Add a text variable to pass the policy ID into the flow.
    1. Add a new resource of type Variable.
    2. Enter policyId as the API name.
    3. Select **Text** as the data type.
    4. Select **Available for input**.
        
        Any variable marked as Available for input must be passed a value from the batch job. If not, the flow throws an error.
5. Create an Apex-defined variable of type renewInsurancePoliciesIAInputRep.
    1. Add a resource of type Variable.
    2. Specify an API name.
    3. Select **Apex-Defined** as the data type.
    4. Select **ConnectApi\_\_RenewInsurancePoliciesIAInputRep** as the Apex class.
    5. Select **Available for input**.
6. Add these variables to the flow.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <thead class="slds-text-title_caps ">
                <tr><th class="slds-cell-wrap" scope="col" id="d312430e162">Variable</th>
                <th class="slds-cell-wrap" scope="col" id="d312430e165">description</th>
              </tr></thead>
              <tbody><tr class="">
                <td class="slds-cell-wrap" data-label="Variable" headers="d312430e162">policyId</td>
                <td class="slds-cell-wrap" data-label="description" headers="d312430e165">Required</td>
              </tr>
              <tr class="">
                <td class="slds-cell-wrap" data-label="Variable" headers="d312430e162">jobIdentifier</td>
                <td class="slds-cell-wrap" data-label="description" headers="d312430e165">Unique identifier for tracking and reporting</td>
              </tr>
              <tr class="">
                <td class="slds-cell-wrap" data-label="Variable" headers="d312430e162">priceBookId</td>
                <td class="slds-cell-wrap" data-label="description" headers="d312430e165">Required for renewal quotes. If not provided, the Standard Pricebook recordId is
                  used by default</td>
              </tr>
              <tr class="">
                <td class="slds-cell-wrap" data-label="Variable" headers="d312430e162">productSellingModel</td>
                <td class="slds-cell-wrap" data-label="description" headers="d312430e165">Required for renewal quotes. The default is One Time</td>
              </tr>
              <tr class="">
                <td class="slds-cell-wrap" data-label="Variable" headers="d312430e162">sameTenure</td>
                <td class="slds-cell-wrap" data-label="description" headers="d312430e165">By default, renewal policies and quotes are created with annual as the tenure. To
                  retain the original tenure, set sameTenure=true</td>
              </tr>
              <tr class="">
                <td class="slds-cell-wrap" data-label="Variable" headers="d312430e162">issueQuote</td>
                <td class="slds-cell-wrap" data-label="description" headers="d312430e165">Set to true to generate renewal quotes</td>
              </tr>
              <tr class="">
                <td class="slds-cell-wrap" data-label="Variable" headers="d312430e162">executeConfigurationRules</td>
                <td class="slds-cell-wrap" data-label="description" headers="d312430e165">Run configuration rules if true</td>
              </tr>
              <tr class="">
                <td class="slds-cell-wrap" data-label="Variable" headers="d312430e162">executeQualificationRules</td>
                <td class="slds-cell-wrap" data-label="description" headers="d312430e165">Run qualification rules if true (only for renewal quotes)</td>
              </tr>
              <tr class="">
                <td class="slds-cell-wrap" data-label="Variable" headers="d312430e162">executePricing</td>
                <td class="slds-cell-wrap" data-label="description" headers="d312430e165">Controls whether pricing is recalculated during renewal.<ul>
                    <li>true (default) — Recalculates pricing for the renewed policy by using current pricing
                      rules and generates new surcharge values.</li>

                    <li>false — Retains pricing and surcharge values from the existing policy.</li>

                  </ul>
                </td>
              </tr>
              <tr class="">
                <td class="slds-cell-wrap" data-label="Variable" headers="d312430e162">generateClauses</td>
                <td class="slds-cell-wrap" data-label="description" headers="d312430e165">Controls whether clauses are regenerated during renewal.<ul>
                    <li>true — Generates clauses for the renewed policy by using current clause rules and
                      templates.</li>

                    <li>false or not provided — Retains clauses from the existing policy.</li>

                  </ul>
                </td>
              </tr>
              <tr class="">
                <td class="slds-cell-wrap" data-label="Variable" headers="d312430e162">flowAPINameWithNamespace</td>
                <td class="slds-cell-wrap" data-label="description" headers="d312430e165">For changes during renewal, pass the pre-step flow name and namespace in the
                  format, &lt;namespace&gt;__&lt;flowName&gt; in the flowAPINameWithNamespace field.</td>
              </tr>
              <tr class="">
                <td class="slds-cell-wrap" data-label="Variable" headers="d312430e162">fieldSetIds</td>
                <td class="slds-cell-wrap" data-label="description" headers="d312430e165">Copies additional fields from the original policy to the renewed policy. This
                  applies only to policy renewals, not renewal quotes. The same set of fields and values is
                  applied to all renewed policies. To set different values for specific policies, use a
                  post-processing flow triggered by the InsPolicyRnwlStatusEvent after renewal. For renewal
                  quotes, this field is ignored. If mandatory custom fields are required for quote creation,
                  populate them in the pre-step flow by using context variables that are mapped in the
                  context definition. The pre-step flow doesn't allow modifying effective dates.</td>
              </tr>
            </tbody></table>
    
    Keep the number of steps in the flow to a minimum. Because batch jobs run in a single thread, too many steps can slow down the entire bulk renewal process.
7. Save your changes, and activate the flow.

#### See Also

- [Renew Insurance Policies Action](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/actions_obj_renew_insurance_policies.htm)
- [Autolaunched Flow](https://help.salesforce.com/s/articleView?id=service.voice_conversation_intelligence_autolaunched_flow_setup.htm&type=5&language=en_US)