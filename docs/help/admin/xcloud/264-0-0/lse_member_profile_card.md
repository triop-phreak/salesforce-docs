---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1fa20258d6a777d0363437fe5bf37d80da1bc054e60d17ea9215a236c52c156d
title: Member Profile Card
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/lse_member_profile_card.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.lse_member_profile_card.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60b47c9e1e3c5fb7a15769ac692b717cb2037090f1a9f3164b9da81251ca4800
description: Customer service representatives can view a loyalty program member’s basic information in the Member Profile card. A member is an individual represented by a contact in your organization.
products:
  - Loyalty Management
release: "264"
---
# Member Profile Card

Customer service representatives can view a loyalty program member’s basic information in the Member Profile card. A member is an individual represented by a contact in your organization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Developer</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Orgs that have the B2C - Loyalty Management Plus or the Loyalty Management - Advanced license enabled</td></tr></tbody></table>

The Member Profile card is built using OmniStudio and includes these details:

- Member’s name
- Member’s membership Number
- Member’s program membership status
- Member’s date of joining the loyalty program
- Member’s primary tier
- Member’s points balance for one currency
- Name of the loyalty program

If a member belongs to more than one tier group, the primary tier group or the tier group selected by the member is shown. The points shown on the card can be points for qualifying or non-qualifying currency.

To customize a Member Profile card, you must clone the card in OmniStudio, and then modify the card for custom content. If the Member Profile card is missing from your service console, go to Lightning App Builder and add the Member Profile flexcard to the page layout.

To view the member’s details on the card, users need View access on these objects:

- Account
- Contact
- Loyalty Program
- Loyalty Program Currency
- Loyalty Tier Group
- Loyalty Tier
- Loyalty Program Member
- Loyalty Member Currency
- Loyalty Member Tier