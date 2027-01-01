---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dcfa967a15234442fdec4c63168a0f10d23445ad5c1690d81d394b8368d4cbb6
title: Set Up Agentforce for Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_agent_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_agent_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68b2c3bdce8da3fdc91fbeee6656f51137637fd2b9d248ab2130986794482e2a
description: To use the Revenue agent templates, configure the required Revenue and manage agent features and assign permissions.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Agentforce for Revenue Cloud

To use the Revenue agent templates, configure the required Revenue and manage agent features and assign permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a> with the Agentforce Employee Agent add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d93481e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93481e79 ">To create an agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93481e79 ">
              <p>Manage AI Agents</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, [set up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US), [turn on Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&language=en_US&type=5), and set up any required solutions in Revenue Cloud.

Keep these recommendations in mind while setting up your agent.

- To ensure consistency and a better user experience, use the available templates in Revenue Management. Alternatively, you can [use the Agentforce Employee Agent template](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm&type=5&language=en_US).
- To prevent performance issues, avoid including topics belonging to a template into another template.

1. [Create an agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm&type=5&language=en_US) from the available templates.
    
    - Revenue Quote Management
    - Billing Employee Assistance
    - Billing Service Assistance
    - Approval Agent
    - Self-Service Quoting Community
    - Partner Quoting
    - Revenue Insight
    
    All Agentforce templates available for Revenue are Agentforce Employee Agent templates.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_tip.png)
    
    Tip To ensure agents access to external links, [you must manually add it to your trusted URLs](https://help.salesforce.com/s/articleView?id=ai.copilot_trust.htm&language=en_US). [Enable messaging](https://help.salesforce.com/s/articleView?id=service.livemessage_enable.htm&language=en_US) to create channels for customer communication.
2. [Review the subagents and actions](https://help.salesforce.com/s/articleView?id=ind.rev_agent_templates.htm&language=en_US&type=5) available with your agent template.
3. If needed, [manage other topics and actions for your agent](https://help.salesforce.com/s/articleView?id=ai.agent_parent_configure.htm&language=en_US&type=5).
4. If you’re customizing the topics or actions within a template, [test your agent](https://help.salesforce.com/s/articleView?id=ai.agent_parent_test.htm&type=5&language=en_US).
5. To grant users access to your agent, [create a custom permission set](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm&language=en_US&type=5).
6. If you're tracking the usage of Agentforce actions, [turn on audit trails](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_enable.htm&language=en_US&type=5).
7. [Activate your agent](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm&type=5&language=en_US).