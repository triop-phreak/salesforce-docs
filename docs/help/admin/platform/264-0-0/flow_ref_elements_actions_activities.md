---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb4001c0c5d578813fe005679f0524305b8fe48a728b07faa8ea1150a7342d00
title: "Activities: Match Email to Records Actions"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_actions_activities.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_activities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b404a02b3eadf59a5c9947f114a0bc510c893f83a3dafa50a1cf67390426c75
description: "The Activities: Match Email to Records flow provides several core actions for matching emails to relevant records in your Sales org. To add one of these actions to your flow, make sure that Sync Email as Salesforce Activity is enabled in Einstein Activity Capture. In Flow Builder, add an Action element. Then select Activities: Match Email to Records, and search for the appropriate action."
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Activities: Match Email to Records Actions

The Activities: Match Email to Records flow provides several core actions for matching emails to relevant records in your Sales org. To add one of these actions to your flow, make sure that Sync Email as Salesforce Activity is enabled in Einstein Activity Capture. In Flow Builder, add an Action element. Then select **Activities: Match Email to Records**, and search for the appropriate action.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein Activity Capture Standard in Sales in <strong>Starter</strong>, <strong>Professional</strong>, and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <strong>Unlimited</strong> Edition and <strong>Einstein 1 Sales</strong> Edition</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein for Sales, which is included in <strong>Einstein 1 Sales</strong> Edition, and available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement in Sales, which is included in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Revenue Intelligence, which is available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important Activities: Match Email to Records core actions don’t support system-run flows or automated process users. Activities Match: Create Email Activity core actions run in the context of the user, who is also referred to as the context user. The flow has access to whatever the context user has access to.

- **[Create Email Activity with Associations Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_activities_associate_records.htm&release=264.0.0&type=5)**  
    This action creates activity and email message entity records from temporary email records and associates them with specified account, contact, lead, opportunity, and user records. To be used in the Activities: Match Email to Records flow. Requires that Sync Email as Salesforce Activity is enabled in Einstein Activity Capture.
- **[Get Account and Opportunity from Email Addresses Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_activities_match_acct_oppty.htm&release=264.0.0&type=5)**  
    This action gets an account record associated with a contact or unmatched email address and also gets an opportunity record related to a contact. To be used in the Activities: Match Email to Records flow. Requires that Sync Email as Salesforce Activity is enabled in Einstein Activity Capture.
- **[Get Contacts and Leads from Email Addresses Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_activities_match_contacts_leads.htm&release=264.0.0&type=5)**  
    This action matches email addresses to contact and lead records related to active user records. To be used in the Activities: Match Email to Records flow. Requires that Sync Email as Salesforce Activity is enabled in Einstein Activity Capture.
- **[Get Users from Email Addresses Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_activities_match_users.htm&release=264.0.0&type=5)**  
    This action gets user records with email addresses that match those addresses in the To, From, or CC address field of a sent email captured by Einstein Activity Capture. To be used in the Activities: Match Email to Records flow. Requires that Sync Email as Salesforce Activity is enabled in Einstein Activity Capture.