---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0584970bbec03d6a86b7d06f463a2658bf2ac8cb5907b7efc51fc820cace2a69
title: Campaign Member Task Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/campaigns_managemembers.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.campaigns_managemembers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 843372dc50cf9595ef6e6f9bc0fed7cb265aa629856b87f922e888c22ceadd36
description: Use the Manage Members page to search for, add, or edit multiple leads and contacts. To add members one at a time, go to a member’s contact or lead detail page. With the Data Import Wizard, you can add up to 50,000 leads, contacts, or person accounts at a time to a campaign. You can also use the Data Import Wizard to update the statuses of up to 50,000 campaign members at a time.
products:
  - Sales Cloud
release: "264"
---
# Campaign Member Task Overview

Use the Manage Members page to search for, add, or edit multiple leads and contacts. To add members one at a time, go to a member’s contact or lead detail page. With the Data Import Wizard, you can add up to 50,000 leads, contacts, or person accounts at a time to a campaign. You can also use the Data Import Wizard to update the statuses of up to 50,000 campaign members at a time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Adding Campaign Members

You can [add new members to a campaign](https://help.salesforce.com/s/articleView?id=sales.faq_campaigns_how_can_i_add_contacts.htm&release=264.0.0&type=5 "Your company’s campaigns typically target existing customers (contacts) and prospective customers (leads). You can associate contacts and leads with campaigns as campaign members."):

- Individually from the Campaign History related list on a contact, lead, or person account detail page
- By searching for contacts and leads from the [Manage Members page](https://help.salesforce.com/s/articleView?id=sales.campaigns_members_using.htm&release=264.0.0&type=5 "Learn how to add campaign members from the Manage Members page.")
- [From a campaign, contact, person account, or lead report](https://help.salesforce.com/s/articleView?id=sales.campaigns_reportwizard.htm&release=264.0.0&type=5 "Adding members to a campaign is quick and easy when you add them from your lead, contact, and person account tabular, summary, and matrix reports.")
- [From a list view of existing contacts or leads](https://help.salesforce.com/s/articleView?id=sales.campaigns_listwizard.htm&release=264.0.0&type=5 "Save time by adding up to 200 members to a campaign at once from your lead or contact list views. Or update the member status for members already associated with the campaign.")
- [From a CSV import file of existing leads](https://help.salesforce.com/s/articleView?id=sales.campaigns_import_leads_existing.htm&release=264.0.0&type=5 "To add multiple leads as members of a campaign, launch the Data Import Wizard from the campaign detail page.")
- [From a CSV import file of existing contacts](https://help.salesforce.com/s/articleView?id=sales.campaigns_import_contacts_existing.htm&release=264.0.0&type=5 "To add multiple contacts as members of a campaign, launch the Data Import Wizard from the campaign detail page.")
- [From a CSV import file of existing person accounts](https://help.salesforce.com/s/articleView?id=sales.campaigns_import_person_accounts_existing.htm&release=264.0.0&type=5 "To add multiple person accounts as members of a campaign, launch the Data Import Wizard from the campaign detail page.")
- [From a CSV import file of new leads](https://help.salesforce.com/s/articleView?id=sales.lead_import_wizard.htm&release=264.0.0&type=5 "To add multiple leads as members of a campaign, launch the Data Import Wizard from the campaign detail page.")
- [From a CSV import file of new contacts](https://help.salesforce.com/s/articleView?id=sales.campaigns_import_contacts_new.htm&release=264.0.0&type=5 "With a single import file, you can create multiple contacts at once and make them members of a campaign.")

## Editing Campaign Members

You can edit the details of existing campaign members:

- Campaign History related list on a contact, lead, or person account detail page
- [From the Campaign Members related list](https://help.salesforce.com/s/articleView?id=sales.campaigns_members.htm&release=264.0.0&type=5 "Manage campaign members directly from a campaign detail page.") on a campaign detail page
- [From the Manage Members page](https://help.salesforce.com/s/articleView?id=sales.campaigns_members_editing.htm&release=264.0.0&type=5 "Follow these steps to update the campaign member status, edit campaign member details, and remove campaign members from the Manage Members page.")

## Updating the Status of Existing Campaign Members

You can update the status of existing campaign members:

- From the Campaign History related list on a contact, lead, or person account detail page
- [From the Manage Members page](https://help.salesforce.com/s/articleView?id=sales.campaigns_members_editing.htm&release=264.0.0&type=5 "Follow these steps to update the campaign member status, edit campaign member details, and remove campaign members from the Manage Members page.")
- [From a campaign, contact, person account, or lead report](https://help.salesforce.com/s/articleView?id=sales.campaigns_reportwizard.htm&release=264.0.0&type=5 "Adding members to a campaign is quick and easy when you add them from your lead, contact, and person account tabular, summary, and matrix reports.")
- [From a CSV import file of existing members](https://help.salesforce.com/s/articleView?id=sales.campaign_update_wizard.htm&release=264.0.0&type=5 "To add or update many campaign members at one time, open the Data Import Wizard from the campaign detail page.")

## Removing Campaign Members

You can remove members of a campaign:

- From the Campaign History related list on a contact, lead, or person account detail page
- [From the Campaign Members related list](https://help.salesforce.com/s/articleView?id=sales.campaigns_members.htm&release=264.0.0&type=5 "Manage campaign members directly from a campaign detail page.") on a campaign detail page
- [From the Manage Members page](https://help.salesforce.com/s/articleView?id=sales.campaigns_members_editing.htm&release=264.0.0&type=5 "Follow these steps to update the campaign member status, edit campaign member details, and remove campaign members from the Manage Members page.")

## Example Uses

- Create follow-up campaigns—Search for a custom list view of contacts or leads that is restricted to an earlier campaign and a certain member status, such as “Attended”. Then add items from the generated list to a follow-up campaign. See [Add Multiple Members to a Campaign from a List View](https://help.salesforce.com/s/articleView?id=sales.campaigns_listwizard.htm&release=264.0.0&type=5 "Save time by adding up to 200 members to a campaign at once from your lead or contact list views. Or update the member status for members already associated with the campaign.").
- Leverage reporting functionality—Customize a standard report or build a new custom report that returns a list of contacts, person account, or leads that you want to target. With the click of a button, you can add the entire list to a campaign. See [Add Campaign Members from Standard and Custom Reports](https://help.salesforce.com/s/articleView?id=sales.campaigns_reportwizard.htm&release=264.0.0&type=5 "Adding members to a campaign is quick and easy when you add them from your lead, contact, and person account tabular, summary, and matrix reports.").