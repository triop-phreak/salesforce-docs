---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03a542227cd914874537f9abdd80c7740b143a25fe260b0983e0a2c17510f08a
title: Person Account Syncing with Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_connector_person_accounts_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_person_accounts_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34809c5ec3e1fdb5a651ff734a848655f2d2fe284b1b87f7a49ef52b0da98bb4
description: Account Engagement can sync with Salesforce person accounts.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Person Account Syncing with Salesforce

Account Engagement can sync with Salesforce person accounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

How you sync with person accounts depends on whether you use Salesforce leads.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Person accounts can be used simultaneously with company accounts.

## Syncing with Leads and Person Accounts

Account Engagement usually creates prospect records in Salesforce as leads. However, after a lead is converted into a person account, that record is synced instead and no other leads are created for the prospect.

With this syncing arrangement, a single Salesforce person account record combines two records: a prospect record and a prospect account record. The two records remain separate in Account Engagement. Field mapping remains the same.

Contact-level fields map to prospect fields, and Salesforce account-level fields map to prospect account fields. However, the account owner syncs to both the Assigned User field on the prospect account and the Assigned User field on the prospect. The CRM ID of the Salesforce record that converted to a person account displays under the Contact ID field on the prospect record.

## Using Person Accounts Without Leads

When a prospect that isn’t already synced to Salesforce is assigned, it creates a person account in Salesforce instead of a lead.

A Salesforce person account syncs to a prospect record that is associated with a business account in Account Engagement. The two records aren’t combined into one view as in Salesforce.

The field mappings remain the same. Contact fields map to prospect fields, and Salesforce account-level fields map to company account fields in Account Engagement. The Contact ID for the Salesforce contact that has become the Person Account appears on the prospect record.

- **[Enable Person Account Syncing](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_person_accounts_enable.htm&release=264.0.0&type=5)**  
    To sync prospects to person accounts instead of leads, enable a setting on the Salesforce connector.
- **[Create a Person Account](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_person_account_reverse_syncing_enable.htm&release=264.0.0&type=5)**  
    If you don’t use leads in Salesforce, or if you want to sync prospects to person accounts instead of leads, set up a person account.
- **[Add Account Engagement Data to Person Account Layouts](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_person_add_to_layouts.htm&release=264.0.0&type=5)**  
    To use person accounts with Account Engagement, add a few components to your person account page layouts.
- **[Add the Send to Account Engagement Button to Person Account Records](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_person_account_send_to_pardot.htm&release=264.0.0&type=5)**  
    The Send to Account Engagement button makes it easy to sync person account records with Account Engagement prospects. After the custom button is created, add it to account page layouts in Salesforce.
- **[Create the Send Account Engagement Email Button for Person Accounts](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_person_account_add_send_email.htm&release=264.0.0&type=5)**  
    The Send Account Engagement Email button makes it easy to email prospects from Salesforce. Create the custom button, and then add it to account page layouts. Don’t add this button if your layout already has the Send Engage Email button.