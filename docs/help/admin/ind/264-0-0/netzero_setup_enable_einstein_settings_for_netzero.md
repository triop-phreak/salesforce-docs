---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b934629732ced4912da20b5a633caa91aec972a4ebed9b9dfa22aef30616daa6
title: Enable Einstein for Net Zero Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_setup_enable_einstein_settings_for_netzero.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_einstein_settings_for_netzero.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36b6e3b51b693246a3ea3db5f843a5795395402849abb560788da67a7809656c
description: Use Einstein generative AI to gain insights into your environmental impact, fasttrack your sustainability efforts, and make it easier than ever to track progress and meet your net zero targets.
products:
  - Net Zero
release: "264"
---
# Enable Einstein for Net Zero Cloud

Use Einstein generative AI to gain insights into your environmental impact, fasttrack your sustainability efforts, and make it easier than ever to track progress and meet your net zero targets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Net Zero Cloud Growth license or the Net Zero Cloud User add-on license and the Agentforce for Net Zero Cloud add-on license. Einstein generative AI is available in Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Salesforce Foundations license.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To purchase the Agentforce for Net Zero Cloud add-on, contact your Salesforce account executive</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11786e85">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11786e85 ">To view setup pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11786e85 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11786e85 ">To enable <span>Net Zero Cloud</span> features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11786e85 ">Manage <span>Net Zero Cloud</span> Settings</td>

          </tr>
        </tbody>
      </table>

As a system administrator, before you enable the settings:

- Confirm that your org has the Einstein Prompt Templates permission set license.
    
    See [Assign a Permission Set License to Users](https://help.salesforce.com/s/articleView?id=ind.netzero_admin_assign_permset_license.htm&type=5&language=en_US).
- Assign the Prompt Template User and the Einstein for Net Zero Cloud User permission sets to the users.
- To get started with generative AI, turn on Einstein generative AI.
    
    See Enable Einstein Generative AI in [ESG Report Generation with Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_esg_report_generation_using_einstein_generative_ai.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_admin-264-0-0-production-enus/1726c75b-77a9-4106-8aee-36caf5d19b05/images/icon_note.png)

Note Generative AI features are not supported in Salesforce Government Cloud Plus, Government Cloud Plus - Defense and Government Cloud Premium orgs. Don't turn on or enable these features in Government Cloud orgs. Contact your Salesforce account executive for additional details.

1. From Setup, in the Quick Find box, enter Net Zero, and then select **Net Zero Settings**.
2. Turn on Einstein for Net Zero Cloud.
3. Turn on these settings as needed. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th style="vertical-align:bottom;text-align:left;" id="d11786e177-option">

            </th><th style="vertical-align:bottom;text-align:left;" id="d11786e177-desc">
          </th></tr></thead>
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d11786e177-option" id="d11786e188">Einstein for Carbon Accounting</th>

            <td style="vertical-align:top;" headers="d11786e177-desc d11786e188">Perform carbon accounting in <span>Net Zero Cloud</span> with generative
              AI.<p>This feature uses <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&amp;type=5&amp;language=en_US" target="_blank">Einstein Generative AI</a> and consumes Einstein
                Requests. <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_solutions.htm&amp;type=5&amp;language=en_US" target="_blank">Einstein Generative AI Features</a> are provided
                on a separate infrastructure with different security protections and physical
                hosting locations than the Services. See <a href="https://www.salesforce.com/company/legal/trust-and-compliance-documentation/" target="_blank">Salesforce Trust and Compliance
                  Documentation</a>.</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d11786e177-option" id="d11786e214">Einstein for Scope 3 Procurement Hub</th>

            <td style="vertical-align:top;" headers="d11786e177-desc d11786e214">Manage scope 3 procurement hub in <span>Net Zero Cloud</span> with generative AI.<p>This
                feature uses <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&amp;type=5&amp;language=en_US" target="_blank">Einstein Generative AI</a> and consumes Einstein
                Requests. <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_solutions.htm&amp;type=5&amp;language=en_US" target="_blank">Einstein Generative AI Features</a> are provided
                on a separate infrastructure with different security protections and physical
                hosting locations than the Services. See <a href="https://www.salesforce.com/company/legal/trust-and-compliance-documentation/" target="_blank">Salesforce Trust and Compliance
                  Documentation</a>.</p>
            </td>

          </tr>
        </tbody></table>

After you turn on the Net Zero Cloud settings, confirm that the relevant tab is visible in the Lightning Experience App Launcher and navigation menus. See [Tab Settings](https://help.salesforce.com/s/articleView?id=platform.permissions_tab_settings_ref.htm&type=5&language=en_US).