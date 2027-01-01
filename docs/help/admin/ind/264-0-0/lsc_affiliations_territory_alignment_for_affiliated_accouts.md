---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 891d328bd4fda2557779e8cee87e4119f0a1193d812f5695b4e83f08cc525b84
title: Territory Alignment for Affiliated Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_affiliations_territory_alignment_for_affiliated_accouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_affiliations_territory_alignment_for_affiliated_accouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c318f56a14d946443981b20c0f10d4c16e13ef71e2d951183b9ddb4b0fb74f3b
description: A user's territory determines which accounts they can view and manage. With territory alignment for affiliations, users can manually align an affiliated account from outside their territory to their current one.
products:
  - Life Sciences
release: "264"
---
# Territory Alignment for Affiliated Accounts

A user's territory determines which accounts they can view and manage. With territory alignment for affiliations, users can manually align an affiliated account from outside their territory to their current one.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

To enable this functionality, select **Enable users to search for accounts outside the user’s territory** in Account Search Preferences of Account Management. See [Customize Account Search Preferences](https://help.salesforce.com/s/articleView?id=ind.lsc_account_search_customize_account_search_preferences.htm&release=264.0.0&type=5 "Customize the appearance and behavior of account search options available to users by configuring settings in the Admin Console. You can do this at the org and profile level.").

From the Salesforce mobile app's Affiliations view, an account outside a user's current territory is identifiable by the absence of an edit action next to its name. Tapping this account record shows a window with an Align option. Selecting this option aligns the affiliated account with the user's current territory.

## How Parent and Child Territories Access Accounts

A user has access only to accounts that are aligned to the same territory as the user. Account alignments don't inherit between parent and child territories.

- If an account is aligned to a parent territory, it's not available on its child territories.
- If an account is aligned to a child territory, it's not available on the parent territory.

To access an account from a different territory level, manually align the account to your territory.