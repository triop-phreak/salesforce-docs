---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54bf30d4116db8346b44bb79d7742fb7b0efbc3654843ce3fac3b6ec370e6a28
title: "Subagent: Product Strategy (Pilot)"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_at_prod_strategy.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_at_prod_strategy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e6b839d1656a5628c1af7cd9e9535f2553ae03db71aa2120b37fe225651cd7fa
description: Implementation experts, solution architects, and developers can use the Product Strategy subagent to design a reusable architecture, a build plan, or a planning guide for various business processes such as vehicle registration, service appointment booking, warranty activation, recall management, work order creation .
products:
  - Omnistudio
release: "264"
---
# Subagent: Product Strategy (Pilot)

Implementation experts, solution architects, and developers can use the Product Strategy subagent to design a reusable architecture, a build plan, or a planning guide for various business processes such as vehicle registration, service appointment booking, warranty activation, recall management, work order creation .

## Subagent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">ProductStrategy</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=ai.setup_agent_action_ref_answer_questions_with_documentation.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Answer Questions with Salesforce
                      Documentation (Beta)</u></a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_omnistudio_product_strategy.htm&amp;language=en_US" target="_blank">Get Org Objects (Pilot)</a></li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Example

An implementation expert in the education industry vertical wants to understand how to structure a website they’re building. They launch Agentforce and enter this utterance: I want to design a form that students can use to submit assignments. How do I use Omnistudio to build this?

The agent asks you to specify an industry vertical. After it receives that information, it generates a complete build plan. You can ask the agent to clarify and change components of the plan that you aren’t happy with.