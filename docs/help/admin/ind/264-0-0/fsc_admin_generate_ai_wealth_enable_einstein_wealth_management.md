---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b165fd0e003991b9a506b6d0db3305dc7497ebfaf39ff7d70dd2aac00b6723f1
title: Enable Einstein for Wealth Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_generate_ai_wealth_enable_einstein_wealth_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_generate_ai_wealth_enable_einstein_wealth_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 009abdcb7507b10c7b5776fc62c99701e255d7c565dd73f4b4e05e0cb503ba29
description: To use the Einstein generative Artificial Intelligence (AI) features to generate a summary from records, turn on Einstein for Wealth Management in Setup.
products:
  - Financial Services
release: "264"
---
# Enable Einstein for Wealth Management

To use the Einstein generative Artificial Intelligence (AI) features to generate a summary from records, turn on Einstein for Wealth Management in Setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Starter</strong>,
                <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d241842e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d241842e68 ">To create and manage prompt templates in Prompt Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d241842e68 ">Prompt Template Manager permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d241842e68 ">To use the Einstein Summary component:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d241842e68 ">Einstein for Service Innovations permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note To use Einstein Generative AI features, you must install the [required add-ons](https://help.salesforce.com/s/articleView?id=ind.einstein_summary_permissions.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Einstein Generative AI, and then select **Einstein Setup**.
2. Select **Turn on Einstein**.
3. From Setup, in the Quick Find box, enter Financial Services AI Settings, and then select **Financial Services AI Settings**.
4. Turn on **Einstein for Wealth Management**.

- **[Add an Einstein Summary to an Account Page](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_generate_ai_wealth_add_einstein_summary.htm&release=264.0.0&type=5)**  
    To use Einstein Summary, add the Einstein Summary component to an account record page.
- **[Generate a Summary](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_generate_ai_wealth_generate_summary.htm&release=264.0.0&type=5)**  
    Generate a financial summary for the account record that includes key financial details, such as plans, goals, accounts, holdings, and open cases.

#### See Also

- [Enable Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ind.einstein_summary_enable_einstein_generative_ai.htm&type=5&language=en_US)