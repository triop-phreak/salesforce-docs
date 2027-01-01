---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ccd29990967f30553ac39252bece6da43f6e63fb4ab9c55a53843f6d7a660e0
title: Set Up Service Process Launch Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/uc_set_up_service_process_launch_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.uc_set_up_service_process_launch_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76a59f62f1e0848dad00d436a0dd93e713ef1ec086aa799d4784bb815f673753
description: Add the Agentforce Service Process Launch Management subagent to an Agentforce Employee Agent, and then configure service process matching, site access, user access, and usage tracking. In some interfaces, Service Process Launch Management is called Product Launch Management.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set Up Service Process Launch Management

Add the Agentforce Service Process Launch Management subagent to an Agentforce Employee Agent, and then configure service process matching, site access, user access, and usage tracking. In some interfaces, Service Process Launch Management is called Product Launch Management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions with Unified Catalog and the Agentforce Employee Agent add-on license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8487e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8487e72 ">To add the Service Process Launch Management subagent to an agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8487e72 ">
              <p>Manage Agentforce Employee Agents </p>
              <p>AND</p>
              <p>Manage AI
                Agents</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Add the Agentforce Service Process Launch Management (Product Launch Management) subagent to your agent:
    1. [Create an Agentforce Employee Agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm&language=en_US), and then add the subagent to the agent.
    2. To use an existing agent, [deactivate the agent](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm&type=5&language=en_US), and then [add the Service Process Launch Management subagent](https://help.salesforce.com/s/articleView?language=en_US&id=ai.copilot_topics_add_standard.htm) from the Asset Library.
2. In Builder, open the subagent’s Classification Description and replace these placeholders with service process names:
    
    <ServiceProcess1>
    
    <ServiceProcess2>
    
    <ServiceProcess3>
    
    <ServiceProcess4>
    
    <ServiceProcess5>
    
    The service process names appear as links to requestors.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-unified_catalog-264-0-0-production-enus/97738293-4cdf-4a91-bbf7-2f78a7a4b015/images/icon_tip.png)
    
    Tip The QueryRecords action matches requestor input against the name and description of each service process. Add clear, detailed service process descriptions to improve matching.
3. In the instruction for the GetProductLaunchCard action, replace <SiteName> with the name of the Experience Cloud site.
    
    Find the site name on the All Sites page.
4. Optional: To customize how the image, links, and description appear in the portal, add an instruction that formats the GetProductLaunchCard response with this HTML:
    
    ```
    <div style="text-align:center;
     border: 1px solid #ddd; padding: 1px;
     border-radius: 8px;
    " lwc-4nfn2rc40ch=""> <img src={GetProductLaunchCard.imageUrl} alt={GetProductLaunchCard.productName} style="display:block;
     margin:0 auto 10px;
    " lwc-4nfn2rc40ch=""> <p lwc-4nfn2rc40ch="">{GetProductLaunchCard.productDesc}</p> <a href={GetProductLaunchCard.launchUrl} target="_blank" style="display: inline-block;
     padding: 10px 10px; background: #005290; color: white; border-radius: 999px; text-decoration: none; cursor: pointer;
    " rel="noopener noreferrer" lwc-4nfn2rc40ch="">{GetProductLaunchCard.productName}</a> </div>
    ```
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-unified_catalog-264-0-0-production-enus/97738293-4cdf-4a91-bbf7-2f78a7a4b015/images/icon_note.png)
    
    Note To change the image, edit the service process, add the image URL, and save your changes. For an image hosted on an external website, add the website URL to the CORS allowlist. [Configure the Salesforce CORS allowlist](https://help.salesforce.com/s/articleView?id=xcloud.extend_code_cors.htm&type=5&language=en_US).
5. To grant users access to your agent, [create a custom permission set](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm&language=en_US).
6. To track the usage of Agentforce actions, [turn on audit trails](https://help.salesforce.com/s/articleView?language=en_US&id=ai.generative_ai_feedback_enable.htm&type=5).
7. To troubleshoot the Service Process Launch Management flows, use [Debug](https://help.salesforce.com/s/articleView?id=platform.flow_test_debug.htm&language=en_US) in Flow Builder.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-unified_catalog-264-0-0-production-enus/97738293-4cdf-4a91-bbf7-2f78a7a4b015/images/icon_tip.png)
    
    Tip Add a fallback instruction that directs requestors to the portal when the agent can’t launch a service process.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-unified_catalog-264-0-0-production-enus/97738293-4cdf-4a91-bbf7-2f78a7a4b015/images/icon_note.png)
    
    Note If you use multiple Experience Cloud sites, create a separate agent for each site. The launch URLs use the site name stored in the subagent instruction, so one agent doesn’t work across sites with different names.
8. Save your changes, and then activate the agent.

The Service Process Launch Management subagent is configured for the selected service processes and Experience Cloud site.