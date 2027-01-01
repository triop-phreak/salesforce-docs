---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa8d0461537a43b6e19f04649765ed2910b886158636fe5ab67ab5937a0b5c5d
title: Considerations for Snippets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_snippets_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_snippets_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04d893432b456e38e76b494b69162c229301e14e60a5661cbaab9f9898ff4370
description: When you use Snippets, keep these considerations in mind.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Considerations for Snippets

When you use Snippets, keep these considerations in mind.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Campaign Snippets are available in: Salesforce <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with any <span>Account Engagement</span> Edition</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Business Snippets are available in Salesforce <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with <span>Account Engagement</span> <strong>Growth</strong>, <strong>Plus</strong>, <strong>Advanced</strong>, and <strong>Premium</strong> Editions</td></tr></tbody></table>

## Before You Start

- Snippets are populated with Handlebar Merge Language (HML). If you’re using the legacy merge language, an admin must upgrade your account to HML before you begin.
- Connected Campaigns must be enabled. Campaign snippets work only when assigned to a connected campaign.
- The organization-wide defaults are preset to Public Read/Write and can’t be changed.
- Snippets are saved in Salesforce and count toward data storage.

## Working with Snippets

- The Name field for a snippet appears as the label in the merge field picker. Choose something descriptive.
- The API name is required to save a snippet, because we use it to relate your snippet content to the HML tag in your asset. In error messaging, this field is referred to as Developer Name.
- Snippets require a unique API name for each assignment. For example, you can save many snippets with the API name event\_date, but you can only save one per campaign or business unit.
- A snippet can be associated with more than one campaign or business unit. Snippets with multiple assignments still show the same value for every assignment. HML resolves based on the containing asset’s related campaign or business unit.
- When you embed a form on a landing page, the snippet uses the form’s assigned campaign or business unit.
- You can use HML merge fields in a snippet. Dynamic content isn’t supported.
- After you click **Save** to create a business snippet, the business unit label is briefly replaced with the API name of your business unit. This behavior is expected.

## Testing, Deletion, and Limitations

- If users can’t assign a snippet to a campaign or see the campaign assignment, make sure they have read permissions on campaigns.
- Emails that contain snippets are sent as HTML and plain text as usual. But the plain text version isn’t editable. Hyperlinks and images appear as text URLs, and text formatting appears as HTML tags.
- You can use snippets in Salesforce Engage emails. Although the merge field picker doesn't contain Snippets, you can add snippets by hand and they resolve correctly when the Engage email is sent.
- When you delete a snippet record, it isn’t removed from assets. Any remaining snippet tag resolves as a blank space.
- Snippets aren’t supported in Salesforce or Account Engagement Sandboxes.
- Snippets aren’t supported in dynamic content or user signatures.
- Snippets don’t resolve correctly in test email sends.