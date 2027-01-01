---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6ea71e935c424fbbd29ac269c9630206228bf0cab3fc9c924fcf79e022a105a
title: Sample Contract Queries and Follow-Up Questions for AI Interactions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_sample_contract_queries_and_follow_up_questions_for_ai_interactions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_sample_contract_queries_and_follow_up_questions_for_ai_interactions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ecf2fb726b9db6bd720410cae11769010c8b74657f768e016f037b78d7e5c796
description: Use the following examples to help you write effective natural-language prompts when using Contract Search with AI. These samples include queries that retrieve relevant contracts and follow-up questions you can ask to explore contract details. The AI maintains context across interactions, so you can continue asking questions without repeating information.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Sample Contract Queries and Follow-Up Questions for AI Interactions

Use the following examples to help you write effective natural-language prompts when using Contract Search with AI. These samples include queries that retrieve relevant contracts and follow-up questions you can ask to explore contract details. The AI maintains context across interactions, so you can continue asking questions without repeating information.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d60029e36">Problem Statement</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d60029e39">Search Query</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d60029e42">What It Returns</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d60029e45">Follow-Up Questions</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Problem Statement" class="slds-cell-wrap" style="vertical-align:top;" headers="d60029e36 ">I want to find contracts with Cloud Kicks that have short payment terms and delivery
            failure protection.</td>

          <td data-label="Search Query" class="slds-cell-wrap" style="vertical-align:top;" headers="d60029e39 ">Show me all contracts with Cloud Kicks where the payment term is less than 30 days and
            there is protection against failure of delivery.</td>

          <td data-label="What It Returns" class="slds-cell-wrap" style="vertical-align:top;" headers="d60029e42 ">Contracts with short payment terms and delivery protection clauses.</td>

          <td data-label="Follow-Up Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d60029e45 ">
            <ul>
              <li>What is the exact payment term?</li>

              <li>What qualifies as delivery failure?</li>

              <li>What happens if delivery fails?</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Problem Statement" class="slds-cell-wrap" style="vertical-align:top;" headers="d60029e36 ">I’m looking for contracts that include protection for unforeseen circumstances and fast
            delivery schedules.</td>

          <td data-label="Search Query" class="slds-cell-wrap" style="vertical-align:top;" headers="d60029e39 ">Pull up all agreements where the delivery schedule is under 7 days and there are terms
            that protect against unforeseen circumstances.</td>

          <td data-label="What It Returns" class="slds-cell-wrap" style="vertical-align:top;" headers="d60029e42 ">Contracts with expedited delivery and force majeure language.</td>

          <td data-label="Follow-Up Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d60029e45 ">
            <ul>
              <li>Are natural disasters included?</li>

              <li>Is advance notice required?</li>

              <li>Who pays in case of delay?</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Problem Statement" class="slds-cell-wrap" style="vertical-align:top;" headers="d60029e36 ">I need to identify contracts where damages can be waived off.</td>

          <td data-label="Search Query" class="slds-cell-wrap" style="vertical-align:top;" headers="d60029e39 ">Provide me the list of agreements where there are no additional damages to be paid in
            lieu of any untoward incident.</td>

          <td data-label="What It Returns" class="slds-cell-wrap" style="vertical-align:top;" headers="d60029e42 ">Contracts that limit liability or waive damages.</td>

          <td data-label="Follow-Up Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d60029e45 ">
            <ul>
              <li>What incidents are covered?</li>

              <li>Is this waiver mutual?</li>

              <li>Are any damages explicitly excluded?</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Problem Statement" class="slds-cell-wrap" style="vertical-align:top;" headers="d60029e36 ">I want a scenario-specific result for a particular region and event.</td>

          <td data-label="Search Query" class="slds-cell-wrap" style="vertical-align:top;" headers="d60029e39 ">Show me all contracts with Cloud Kicks where the payment term is less than 30 days and
            there is protection against failure of delivery due to an upcoming storm in the state of
            California.</td>

          <td data-label="What It Returns" class="slds-cell-wrap" style="vertical-align:top;" headers="d60029e42 ">Contracts that combine delivery clauses with location- and scenario-specific
            language.</td>

          <td data-label="Follow-Up Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d60029e45 ">
            <ul>
              <li>Is the storm clause explicit?</li>

              <li>What is the response timeline?</li>

              <li>Who bears the risk?</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Problem Statement" class="slds-cell-wrap" style="vertical-align:top;" headers="d60029e36 ">I want to review the terms related to deliverables and obligations in an
            agreement.</td>

          <td data-label="Search Query" class="slds-cell-wrap" style="vertical-align:top;" headers="d60029e39 ">Find the agreement with Cloud Kicks that outlines delivery of software updates.</td>

          <td data-label="What It Returns" class="slds-cell-wrap" style="vertical-align:top;" headers="d60029e42 ">Relevant section(s) of the contract discussing delivery terms and obligations.</td>

          <td data-label="Follow-Up Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d60029e45 ">
            <ul>
              <li>Summarize the obligations.</li>

              <li>What’s the delivery timeline?</li>

              <li>Are there penalties for delays?</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Problem Statement" class="slds-cell-wrap" style="vertical-align:top;" headers="d60029e36 ">I’m looking for financial terms in the agreement with Ursa Major Solar.</td>

          <td data-label="Search Query" class="slds-cell-wrap" style="vertical-align:top;" headers="d60029e39 ">Get the contract with Ursa Major Solar for cloud service billing.</td>

          <td data-label="What It Returns" class="slds-cell-wrap" style="vertical-align:top;" headers="d60029e42 ">Contract(s) that contain financial terms like fees, billing schedules, or
            penalties.</td>

          <td data-label="Follow-Up Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d60029e45 ">
            <ul>
              <li>Summarize the financial terms.</li>

              <li>Is there an advance payment?</li>

              <li>Are refunds or interest clauses included?</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>