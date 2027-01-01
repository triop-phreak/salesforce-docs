---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ec30e17e00b4927c253a73317e3a33dc8255f97b6658f4cf1aba21132d02d84
title: Create and Edit Account Relationships with ARC
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_arc_edit_relationships.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_arc_edit_relationships.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a4436e91f5ace021d46de4bba6f80f8e385a161cd83dbc497c614edb3e1099c1
description: The Actionable Relationship Center (ARC) interface lets you create, edit, and remove account-account and account-contact relationships.
products:
  - Financial Services
release: "264"
---
# Create and Edit Account Relationships with ARC

The Actionable Relationship Center (ARC) interface lets you create, edit, and remove account-account and account-contact relationships.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

The ARC interface shows account, contacts, and related records in one view, letting users navigate among related records.

![A person account's relationships displayed in the ARC interface](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/resources-product/images/feature_arc/fsc_arc_interface.png)

Users can act on the information they see in the ARC interface in many ways:

- Create account-contact relationships, like adding a member to a household account.
- Create account-account relationships, like relating an accounting firm in an Advisor role to a business account.
- Edit account-account and account-contact relationships.
- Create related records for an account, such as a new Financial Account for a person, or a new Opportunity for a business account.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note To create, edit, or remove relationships and related records for an account, the user must have Read/Write access to the account record.

For example, to capture the relationship between a person and the business they work for, add a business relationship as follows:

1. From the account page for a person account, click the **ARC** tab.
2. On the Business card in the ARC interface, click **New**.
    
    ![The New button in the Business card for a person account](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/resources-product/images/feature_arc/fsc_arc_new_button.png)
3. On the standard form for creating an Account-Contact Relationship, enter details about the person’s membership and role in the business.
    
    ![The New Account-Contact Relationship form launched from ARC](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/resources-product/images/feature_arc/fsc_arc_new_acr.png)
4. Click in the Account field. Search for and select a business account, or select **\+ New Account** to create a new business account.
5. Click **Save**.
6. The new business account relationship appears in the ARC interface. If the relationship does not show in the list immediately, refresh the page to load it.
7. To edit an existing relationship, click the down arrow on the related account’s card and select **Edit Relationship**.
    
    ![The New Account-Contact Relationship form launched from ARC](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/resources-product/images/feature_arc/fsc_arc_edit_relationship.png)