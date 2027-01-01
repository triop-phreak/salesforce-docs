---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0ad2af837951e2790885d68b39e7139d12ea672749af9797ad8f6fd4a7ad87d
title: Opportunity Syncing with Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_opportunity_syncing.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_opportunity_syncing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7257b710085c1c928837a7969bde185733beab245fe9a788947fd4ca977d323e
description: A Salesforce opportunity tracks pending or actual revenue from a sale. After you set up the Salesforce connector, your Salesforce opportunities become available in Account Engagement for ROI reporting. This feature is available as part of the connector, and doesn’t have to be enabled.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Opportunity Syncing with Salesforce

A Salesforce opportunity tracks pending or actual revenue from a sale. After you set up the Salesforce connector, your Salesforce opportunities become available in Account Engagement for ROI reporting. This feature is available as part of the connector, and doesn’t have to be enabled.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

## How It Works

When you create a Salesforce opportunity with a contact role that’s associated with a prospect, we create a read-only opportunity in Account Engagement. The Account Engagement Campaign field refers to the first prospect’s source campaign. That record is the only Account Engagement opportunity for the Salesforce opportunity, even when other contacts are added. Future contacts are added to the Account Engagement opportunity as prospects.

Opportunities are managed in Salesforce only. Each time you edit or delete an opportunity in Salesforce or its lifecycle stage changes, the updates appear in Account Engagement after the next sync. When an opportunity is won or lost, the status change appears on the prospect’s record as a prospect activity.

To disable opportunity syncing, contact Salesforce Customer Support.

## Considerations

- Opportunities are created at the prospect account-level. To sync a Salesforce opportunity that’s associated with a person account, add the person account as the opportunity contact role.
- Only one opportunity is created in Account Engagement, even if the CRM opportunity is tied to multiple contacts. All corresponding prospects are tied to the same opportunity.
- After an opportunity is marked Closed Lost, Close Dates that are set in the future remain unchanged in Account Engagement, even if the Close Dates are edited later in Salesforce. As a result, Engagement History Reports can be impacted.

- **[Opportunity Field Mapping](https://help.salesforce.com/s/articleView?id=mktg.pardot_opportunities_fields.htm&release=264.0.0&type=5)**  
    Some default opportunity fields are pre-mapped to Salesforce.
- **[Use Custom Opportunity Fields in Automations](https://help.salesforce.com/s/articleView?id=mktg.pardot_opportunities_custom_field_automation.htm&release=264.0.0&type=5)**  
    You can use custom opportunity fields in automation and segmentation rules. The prospect opportunity rule criteria uses relation group functionality that lets users define multiple rules. When used with the Match All rule type, the opportunity must match all criteria for that prospect to be considered a match.

#### See Also

- [Engagement History Dashboards](https://help.salesforce.com/s/articleView?id=mktg.pardot_engagement_history_embedded_dashboard_parent.htm&release=264.0.0&type=5 "An Engagement History Dashboard is powered by CRM Analytics and gives sales and marketing users the power to explore and visualize important data. Embed an Engagement History Dashboard component on campaign, account, lead, contact, person account, or opportunity records. The dashboard shows widgets that are tailored to each type of record.")