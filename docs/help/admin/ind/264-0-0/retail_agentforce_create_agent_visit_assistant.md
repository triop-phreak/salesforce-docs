---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f51ad10037e50d4557e083b09361a6c26e76215c0d15616ac5d73ac1838b268a
title: Create an Agent from Retail Execution Visit Assistant Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_agentforce_create_agent_visit_assistant.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_agentforce_create_agent_visit_assistant.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27212a9fda111a372cc0adf42ff5e0b9502e102b313a626d1e48518b6c03745c
description: Deploy the AI-powered Retail Execution Visit Assistant by using the template in the Consumer Goods Cloud. This agent provides comprehensive account insights, helping you analyze performance, summarize visits, track compliance, and identify upsell opportunities for better decision-making and sales strategies.
products:
  - Consumer Goods
release: "264"
---
# Create an Agent from Retail Execution Visit Assistant Template

Deploy the AI-powered Retail Execution Visit Assistant by using the template in the Consumer Goods Cloud. This agent provides comprehensive account insights, helping you analyze performance, summarize visits, track compliance, and identify upsell opportunities for better decision-making and sales strategies.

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
      </table>

- Ensure that your org has installed the Consumer Goods Cloud Spring ’26 managed package.
- If you’ve upgraded to the Consumer Goods Cloud Spring ’26 managed package, upload the System\_Setting\_-\_NEW\_260.csv static resource file to get the custom system setting. See [Additional Steps to Upgrade Managed Packages to Spring ’26](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_static_resources_upgrade_260.htm&language=en_US).

Steps to create an agent:

Use the Retail Execution Visit Assistant template and refer to the standard Agentforce agent creation process to create an agent. See [Create an Agent from a Template](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm&type=5&language=en_US).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_important.png)

Important While you can customize the agent's topics and instructions, test any changes thoroughly before implementation.

After creating the agent, configure and manage the user access. See [Manage Employee Agent Access](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm&type=5&language=en_US).