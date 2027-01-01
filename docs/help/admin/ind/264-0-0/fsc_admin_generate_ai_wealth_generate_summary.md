---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7cab4466e4c344cc02f8abbb42d6ad1df88b21a3e8e34a50af9459eb14dbd2a
title: Generate a Summary
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_generate_ai_wealth_generate_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_generate_ai_wealth_generate_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b603093aa10f67c97ad41c219372e0bd5496d4bf88d15eaadedaa15c26423b42
description: Generate a financial summary for the account record that includes key financial details, such as plans, goals, accounts, holdings, and open cases.
products:
  - Financial Services
release: "264"
---
# Generate a Summary

Generate a financial summary for the account record that includes key financial details, such as plans, goals, accounts, holdings, and open cases.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d107187e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107187e68 ">To create and manage prompt templates in Prompt Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107187e68 ">Prompt Template Manager permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107187e68 ">To use the Einstein Summary component:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107187e68 ">Einstein for Service Innovations permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Before you follow these steps, you must add the Einstein Summary component.

1. From Setup, in the Quick Find box, enter Lightning App Builder.
2. Select the account record page where you added the Einstein Summary component.
3. To see the client’s financial summary, when the **You’re about to use Einstein** message appears, click **Got It**.
4. To regenerate a summary, click **Generate**.