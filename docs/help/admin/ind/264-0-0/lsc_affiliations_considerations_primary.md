---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd64dec8b5b852d30d2078e55c8e3c55ce390ae1fb57e6de3b3ab616987025ab
title: Considerations for Primary Affiliations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_affiliations_considerations_primary.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_affiliations_considerations_primary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58793e83aa06b37dee384daf5de5c8e92bdc2e360ae09628d04683cf28525474
description: Review how the primary flag behaves across an account's affiliations and how primary affiliation changes interact with Data Change Requests.
products:
  - Life Sciences
release: "264"
---
# Considerations for Primary Affiliations

Review how the primary flag behaves across an account's affiliations and how primary affiliation changes interact with Data Change Requests.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## How Primary Affiliations Work

A provider affiliation connects two accounts, such as a Healthcare Professional (HCP) and a Healthcare Organization (HCO). Life Sciences Cloud maintains one primary affiliation to a healthcare organization for each account.

The relationship type determines how a primary affiliation affects the parent organization.

 
| Relationship | Primary Affiliation Behavior |
| --- | --- |
| Healthcare Professional to Healthcare Organization (HCP-HCO) | Setting the affiliation as primary assigns the affiliated HCO as the HCP's parent organization. |
| Healthcare Organization to Healthcare Organization (HCO-HCO) | Setting the affiliation as primary assigns the affiliated HCO as the other HCO's parent organization. |
| Healthcare Professional to Healthcare Professional (HCP-HCP) | The affiliation doesn't update the Parent Organization field and isn't included in the one-primary enforcement. An HCP-HCP affiliation can remain primary alongside a primary HCP-HCO affiliation. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The one-primary restriction applies to the parent organization and not to the affiliated account. The same healthcare organization can therefore be the parent organization for multiple HCPs or HCOs.

## When a Primary Affiliation Changes

When an account has multiple affiliations with healthcare organizations, marking one affiliation as primary clears the Primary field on the account's previous primary affiliation. The affiliated HCO on the new primary affiliation becomes the account's parent organization. The same behavior applies to HCO-HCO relationships.

When you clear the Primary field without selecting another qualifying primary affiliation, the corresponding Parent Organization field is also cleared.

## When Multiple Primary Affiliations Exist

If an account already has multiple primary affiliations with healthcare organizations, Life Sciences Cloud prevents another affiliation from being marked as primary. Resolve the existing primary affiliations before selecting a new one. This limit doesn't apply to HCP-HCP affiliations because their affiliated account is a person rather than an organization.

## Data Change Requests

When the primary flag is cleared on an affiliation as a result of marking another affiliation as primary, the Data Change Request (DCR) approval process isn't started for that change. The DCR approval process is intentionally skipped for primary flag changes made by this automatic update.