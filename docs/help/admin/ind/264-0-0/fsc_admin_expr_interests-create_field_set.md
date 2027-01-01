---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1cf8a1bf54c5c545ab27e38846eb6e945bb5ad3802562d555977975b91e9a2b
title: Create a Field Set for the Expressed Interests Component (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_expr_interests-create_field_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_expr_interests-create_field_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 642624f0e8554beda099b4ccf97af1d6f5d7c7e08f86b53e33b1ef01d208f90f
description: Create the FSC Referrals Expressed Interest field set to use with the Expressed Interest Component.
products:
  - Financial Services
release: "264"
---
# Create a Field Set for the Expressed Interests Component (Managed Package)

Create the FSC Referrals Expressed Interest field set to use with the Expressed Interest Component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From Setup, open **Object Manager** and click **Lead and Referral**.
2. Open **Field Sets** and click **New**.
3. Enter a **Field Set Label**: LBLLabel\_Field\_Set\_Referrals\_Expressed\_Interest.
4. Enter a **Field Set Name**: FSC\_Referrals\_Expressed\_Interest.
5. In **Where is this used?**, provide a description: Client profile’s Referrals tab.
6. Save your changes.
7. Drag the following fields from the object palette to the **In the Field Set** container: **Name**, **Expressed Interest**, **Potential Value**, **Lead Status**, and **Last Modified Date**.
8. Click **Save** on the object palette.