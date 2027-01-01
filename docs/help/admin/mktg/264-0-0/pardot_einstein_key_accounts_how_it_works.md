---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e54209bcf6cde869973800608ccda37fd0103b8f706d5d42e291059858ace3fe
title: How It Works
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_einstein_key_accounts_how_it_works.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_einstein_key_accounts_how_it_works.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0c162c255cf66ef929c308206c353b87a6ff21a091f7fecefb705f9a347102c
description: "Einstein Key Accounts Identification handles the selection phase of your account-based marketing efforts by offering two values: a tier ranking and key factors."
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# How It Works

Einstein Key Accounts Identification handles the selection phase of your account-based marketing efforts by offering two values: a tier ranking and key factors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Account Engagement <strong>Advanced</strong> and <strong>Premium</strong> Editions</span> with Salesforce <strong>Enterprise</strong>, <strong>Performance</strong>, or <strong>Unlimited</strong> Edition</td></tr></tbody></table>

## Building Your Model

To build your model, we start with historical data about your accounts and when an associated opportunity was created. Einstein looks for patterns among your accounts’ engagement data and related objects to identify attributes, or key factors that are most impactful on a successful outcome.

We also use data from our company enrichment repository to fill in gaps where your account records are missing information, such as company size or industry. The repository is populated with publicly available information from websites, including company sites. We combine this data with yours to optimize the types of relationships the model can identify.

## Displaying Results

The Einstein Key Accounts card appears on an account record and contains a few important pieces of information. When the model identifies correlations among your accounts and their predicted outcomes, the card is updated.

![Einstein Key Accounts card shows Tier B highlighted as 1. Item 2 reads 1.4x More Likely to Convert. Item 3 is two factor items including Industry and account type.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_ekai_hovercard.png)

Account Tier

An account’s tier ranking (1) is based on the uplift value determined by your data and custom model only. That is, tier sizes and criteria aren’t standard, and vary from org to org. In addition, the model continues to learn from new data, so tier ranking and uplift value can change over time.

A tier can be A, B, C, or D, where A indicates the highest likelihood of success.

To use the account tier field as a filter in your automation rules, dynamic lists, and engagement programs, an admin must first configure it as a custom field in Account Engagement.

Uplift Value

The number value (2) is called an uplift value. This value is assigned per tier and suggests the account’s likelihood of conversion. In Einstein Key Accounts Identification, conversion is based on whether an opportunity is created on an account within the next 6 months.

The uplift value compares the chances of conversion between an account in the given tier versus a randomly selected one. An uplift value that’s greater than 1 tells you that it’s more likely to convert an account in the given tier than a random account. A value of less than 1 indicates that the accounts in the tier are less likely to convert compared to others.

Contribution Factors

A robust model can provide up to four contribution factors (3). In most cases, at least one contribution factor appears on the card. When the area is blank, the model hasn’t yet identified a key factor that influences conversion more significantly than any others.

Data Requirements and Usage

Einstein Key Accounts Identification requires positive and negative account data. For best results, we recommend that you have at least 200 accounts with won opportunities and 200 accounts with lost opportunities from the last 2 years.

The Einstein Key Accounts Identification model scans for signals on fields from objects such as the ones listed here.

- Account
- Contact
- Currency Type
- Event
- Lead
- Opportunity
- Opportunity Contact Role
- Opportunity Line Item
- Prospects
- Visitor Activities
- Pricebook Entry
- Task