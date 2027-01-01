---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0df446c76177dd030d227a2cea0c542182ea9e203e49eff26586c2736bf52ab1
title: Adjust Points for a Transaction Journal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/adjust_points_for_a_transaction_journal.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.adjust_points_for_a_transaction_journal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb8a1c70f6f665048688cf5b4e4e1ce0ed8420446af66a6437dd24f5a60b1cf4
description: Use Adjust Points to manually adjust a member's credited or debited points. The system makes these adjustments in real time.
products:
  - Loyalty Management
release: "264"
---
# Adjust Points for a Transaction Journal

Use Adjust Points to manually adjust a member's credited or debited points. The system makes these adjustments in real time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions that have Loyalty Management enabled.</td></tr></tbody></table>

When you adjust points for multiple transaction journals to debit points from associated members, the system updates the members' points balance in real time. When you adjust to credit points, points are credited in real time but the points balance can be updated in these ways.

 
| Scenario | Action |
| --- | --- |
| Qualifying points are credited. | Run the Credit Qualifying Points to Members Data Processing Engine definition. |
| The org has real-time non-qualifying points balance update enable, and non-qualifying points are credited. | The points automatically credit to the associated members' points balance as soon as you make the adjustment. |
| The org credits non-qualifying points in batches. | Run the Credit Non-Qualifying Points to Members Data Processing Engine definition. |

1. From the Loyalty Management app, select a loyalty program.
2. On the Setup tab, click **Transaction Journals**.
3. Select the transaction journal that you want to adjust the points for.
4. Click **Adjust Points**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)
    
    Note To view the Adjust Points quick action, ensure that the Journal Type record named Manual Points Adjustment is available in the org.
5. For Points Type, select **Points**.
6. If the currency selected in the Points Type field uses the Activity with Mixed Subcurrencies expiration model, select a **Subtype**.
7. From Adjustment, add or remove points:
    - To add points, click +.
    - To remove points, click \-.
8. To adjust the points, enter a value.
9. Associate the adjustment with a promotion.
    
    The promotion is recorded on the resulting ledger entry and transaction journal for attribution; it doesn’t change the number of points credited or debited.
10. If fixed-type non-qualifying points are adjusted, enter the expiration date.
    
    If you specify an expiration date, the system overwrites the expiration date that's automatically calculated based on the currency's expiration period.
11. To adjust points for a different tier group, click **Add Adjustment**.
12. Select the category for adjusting the points.
    
    The default categories are Service Recovery and Resolve Disputed Points. But you can add new values to the category for adjusting the points.
13. Enter comments for the adjustment, if any.
14. Click **Adjust**.