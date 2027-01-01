---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47c30e622899c3a1404c3b0ce22d64fbb2627778ca7e9be219bcdb37cd460fd8
title: Create a Customer Service Assistance Agent in Retail Execution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_agentforce_create_agent_prerequisite.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_agentforce_create_agent_prerequisite.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5d58d995dbb300dd27c21462ba66308b39a85a91247620fccc59ae05ce47ef9
description: Use the standard Employee Agent template to create a Customer Service Assistance agent in Retail Execution. After the agent is created, you can create actions and topics to configure it for the needed use case.
products:
  - Consumer Goods
release: "264"
---
# Create a Customer Service Assistance Agent in Retail Execution

Use the standard Employee Agent template to create a Customer Service Assistance agent in Retail Execution. After the agent is created, you can create actions and topics to configure it for the needed use case.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong>, and
                <strong>Unlimited</strong> editions with Consumer Goods
                Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on
                licenses.
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d100823e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100823e69 ">To create an agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100823e69 ">
              <p>Manage AI Agents AND Manage Agentforce Employee Agents </p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;"> Customize
                Application</p>
            </td>

          </tr>
        </tbody>
      </table>

[Create an Agent from an Agentforce Employee Agent Template](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm&type=5&language=en_US) and provide these values:

| Field | Value |
| --- | --- |
| **Name** | Customer Service Assistance |
| **Description** | Get account performance and compliance reviews in Retail Execution. Additionally, analyze product recommendations for top and bottom-performing products and manage visit schedules. |
| **Welcome Message** | Hi, I’m a Customer Service Assistance AI agent. I can help you with performance and compliance reviews, product recommendations, and managing your visit schedules. |

#### See Also

- [Salesforce Help: Considerations for Agentforce Employee Agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_considerations.htm&language=en_US)