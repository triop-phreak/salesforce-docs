---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: acc0f133a9083c045534e03b1c2a9f73bda4983e871cf1ac2a74de212f06d2a9
title: Configure Einstein Generative AI for Public Sector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_configure_einstein_generative_ai_public_sector.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_configure_einstein_generative_ai_public_sector.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a482ffd2be14aa2b18ee054ed0bd4904cc2c0fbafe0bc6c7d72203654bb8bb14
description: Turn on Einstein and Einstein Generative AI for Public Sector so caseworkers can generate AI-powered summaries on constituent Account records.
products:
  - Public Sector
release: "264"
---
# Configure Einstein Generative AI for Public Sector

Turn on Einstein and Einstein Generative AI for Public Sector so caseworkers can generate AI-powered summaries on constituent Account records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16168e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16168e63 ">To configure Einstein Generative AI for Public Sector:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16168e63 ">Customize Application AND Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

Before you begin, enable the Unified Constituent Profile for Benefit Management. See [Enable Unified Constituent Profile for Benefit Management](https://help.salesforce.com/s/articleView?id=ind.psc_enable_unified_constituent_profile_benefit_management.htm&release=264.0.0&type=5 "Set up the unified account page experience for benefit management caseworkers. Complete the analytics setup, deploy datakits, turn on the feature with Salesforce Go or manually, and assign permission sets to your users.").

Einstein Generative AI for Public Sector powers the Einstein Summary component, benefit assignment summaries, and recertification reminder emails on constituent record pages. Turn on Einstein, assign the prompt-template permission sets, and then turn on Einstein Generative AI for Public Sector.

1. From Setup, in the Quick Find box, enter Einstein Setup, and then select **Einstein Setup**.
2. Turn on **Einstein**.
3. Assign the prompt-template permission sets to users based on their roles.
    
    - **Einstein GPT Prompt Template User** — for users who use Prompt Builder.
    - **Prompt Template Manager** — for users who create and manage prompt templates.
    - **Einstein for Service Innovations** — for users who access the Embedded AI component.
    
    Assign all three permission sets to the admin user.
4. From Setup, in the Quick Find box, enter Einstein Generative AI for Public Sector, and then select **Einstein Generative AI for Public Sector**.
5. Turn on **Einstein Generative AI for Public Sector**.

Next, assign the Unified Constituent Account Record Page to Person Account records. See [Assign the Unified Constituent Account Record Page to Person Account Records](https://help.salesforce.com/s/articleView?id=ind.psc_assign_unified_constituent_account_record_page.htm&release=264.0.0&type=5 "Activate the Lightning record page and assign it to Person Account record types so that Person Account records in the Benefit Management app use the custom Public Sector Cloud layout.").

#### See Also

- [Unified Constituent Profile for Benefit Management](https://help.salesforce.com/s/articleView?id=ind.psc_unified_constituent_profile_benefit_management.htm&release=264.0.0&type=5 "Bring together constituent benefit information, Einstein-generated summaries, priority alerts, and Data 360 insights on a single account page so your team can work cases from one place.")
- [Enable Unified Constituent Profile for Benefit Management](https://help.salesforce.com/s/articleView?id=ind.psc_enable_unified_constituent_profile_benefit_management.htm&release=264.0.0&type=5 "Set up the unified account page experience for benefit management caseworkers. Complete the analytics setup, deploy datakits, turn on the feature with Salesforce Go or manually, and assign permission sets to your users.")
- [Assign the Unified Constituent Account Record Page to Person Account Records](https://help.salesforce.com/s/articleView?id=ind.psc_assign_unified_constituent_account_record_page.htm&release=264.0.0&type=5 "Activate the Lightning record page and assign it to Person Account record types so that Person Account records in the Benefit Management app use the custom Public Sector Cloud layout.")