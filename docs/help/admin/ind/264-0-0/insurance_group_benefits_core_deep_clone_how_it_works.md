---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52ac614358d7c18a4f4eeb763055e2b612a4ea5bc3667958e3d30cf1f2cf62f6
title: How Deep Clone Works
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_deep_clone_how_it_works.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_deep_clone_how_it_works.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed6149c5612bcf50d5fa5bc95cec098e74891ace4c9c373457ae4c776b67135f
description: Deep Clone copies a group census hierarchy into a target census, and it can re-point member plan references between quote line items and contract group plans in the same operation.
products:
  - Insurance
release: "264"
---
# How Deep Clone Works

Deep Clone copies a group census hierarchy into a target census, and it can re-point member plan references between quote line items and contract group plans in the same operation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

Deep Clone is the operation that copies the full hierarchy under a source group census into a new target group census. Deep Clone runs asynchronously.

## Census hierarchy

Deep Clone copies these records from the source census into the target census:

- Group census members (primary members and dependents)
- Group census member plans
- Group census member plan attributes

All records in the target census are new records. The source census isn't modified.

## Plan reference transformation

Group census member plans carry a reference to either a quote line item (QLI) or a contract group plan (CGP), depending on where the census is in the lifecycle:

- During quoting, member plans reference quote line items.
- During enrollment and contract stages, member plans reference contract group plans.

When you clone across a stage boundary, include a reference mapping in the request to re-stamp these references in the same operation.

| Direction | When to use | What changes |
| --- | --- | --- |
| Forward (quote to contract) | Cloning from a quoting census into an enrollment or contract census | Member plans are re-stamped to reference contract group plans, resolved from the existing quote line item references. |
| Reverse (contract to quote) | Cloning from a contract census into a quoting census | Member plans are re-stamped to reference quote line items, resolved from the existing contract group plan references. |

If you omit the reference mapping, plan references are copied from the source as is.

## Filtering by quote

If the source census has member plans from multiple quotes because the same census was used for more than one quote, include a quote filter to clone only the member plans from the quote you want. If you provide a forward reference mapping without a filter, the service automatically derives the filter from the contract's source quote.

## Target census overrides

Override fields on the target census, such as the name, census type, and contract. When you include both a target contract override and a reference mapping, both must reference the same contract.

## Asynchronous processing

The API returns a request ID immediately. The clone runs per primary member family on separate threads, which supports large censuses with up to 100,000 families. When the operation completes, you receive the notification "Census clone request was completed." If any families fail, the system writes the errors to a CSV file attached to the source census in the Notes and Attachments related list.

## Choose Deep Clone, Field Mapping, or Generate Census

Three APIs work together in the group benefits lifecycle to move or re-point census data. The right one depends on whether you need new records or only a re-point of existing ones.

| API | When to use | Creates records? |
| --- | --- | --- |
| Deep Clone | You need a new census that is a copy of an existing census, with or without plan reference transformation. | Yes. New census and full hierarchy. |
| Field Mapping | The census already exists and you only need to re-point its member plan references to a different quote or contract. | No. Updates existing member plans in place. |
| Generate Census | You need a census built from active insurance policies at a specific effective date, such as a starting point for endorsement or renewal. | Yes. New census from live policies. |

- To get a copy, use Deep Clone.
- To re-point what already exists, use Field Mapping.
- To get a census that reflects what's currently in force, use Generate Census.