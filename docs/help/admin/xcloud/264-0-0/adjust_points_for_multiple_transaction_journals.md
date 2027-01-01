---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5891e00387e23c9234f742ef432364f9090efe2996ff9ee6ef21d111942ed60f
title: Adjust Points for Multiple Transaction Journals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/adjust_points_for_multiple_transaction_journals.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.adjust_points_for_multiple_transaction_journals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ce748a9b62234e70e9bec345c8327b8421fadff9f737e212adfda16aae3f65e
description: You can manually adjust points for multiple transaction journals for loyalty program members in real time.
products:
  - Loyalty Management
release: "264"
---
# Adjust Points for Multiple Transaction Journals

You can manually adjust points for multiple transaction journals for loyalty program members in real time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions that have Loyalty Management enabled.</td></tr></tbody></table>

When you adjust points for a transaction journal to debit points from the associated member, the member's points balance is updated in real time. When you adjust to credit points, points are credited in real time but the points balance can be updated in these ways:

 
| Scenario | Action |
| --- | --- |
| Qualifying points are credited. | Run the Credit Qualifying Points to Members Data Processing Engine definition. |
| The Salesforce org has real-time nonqualifying points balance update turned on and nonqualifying points are credited. | The points automatically credit to the associated member's points balance as soon as you make the adjustment. |
| The Salesforce org credits nonqualifying points in batches and nonqualifying points are credited. | Run the Credit Non-Qualifying Points to Members Data Processing Engine definition must be run. |

1. From the Loyalty Management App navigation menu, click **Transaction Journals**.
2. Select the transaction journals that you want to adjust points for.
3. Click **Adjust Points**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)
    
    Note To view the Adjust Points quick action, ensure that the Journal Type record named Manual Points Adjustment is available in the org.
4. Select the **Points Type**.
5. If the currency selected in the Points Type field uses the Activity with Mixed Subcurrencies expiration model, select a **Subtype**.
6. From Adjustment, add or remove points:
    - To add points, click +.
    - To remove points, click \-.
7. To adjust points, enter a value.
8. Associate the adjustment with a promotion.
    
    The promotion is recorded on the resulting ledger entry and transaction journal for attribution; it doesn’t change the number of points credited or debited.
9. If fixed-type non-qualifying points are adjusted, enter the expiration date.
    
    If you specify an expiration date, the system overwrites the expiration date that's automatically calculated based on the currency's expiration period.
10. To adjust points for a different tier group, click **Add Adjustment**.
11. Select the category for adjusting the points.
    
    The default categories are Service Recovery and Resolve Disputed Points. But you can add new values to the category for adjusting the points.
12. Enter comments for the adjustment, if any.
13. Click **Adjust**.