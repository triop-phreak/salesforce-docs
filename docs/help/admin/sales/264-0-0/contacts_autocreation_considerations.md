---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e044d061f9b81a0319073c21e4b36900ef9093d1a834f5cd0a1fa424b8db9afb
title: Considerations for Automatic Contact Creation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/contacts_autocreation_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.contacts_autocreation_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ec55403f37ea4f81891d617944bdb8dd4b3631fda99dad9d37a706a7045c8d2
description: Learn about requirements, email filters, and other considerations for Automatic Contact Creation.
products:
  - Sales Cloud
release: "264"
---
# Considerations for Automatic Contact Creation

Learn about requirements, email filters, and other considerations for Automatic Contact Creation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <strong>Agentforce 1 Sales Edition</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in <strong>Starter</strong> and <strong>Professional</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <strong>Einstein 1 Sales Edition</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the <strong>Einstein for Sales</strong> add-on</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Cloud Einstein, which is available in <strong>Performance</strong> and <strong>Unlimited</strong> Editions and for an extra cost in <strong>Enterprise</strong> Edition</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement in Sales, which is included in <strong>Performance</strong> and <strong>Unlimited</strong> Editions and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service and Lightning Platform.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Revenue Intelligence, which is available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Requirements

[Enable Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.einstein_sales_aac.htm&language=en_US).

## Limitations

- No standard list views or reports show automatically created contacts.
- Automatic Contact Enhancements doesn’t update contacts added by Automatic Contact Creation unless they’re in a Buyer Relationship Map.
- Salesforce makes the best attempt to accurately associate the contact with the right account. While we can’t guarantee it’s always accurate, these rules promote correct associations.
    
    - Salesforce checks whether any account has contacts with the same email domain as the new contact. The account that has the most contacts with the same email domain as the new contact is selected.
    - If the first rule doesn’t associate an account with the new contact, Salesforce selects the account with the most related contacts from the group of contacts. Related contacts are identified from emails and events. Each email and event includes a group of other contacts.
    - If no matching account record can be determined, the contact isn’t created.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)
    
    Note Auto Contact Creation considers contacts that the users own for matching. Users must own at least one contact related to the account.

## Filtered Emails

Information from emails likely sent by bots or from unmonitored email accounts isn’t used to detect potential contacts. For example, Automatic Contact Creation ignores emails with sender addresses containing “no-reply” or “@group.calendar.google.com.”

## New Contact Field

After Automatic Contact Creation is enabled, the ContactSource field on the Contact object is available. After a contact is created automatically, the field is set to `Auto Create`.

## Automatic Retry Behavior

Sometimes, the automatic process can’t create a contact record. For example, a record isn’t created when no matching account exists. If a contact record isn’t created, the process waits at least 24 hours before running again for that potential contact. 24 hours after the first attempt, the automatic creation process runs again when a newly captured email or event includes that potential contact.

When an automatically created contact record gets deleted, there’s no retry until 30 days after the original record creation date.

## Migration Behavior for Threshold Settings

If you set up Einstein Activity Capture before Spring ’26 and migrate to Sync Email as Salesforce Activity, the existing Automatic Contact Creation threshold value is used for both the new email and event threshold settings. If you set up Einstein Activity Capture in Spring ’26 or later, the default threshold for both emails and events is 3.

#### See Also

- [Set Up Automatic Contact Creation](https://help.salesforce.com/s/articleView?id=sales.contacts_autocreation_setup.htm&release=264.0.0&type=5 "Turn on Automatic Contact Creation and specify criteria for when contacts are created.")