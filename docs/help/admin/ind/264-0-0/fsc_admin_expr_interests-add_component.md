---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 752be0577a50ef440f2bf59f7a4de273edaff26b0514923904e7173775d6ee2c
title: Add the Expressed Interests Component to Account Lightning Pages (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_expr_interests-add_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_expr_interests-add_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d2062911d5c313db79525fc8d78500e74cbb523a828238e39d958f84a98940e
description: Add the Expressed Interests Component to Account page layouts to make it available to users.
products:
  - Financial Services
release: "264"
---
# Add the Expressed Interests Component to Account Lightning Pages (Managed Package)

Add the Expressed Interests Component to Account page layouts to make it available to users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. Update an Account Lightning page.
    1. In Lightning App Builder, select a page layout, such as **Banking Individual Page - Two Column**.
    2. Select the **Referrals** tab.
    3. Drag the **Referrals Expressed Interest List - Financial Services Cloud** component onto the page layout. If you like, you can retitle it.
    4. Select the number of records you want to show.
    5. The default field set displayed is **FSC\_Referrals\_Expressed\_Interest**.
    6. Save your changes.
2. Update the Referral Record layout.
    1. From Setup, open **Object Manager** and click **Lead**.
    2. Open **Page Layouts** and click **Lead (Referral) Layout**.
    3. Click **Edit**.
    4. In the Quick Find box in the **Page Layouts** modal, enter Related Account.
    5. Drag the **Related Account** field set to the **Referral Information** section.