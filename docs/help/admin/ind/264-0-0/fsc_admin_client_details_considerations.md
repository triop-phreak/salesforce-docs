---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 052ed4ef61ae9f5541e66a629d28c1740e2d157203163ea7caec968ae98ddd4b
title: Client Detail Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_client_details_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_client_details_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c83f0c2c63d5dd3b3c1b6587f94ca3a2e531d526e49e6e539ca22dac5191ccca
description: Review these considerations before setting up Client Detail and its components. Each component has requirements and behaviors that affect how it appears to advisors.
products:
  - Financial Services
release: "264"
---
# Client Detail Considerations

Review these considerations before setting up Client Detail and its components. Each component has requirements and behaviors that affect how it appears to advisors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition</td></tr></tbody></table>

## Client Detail

Review these considerations before setting up Client detail.

- Verify your configuration against the requirements for your data model. Check your data model preference in Agentic Advisor setup before configuring each Client Detail component.
- Tab availability varies by account type. Household record pages include the Relationships tab, which shows household members and their relationships. Person account record pages include the Financial Plans and Financial Accounts tabs. Both household and person account record pages include the Financial Portfolio, Details, and Related tabs.
- If your Salesforce preference is set to the Financial Services Cloud Managed Package data model, configure which record types and fields appear in the Financial Accounts tab.
- By default, the Household Snapshot component appears on household account record pages. If you add the component to person account record pages in Lightning App Builder, the component doesn't show any data.
- The Account Details section appears in the Household Snapshot component only if your Salesforce preference is set to the Financial Services Cloud Managed Package data model.
- If your Salesforce preference is set to the Financial Services Cloud Managed Package data model, the Account Details section in the Household Snapshot component shows the Asset Under Management (AUM) and Last Interaction Date fields.
- By default, AI summaries generated in the Client Pulse component persist for 30 minutes when output caching is enabled. When caching is enabled, summaries are generated automatically when advisors open an account record.
- For Client Pulse, select the prompt template that matches your Salesforce preference for data model and account type. Don't mix prompt templates across data models.
- The Insights and Actions component shows insights configured in Run My Day. You select a Run My Day definition in the component properties to specify which insights appear.
- For household accounts, the component retrieves insights for all household members. For household accounts with many members, consider increasing the default value of maximum insights to show on the record page from 10 to a higher value. The maximum number of insights that you can show is 50.