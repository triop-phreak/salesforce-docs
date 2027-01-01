---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6fd51ed80b3a403dcd0a296633eb2bb22a2c8cf8f82c347ef08b7b5ce09b05c0
title: Enablement Coaching Lifecycle
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_enablement_coaching_lifecycle.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_enablement_coaching_lifecycle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c81305c5291c09e79467b99d90f102f40969eb63fe2049513cc1a547a8862a43
description: Coachee's profile settings determine the lifecycle of an enablement coaching event, even when the logged-in user is a coach. Status changes control record sharing, response visibility, edit access, and when an evaluation becomes read-only.
products:
  - Life Sciences
release: "264"
---
# Enablement Coaching Lifecycle

Coachee's profile settings determine the lifecycle of an enablement coaching event, even when the logged-in user is a coach. Status changes control record sharing, response visibility, edit access, and when an evaluation becomes read-only.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Coaching Event Statuses

Each status determines what the coach and coachee can see or do in the enablement coaching event.

 
| Status | Behavior |
| --- | --- |
| Planned | The coach creates the event, selects an assessment definition, and adds a coachee. The coachee can't see the event. |
| Self-Evaluation | When self-evaluation is enabled, the coach and coachee complete independent evaluations. Neither participant sees the other participant's current responses. |
| Evaluation in Progress | The coach completes the evaluation. When self-evaluation is enabled, the coach can review and advance the coaching to the next stage or complete it only after the coachee submits their self-evaluation. The coach can still save their work in the meantime. |
| Feedback Review | When acknowledgement is required, the coach evaluation is locked and available to the coachee for review and acknowledgement. |
| Acknowledged | The coachee has acknowledged the evaluation. At this stage, the evaluation is locked and can't be modified. |
| Completed | The event and evaluation are complete. At this stage, the evaluation is locked and can't be modified. |
| Cancelled | The coach cancelled the event before its lock point. Preserved content is read-only. |

## Lifecycle Variations

The self-evaluation and acknowledgement settings determine which statuses a coaching event moves through.

  
| Self-Evaluation | Acknowledgement | Status Sequence |
| --- | --- | --- |
| Off | Off | Planned → Evaluation in Progress → Completed |
| Off | On | Planned → Evaluation in Progress → Feedback Review → Acknowledged → Completed |
| On | Off | Planned → Self-Evaluation → Evaluation in Progress → Completed |
| On | On | Planned → Self-Evaluation → Evaluation in Progress → Feedback Review → Acknowledged → Completed |

## Evaluation Lock Points

Identify when coachee responses and coach evaluations become read-only during the coaching lifecycle.

- Coachee Responses: Become read-only when the coachee completes the self-evaluation.
- Coach Evaluation (Without Acknowledgement): Locks at Completed.
- Coach Evaluation (With Acknowledgement): Locks at Feedback Review.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note A coach can cancel an event before the coach evaluation locks. After the lock point, all evaluation content becomes read-only.