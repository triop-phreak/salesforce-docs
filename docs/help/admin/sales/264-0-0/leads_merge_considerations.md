---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1fad0ee56c87ebfd25619179e9996b7e49fc14996260abc16e4981d708861204
title: Things to Know About Merging Duplicate Leads
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/leads_merge_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.leads_merge_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ace8756daa740c19e60072a0fe5b338cae07062d4d89bd212a05a484ecb2c95
description: Keep these considerations in mind when you merge duplicate lead records.
products:
  - Sales Cloud
release: "264"
---
# Things to Know About Merging Duplicate Leads

Keep these considerations in mind when you merge duplicate lead records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong>, <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Pro Suite</strong>, and <strong>Developer</strong> Editions with Sales</td></tr></tbody></table>

## Campaigns

When duplicate leads that are members of different campaigns are merged, Salesforce retains the campaign Member Status Updated date for each campaign the merged lead is a member of.

## Sharing Rules

In Professional, Enterprise, Unlimited, Performance, or Developer edition orgs, any sharing rules are applied to the merged lead. Also, any manual sharing from the principal record is applied to the merged lead.

## Related Items, Chatter Feeds, and Attachments

When duplicate records are related to items such as campaigns or activities, Salesforce relates the items to the merged record, with some exceptions. Chatter feeds are retained from the principal record only. Salesforce Files attached in the Chatter feed or Files related list will be retained in the merged record.

## Hidden and Read-Only Fields

Salesforce retains any data in hidden or read-only fields, such as sharing settings, from the principal record. Hidden fields aren’t shown while you merge. A merged record retains the Created By user and Created Date from the oldest record merged, regardless of which record is the principal. The record shows the merge date as the Last Modified By date.

## Non-Principal Leads

The non-principal leads are moved to the Recycle Bin.

## Converted Leads

In Salesforce Classic, you can’t merge a converted lead with other converted leads. You can merge a converted lead with a non-converted lead, as long as the non-converted lead is selected as the principal record. To merge converted leads, use Lightning Experience instead.