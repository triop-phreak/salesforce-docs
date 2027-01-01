---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3111a9b126566766e8a011f4dd8c1515add2ee92bb9c10ee734814189ea074b1
title: Review Considerations for Financial Services Cloud for Slack
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/fsc_slack_app_review_considerations_for_financial_services_cloud_for_slack.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.fsc_slack_app_review_considerations_for_financial_services_cloud_for_slack.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 393d2c4b258bc6af9a1380ce97e59014cdb4506c7fdde6c4da2dc706361a85fe
description: Before setting up the app, learn about these channel and app considerations.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Review Considerations for Financial Services Cloud for Slack

Before setting up the app, learn about these channel and app considerations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p>Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions</p>
            <p style="margin-bottom:0;">Available in: Slack (where approved by a workspace admin)</p>
          </td>

        </tr>
      </tbody>
    </table>

## Financial Deal Channel Considerations

- When you run the /finserv view account command and select an account from the search results, you can view only these details for that account:
    
    - Name
    - Type
    - Industry
    - Phone
    - Website
    - AnnualRevenue
    
    It isn't possible to configure the list of details that the channel shows for accounts or financial deals.
- When you run the /finserv view deal command and select a financial deal, you can view only these details for that financial deal:
    - Name
    - Stage
    - Status
    - ConfidentialityType
- Slack users can view only those object fields on the channel for which they have View access.

## Financial Services Cloud for Slack App Considerations

- When members search for accounts or financial deals on the app, either the Search Layout configuration for the account or the financial deal object determines the relevant details that the app shows in the search results. Your Salesforce admin can configure the search layout to show the results that members want. For more information about restrictions around search layouts, see [Search Layouts Limitations](https://help.salesforce.com/s/articleView?language=en_US&type=5&id=sf.customize_searchlayout_notes.htm).
- Slack users can view only those object fields on the app for which they have View access.
- When you run the /finserv view account command and select an account from the search results, you can view only these details for that account:
    
    - Name
    - Type
    - Industry
    - Phone
    - Website
    - AnnualRevenue
    
    It isn’t possible to configure the list of details that the app shows for accounts or financial deals.
- When you run the /finserv view interactions or /finserv view interaction summaries command and then select either an interaction or interaction summary that's related to an account, the Related List configuration for the Account object determines what details that the app shows for that interaction or interaction summary. Your Salesforce admin can configure the Related List for the account object to show the details that members want.
- When you run the /finserv view interactions or /finserv view interaction summaries command and then select either an interaction or interaction summary that's related to a financial deal, the Related List configuration for the Financial Deal object determines the relevant details that the app shows for that interaction or interaction summary. Your Salesforce admin can configure the Related List for the financial deal object to show the details that members want.
- When you run the /finserv create interaction command, the Compact Layout configuration for the interaction object determines the relevant fields that the app shows to create interactions. Your Salesforce admin can help configure the Compact Layout for the interaction object.
- When you run the /finserv create interaction summary command, the app uses the full layout configuration to show the fields for creating interaction summaries.

#### See Also

- [Capture and Share Interaction Summaries](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_admin_guide.meta/financial_services_cloud_admin_guide/fsc_interaction_summaries.htm)
- [Track and Manage a Financial Deal Lifecycle](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_admin_guide.meta/financial_services_cloud_admin_guide/fsc_financial_deals.htm)
- [Learn about Financial Services Cloud for Slack Features](https://help.salesforce.com/s/articleView?id=slack.fsc_slack_app_learn_about_fsc_for_slack_features.htm&release=264.0.0&type=5 "Help your users stay on top of client interactions and financial deals. The Slack app for Financial Services Cloud makes it easy for your users to capture client interactions, follow up on action items, collaborate with other users on financial deals, and do more without leaving Slack.")