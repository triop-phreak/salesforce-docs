---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c85e0f8d89a70b6ddac0b4c72b3ddf8b7798b26abf2595777d082856bb311bcf
title: Set Up Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_setup_agentforce_for_net_zero_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_setup_agentforce_for_net_zero_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c79783d98e1a68f5067b7f47e51da767f420285233e54d65361a158efef30c15
description: Enable Agentforce in Net Zero Cloud to create AI-powered virtual agents that assist sustainability managers in getting the information they need, when they need it. Einstein Generative AI for Net Zero Cloud powers these virtual agents, enabling them to answer questions and draft text snippets from environmental, social, and governance (ESG) disclosure reports.
products:
  - Net Zero
release: "264"
---
# Set Up Agentforce

Enable Agentforce in Net Zero Cloud to create AI-powered virtual agents that assist sustainability managers in getting the information they need, when they need it. Einstein Generative AI for Net Zero Cloud powers these virtual agents, enabling them to answer questions and draft text snippets from environmental, social, and governance (ESG) disclosure reports.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions&nbsp;with the Net Zero Cloud Growth license or the Net Zero Cloud User add-on license and the Agentforce for Net Zero add-on license. Requires each user to have the Agentforce for Net Zero add-on to access the action</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d9549e76">user Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="user Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9549e76 ">To view setup pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9549e76 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="user Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9549e76 ">To build Employee agents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9549e76 ">
              <p>Manage AI Agents</p>
              <p>AND</p>
              <p>Manage Agentforce Employee
                Agents</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. [Turn on Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&language=en_US).
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_admin-264-0-0-production-enus/1726c75b-77a9-4106-8aee-36caf5d19b05/images/icon_important.png)
    
    Important To use Einstein Generative AI, you must purchase the Agentforce for Net Zero add-on license. To purchase an add-on license, contact your Salesforce account executive.
2. As a system administrator confirm that your org has these permission set licenses:
    
    - Einstein for Disclosure and Compliance Hub
    - Einstein Prompt Templates
    
    See [Assign a Permission Set License to Users](https://help.salesforce.com/s/articleView?id=ind.netzero_admin_assign_permset_license.htm&language=en_US).
3. Assign these permission sets to the users:
    - Net Zero Cloud Admin or Net Zero Cloud Manager
    - Einstein for Disclosure and Compliance Hub User
    - Disclosure and Compliance Hub User
    - Data Cloud Architect
    - Prompt Template User