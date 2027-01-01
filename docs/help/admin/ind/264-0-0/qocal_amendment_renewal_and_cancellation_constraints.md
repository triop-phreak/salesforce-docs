---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd7f1ecc7bbdeb8f7d41682056510475f72f68e1123a1fe188a4fb2a5a9739c5
title: Amendment, Renewal, and Cancellation Constraints
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_amendment_renewal_and_cancellation_constraints.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_amendment_renewal_and_cancellation_constraints.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3d583a8394065fd274302568415cbf0b182a470c0b97e25b4f61ec0d035ef99
description: Understand system limitations, validation errors, and recommended approaches when amending, renewing, or canceling assets.
products:
  - Revenue Cloud
release: "264"
---
# Amendment, Renewal, and Cancellation Constraints

Understand system limitations, validation errors, and recommended approaches when amending, renewing, or canceling assets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

## Known Limitations and Expected Behavior

   
| Scenario | Expected Behavior | Reason | Recommended Approach |
| --- | --- | --- | --- |
| Multiple Pending Future Renewals | Renewal is prevented for assets that already have a completed or in-progress renewal. | Only one pending future-dated renewal is permitted per asset. While a future-dated renewal Asset Action or Asset State Period exists, subsequent multi-term renewals are blocked and can't be bypassed through configuration. | Wait until the pending renewal term starts, when the current date is on or after the renewal start date, or roll back the unstarted future renewal transaction before creating a new renewal. |
| Renewing Before Initial Term Begins | A renewal term's start date must be on or after the asset's Lifecycle Start Date; renewals with earlier start dates are blocked. | Chronological lifecycle boundaries are enforced by blocking renewals with a start date earlier than the asset's initial Lifecycle Start Date, and by preventing future-dated contracts from being amended or renewed with an Order Start Date prior to th | Set the Renewal Term Start Date on or after the asset's current Lifecycle End Date, or at minimum on or after the Lifecycle Start Date. For future-dated contracts, align the Order and Quote Start Dates with the contract start date. |
| Consolidated Renewals with Overlapping Terms | Billing schedules are generated independently for each asset's full term, resulting in double billing for the overlapping days. | Overlapping contract dates aren't automatically merged or reconciled during a consolidated renewal. | Amend the first asset's end date to remove the overlap before running the consolidated renewal. If duplicate charges have already been generated, contact Salesforce Customer Support. |
| Add Assets with Past Quote Start Date | When adding assets, the transaction effective date must be the current date or a future date; backdated dates are rejected. | The Add Assets modal inherits the parent quote's Start Date, while standard Amend, Renew, and Cancel transactions require the current date or a future date as the effective date. | Update the quote's Start Date to the current date or a future date before clicking **Add Assets**. |
| Backdated Amendments, Renewals & Swaps | Renewal dates must align with existing asset period boundaries, and Start and End Dates on ramped swap or amend lines are locked to preserve segment schedule integrity. | Standard Amend, Renew, and Cancel transactions and order activation require the current date or a future effective date. Past-dated changes are blocked if a future-dated cancellation exists or on ramped quote lines. Only expired asset renewals allow a post-expiry start date. | Execute changes effective on the current date or a future date. To undo an unstarted future transaction, use Transaction Rollback instead of backdating. |
| Canceling a Future-Dated Renewal Asset | An asset cancellation is blocked if the effective date precedes the renewal asset's Lifecycle Start Date. | Cancellations can't take effect before an asset's Lifecycle Start Date. | Run Transaction Rollback on the asset to reverse the unstarted future renewal. This option applies to eligible non-ramp, non-usage assets created in Winter '26 or later. |
| Early Renewal of Ramped Assets & Schedules | Ramped assets require the Create a Ramp Schedule action to initialize ramp segments, lock Start and End Dates during Edit Ramp Schedule, and block early renewals on active ramped bundles. | Early renewal of ramped assets requires **Create a Ramp Schedule** to be enabled on the renewal quote and requires all child products in a ramped bundle to be term-defined, with no one-time or evergreen children. The Start and End Dates on the resulting ramp schedule are locked. | Use **Create a Ramp Schedule** on the renewal quote, ensure all ramped bundle child products are term-defined, and modify quantities or pricing within the existing segment dates. |
| Currency or Price Book Changes | The Currency field is locked on renewal Opportunities and Quotes to preserve currency consistency with the source asset. | Amendments and renewals inherit the exact Price Book and Currency of the initial sale, locking the Currency field to preserve consistency across the asset lifecycle. | Cancel the existing asset effective at the end of its current term, and create a new quote and order in the target currency and price book. |
| Discounts Not Carried Forward and Price-Only Edits | Initial percentage discounts don't carry over automatically to renewals, AssetStatePeriod.Discount is read-only, and upward price-only edits on ramp segments display as negative discount percentages. | Amend, Renew, and Cancel transactions inherit net pricing from the Asset State Period and Asset Action Source rather than re-applying initial quote line discount percentages. Because the AssetStatePeriod.Discount field is system-managed and can't be mapped, standard delta lines on ramps don't support flat, price-only discount adjustments. | Set Pricing Source to Last Transaction to retain negotiated net rates, or apply a supported Price Amendment, such as Discount Percent, Discount Amount, Sales Price, or Unit Price, on non-ramped assets. |

## Troubleshoot Duplicate Asset Renewal Errors

Diagnose and resolve errors when an asset renewal fails because the asset already has a pending future renewal.

If a renewal fails in the Managed Asset Viewer, the Create Renewal Quote flow, or the initiateRenewal API with an error indicating the asset is already renewed, complete these steps.

- Check Asset Actions for a pending future renewal.
    - Open the Asset record, go to the Related tab, and select Asset Actions.
    - Locate any record where Category is set to Renew and the ActionDate, or the corresponding Asset State Period Start Date, is in the future. If a record exists, the asset already has a pending renewal for its next term and can't accept a second future-dated renewal.
- Verify date alignment.
    - Confirm that the requested Renewal Term Start Date is on or after the asset's current Lifecycle End Date and on or after Lifecycle Start Date. If you're renewing into an existing quote, confirm that the target quote's Start Date is set to the current date or a future date.
- Wait for the start date or roll back the renewal.
    - If the pending renewal is valid, wait until its start date passes before renewing for a subsequent term. If the pending renewal was created in error and hasn't started yet, run Transaction Rollback on the asset before reinitiating the renewal.