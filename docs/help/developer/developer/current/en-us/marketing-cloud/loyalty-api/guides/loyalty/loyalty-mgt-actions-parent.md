---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4e171c504ec2faadedc16ccf0ba616779289ac52bf30eed2a8d05ee54aaceae4
title: Loyalty Management Standard Invocable Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/loyalty-mgt-actions-parent.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-mgt-actions-parent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9c4a94e3ee4a69fe146fbf8b4d6baf8348c83a9e158f0b8ddef102b2b148cddf
products:
  - Loyalty Management
---

# Loyalty Management Standard Invocable Actions

Create and manage loyalty programs for your organization using invocable actions. Use tier groups to group members and change member tier based on their loyalty points, assign and process benefits based on their tier, manage loyalty points for a member, issue voucher for a member, and cancel redemption transactions for a member for Loyalty Management. For more information on standard invocable actions, see **[REST API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_actions_invocable_standard.htm)** and **[Actions Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_action.meta/api_action/actions_intro.htm)**.

-   **[Adjust Points](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-actions-adjust-points.md)**  


    Adjust loyalty points for a specified program member or journal transaction.

-   **[Assign Member Tier Benefits](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-actions-assign-member-tier-benefits.md)**  


    Assign benefits to a loyalty program members based on their member’s tier for benefits that are associated with a Benefit Action.

-   **[Accrual Cancellation](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-actions-cancel-accrual.md)**  


    Cancel a specific set of accrual transactions.

-   **[Credit Points](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-actions-credit-points.md)**  


    Credit loyalty points to a specified loyalty program member’s balance.

-   **[Change Tier](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-actions-change-tier.md)**  


    Change the tier for a specified loyalty program member.

-   **[Change All Tiers or None](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-actions-change-tier-with-no-partial-success.md)**  


    Change tier for a specified loyalty program member only when all the input parameters meet the criteria.

-   **[Debit Points](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-actions-debit-points.md)**  


    Debit loyalty points from a specified loyalty program member’s balance. You can debit loyalty points to redeem for a service or upgrade the member to a higher tier.

-   **[Generate Referral Code](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-actions-generate-referral-code.md)**  


    Generate a referral code for a loyalty program member.

-   **[Get Member's Active Segments](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-actions-get-member-active-segments.md)**  


    Retrieve active Data Cloud market segments that a loyalty program member is a part of.

-   **[Get Points Balance](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-actions-get-points-balance.md)**  


    Retrieve the loyalty points balance for a specified loyalty program member.

-   **[Get Loyalty Promotions Based on Member's Data Cloud](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-actions-get-loyalty-promotion-cdp.md)**  


    Retrieve the promotions that are eligible for a member based on their market segment.

-   **[Get Promotions Based on Transaction Journal](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-actions-get-loyalty-promotion.md)**  


    Retrieve active promotions that are eligible for a transaction journal. The action can process accrual or redemption transactions.

-   **[Get Tier](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-actions-get-tier.md)**  


    Retrieve the current tier for a specified loyalty program member.

-   **[Issue Voucher Action](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-actions-issue-voucher.md)**  


    Issue a voucher for a member or contact.

-   **[Map Traceable Points for Redemption Transactions Action](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/actions-obj-process-traceability-records.md)**  


    Maps Debit type loyalty ledgers to Credit type loyalty ledgers for loyalty ledger traceability records that are pending.

-   **[Merge Memberships Action](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-actions-merge-memberships.md)**  


    Merges two active loyalty program member records that belong to the same loyalty program. Out of the two memberships, one is source membership and the other is the target membership. After the merge is complete, the status of the source membership is changed to Merged and the status of the target membership remains active.

-   **[Process Member Benefit](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-actions-process-member-benefits.md)**  


    Process the benefit action associated with the benefit that is assigned to a loyalty program member.

-   **[Redemption Cancellation](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-actions-cancel-redemption.md)**  


    Revert a specific set of redemption transactions.

-   **[Reinstate Points Action](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/invocable-actions/actions-obj-reinstate-points.md)**  


    Restore expired points to a loyalty program member's balance.

-   **[Run Program Process for Transaction Journal](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-actions-run-program-process-for-transaction-journal.md)**  


    Run active loyalty program processes for pending Accrual or Redemption type transaction journals.

-   **[Transfer Member Points to Groups](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-actions-transfer-member-points-to-groups-action.md)**  


    Transfers Individual or Corporate type members’ points contributions to the members’ associated groups.

-   **[Transfer Points](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-actions-transfer-points.md)**  


    Transfers points from a source loyalty program member to a target loyalty program member, or to a group that the member is a part of.

-   **[Unmerge Memberships Action](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-actions-unmerge-memberships.md)**  


    Unmerges loyalty program member records have a Merged status. The action unmerges memberships that are in the Merged status from the membership that it was previously merged with. After the unmerge is complete, the status of the Loyalty Program Member Merge record that was created during the merge is changed to Unmerged. The members are reassigned to the tier that was assigned to them before the merge. They are also credited with the points and transferred the vouchers they had before the membership was merged.

-   **[Update Member Progress for Cumulative Promotion](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-actions-update-loyalty-promotion-cumulative.md)**  


    Update the progress made by a loyalty program member towards attaining a Cumulative type promotion. The action creates a Loyalty Program Member Promotion record if the promotion isn't associated with the member.


