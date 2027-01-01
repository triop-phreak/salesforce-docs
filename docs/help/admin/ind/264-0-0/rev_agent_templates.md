---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f65d83d99d3ce4636268f5d308010505709a7d01df7accb5936dc8eb99248dc
title: Agent Templates in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_agent_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_agent_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 71fe5c11471da44c4145d9e0fbbfc57bc63664a7349967e1e141df28fee274fe
description: Quickly deploy AI-powered agents for your product-to-cash operations using Revenue Management agent templates. All Agentforce templates and topics within Revenue Cloud are Agentforce Employee Agent (AEA) templates. You must have access to the Revenue solutions to use them.
products:
  - Revenue Cloud
release: "264"
---
# Agent Templates in Revenue Cloud

Quickly deploy AI-powered agents for your product-to-cash operations using Revenue Management agent templates. All Agentforce templates and topics within Revenue Cloud are Agentforce Employee Agent (AEA) templates. You must have access to the Revenue solutions to use them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a> with the Agentforce Employee Agent add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d41710e79">Agent Templates</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d41710e82">SUBAGENT</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d41710e85">Additional Permission Sets</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Agent Templates" class="slds-cell-wrap" rowspan="3" style="text-align:left;vertical-align:top;" headers="d41710e79 ">Revenue Quote Management</td>

          <td data-label="SUBAGENT" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d41710e82 "><a href="https://help.salesforce.com/s/articleView?id=ind.rev_agent_pcm_topic_product_selection.htm&amp;language=en_US&amp;type=5" target="_blank">Product Selection</a></td>

          <td data-label="Additional Permission Sets" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d41710e85 ">Product Catalog Management Designer</td>

        </tr>
        <tr class="">
          <td data-label="SUBAGENT" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d41710e82 "><a href="https://help.salesforce.com/s/articleView?id=ind.rev_agent_qocal_topic_quote_management.htm&amp;type=5&amp;language=en_US" target="_blank">Quote Management</a></td>

          <td data-label="Additional Permission Sets" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d41710e85 ">
            <ul>
              <li>CalculatePrices API</li>

              <li>CalculateTaxes API</li>

              <li>InitiateAmendment API</li>

              <li>InitiateCancellation API</li>

              <li>InitiateRenewal API</li>

              <li>Price and Tax Calculation for Quoting (Not for Experience Cloud users)</li>

              <li>ProductAndPriceConfiguration API</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="SUBAGENT" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d41710e82 "><a href="https://help.salesforce.com/s/articleView?id=ind.rev_agent_usage_topic_consumption_management.htm&amp;language=en_US" target="_blank">Consumption Management</a></td>

          <td data-label="Additional Permission Sets" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d41710e85 ">
            <ul>
              <li>Usage Management Design</li>

              <li>Usage Management Runtime</li>

              <li>Usage: Design User</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Agent Templates" class="slds-cell-wrap" rowspan="3" style="text-align:left;vertical-align:top;" headers="d41710e79 ">Billing Employee Assistance</td>

          <td data-label="SUBAGENT" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d41710e82 "><a href="https://help.salesforce.com/s/articleView?id=ind.rev_agent_billing_topic_invoice_line_explanation.htm&amp;type=5&amp;language=en_US" target="_blank">Invoice Line Breakdown</a></td>

          <td data-label="Additional Permission Sets" class="slds-cell-wrap" rowspan="3" style="text-align:left;vertical-align:top;" headers="d41710e85 ">
            <ul>
              <li>Billing Admin</li>

            </ul>
            <p>OR</p>
            <ul>
              <li>Billing Operations User</li>

            </ul>
            <p>AND</p>
            <ul>
              <li>Prompt Template User</li>

            </ul>
            <p> AND</p>
            <p>A permission set with these App Permissions:</p>
            <ul>
              <li>Manage Flows</li>

              <li>Run Flows</li>

              <li>View Flows</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="SUBAGENT" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d41710e82 "><a href="https://help.salesforce.com/s/articleView?id=ind.rev_agent_topic_billing_collections_management.htm&amp;type=5&amp;language=en_US" target="_blank">Billing Collections Management</a></td>

        </tr>
        <tr class="">
          <td data-label="SUBAGENT" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d41710e82 "><a href="https://help.salesforce.com/s/articleView?id=ind.rev_agent_topic_billing_inquiries.htm&amp;type=5&amp;language=en_US" target="_blank">Billing Inquiries</a></td>

        </tr>
        <tr class="">
          <td data-label="Agent Templates" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d41710e79 ">Self-Service Quoting Community</td>

          <td data-label="SUBAGENT" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d41710e82 "><a href="https://help.salesforce.com/s/articleView?id=ind.rev_agent_topic_self_service_ordering.htm&amp;type=5&amp;language=en_US" target="_blank">Self-Service Ordering</a></td>

          <td data-label="Additional Permission Sets" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d41710e85 ">
            <ul>
              <li>Agentforce Service Agent Configuration</li>

              <li>Agentforce Service Agent Object Access</li>

              <li>Agentforce Service Agent User</li>

              <li>Revenue Cloud Self-Service Agent Access</li>

              <li>Agentforce Default Admin</li>

              <li>Create Orders from Quote for Customer Community Plus User</li>

              <li>Price and Tax Calculations for Customer Community Plus User</li>

              <li>Product Catalog Management Viewer</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Agent Templates" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d41710e79 ">Partner Quoting</td>

          <td data-label="SUBAGENT" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d41710e82 "><a href="https://help.salesforce.com/s/articleView?id=ind.rev_agent_topic_partner_quoting.htm&amp;type=5&amp;language=en_US" target="_blank">Partner Quoting</a></td>

          <td data-label="Additional Permission Sets" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d41710e85 ">
            <ul>
              <li>Agentforce Service Agent Configuration</li>

              <li>Agentforce Service Agent Object Access</li>

              <li>Agentforce Service Agent User</li>

              <li>Agentforce Default Admin</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Agent Templates" class="slds-cell-wrap" rowspan="5" style="text-align:left;vertical-align:top;" headers="d41710e79 ">Revenue Insight</td>

          <td data-label="SUBAGENT" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d41710e82 "><a href="https://help.salesforce.com/s/articleView?id=ind.rev_agent_topic_quote_summary_recommendations.htm&amp;type=5&amp;language=en_US" target="_blank">Quote Summary Recommendations</a></td>

          <td data-label="Additional Permission Sets" class="slds-cell-wrap" rowspan="5" style="text-align:left;vertical-align:top;" headers="d41710e85 ">
            <ul>
              <li>Agent Access</li>

              <li>Agentforce Default Admin</li>

              <li>Apply Promotions on Sales Transactions</li>

              <li>Promotion Viewer</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="SUBAGENT" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d41710e82 "><a href="https://help.salesforce.com/s/articleView?id=ind.rev_agent_topic_quote_product_list.htm&amp;type=5&amp;language=en_US" target="_blank">Quote Product List</a></td>

        </tr>
        <tr class="">
          <td data-label="SUBAGENT" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d41710e82 "><a href="https://help.salesforce.com/s/articleView?id=ind.rev_agent_topic_qli_insight.htm&amp;type=5&amp;language=en_US" target="_blank">Quote Line Item Insight</a></td>

        </tr>
        <tr class="">
          <td data-label="SUBAGENT" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d41710e82 "><a href="https://help.salesforce.com/s/articleView?id=ind.rev_agent_topic_expiring_assets_renewal.htm&amp;type=5&amp;language=en_US" target="_blank">Expiring Assets and Renewal</a></td>

        </tr>
        <tr class="">
          <td data-label="SUBAGENT" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d41710e82 "><a href="https://help.salesforce.com/s/articleView?id=ind.rev_agent_topic_refresh_quote_recommendation.htm&amp;type=5&amp;language=en_US" target="_blank">Refresh Quote Recommendation</a></td>

        </tr>
        <tr class="">
          <td data-label="Agent Templates" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d41710e79 ">Any AEA Template</td>

          <td data-label="SUBAGENT" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d41710e82 "><a href="https://help.salesforce.com/s/articleView?id=ind.rev_agent_pcm_topic_product_description_generation.htm&amp;type=5&amp;language=en_US" target="_blank">Product Description Generation</a></td>

          <td data-label="Additional Permission Sets" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d41710e85 ">Product Catalog Management Designer</td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Set Up Agentforce for Revenue](https://help.salesforce.com/s/articleView?id=ind.rev_agent_setup.htm&language=en_US)
- [Agent Types and Considerations](https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&language=en_US)