---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98c8162e12fb88dc840b2b79e16fe42d557fbe3d96c27b1c59bb41aabb0366fa
title: Agent Topics for Promotion and Offer Briefs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/offers_agent_topic_promotion_offer_brief.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.offers_agent_topic_promotion_offer_brief.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d851c19d5b36bac0f67e537880f7576bbd919c4b7e8d2a9939b63557b68ac999
description: "Use the Brief Preview, Offer Management: Brief Generation, and Offer Save topics to draft and edit briefs, preview promotions and offers, and create offers from approved previews."
products:
  - Marketing
release: "264"
---
# Agent Topics for Promotion and Offer Briefs

Use the Brief Preview, Offer Management: Brief Generation, and Offer Save topics to draft and edit briefs, preview promotions and offers, and create offers from approved previews.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Agentforce, Real-Time Offer Management, and Data Cloud.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/images/icon_important.png)

Important Before using these topics, confirm that Agentforce is enabled in your org and that you have access to the Marketing standalone app and the Brief entity. In Agent Builder, add the Brief Preview, Offer Management: Brief Generation, and Offer Save topics to the agent. To create promotions, also add the Promotion With Buy X Rule and Promotion With Spend X Rule topics. The agent can recognize the example utterances and run the appropriate actions only after you add the topics.

## Agent Topic: Brief Preview

From an existing Brief record, this topic drafts one complete, non-persisted promotion or offer preview. It doesn't create or save a brief, promotion, or offer. Use this topic for a complete preview, not to edit an individual heading, message body, or call to action.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">OfferMgmt__PromotionPreviewTopic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Supported Agent Types</td><td class="slds-cell-wrap" style="vertical-align:top;">Employee, Agentforce Employee Agent</td></tr></tbody></table>

The topic includes these actions.

Generate Promotion Preview from Brief

Generates a promotion preview that includes duration, audience, eligibility and rewarding rules, limits, and a success metric. The active record must be a brief with the usage type Promotion.

Generate Offer Preview from Brief

Generates an offer preview that includes offer-level fields and Email and SMS content. The preview can use a linked promotion or promotion brief as a source. The active record must be a brief with the usage type Offer.

The agent uses the wording of the request to select an action and uses the brief's usage type when the request doesn't indicate whether to draft a promotion or an offer.

Example utterances include:

- Draft a promotion from this brief.
- Outline a promotion based on this brief.
- Show me a promotion summary for this brief.
- Draft an offer preview from this brief.
- Outline offer treatments for this brief.
- Show me email and SMS offer copy for this brief.

## Agent Topic: Offer Management: Brief Generation

This topic creates, drafts, edits, and saves promotion and offer brief documents. It doesn't generate previews or create promotion or offer records.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">OfferMgmt__PromotionBriefGeneration</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Supported Agent Types</td><td class="slds-cell-wrap" style="vertical-align:top;">Employee, Agentforce Employee Agent</td></tr></tbody></table>

The topic includes these actions.

Generate Promotion Brief

Generates a promotion brief from a campaign objective.

Generate Offer Brief

Generates an offer brief with content for each channel. The action can use a promotion or promotion brief as a source.

Save Promotion Brief

Saves a brief with the usage type Promotion.

Save Offer Brief

Saves a brief with the usage type Offer and links it to its source promotion brief.

Get Promotion Context

Gets the name, description, start and end dates, and objective from a promotion.

Search Promotions by Name

Finds promotions by name.

Search Promotion Briefs by Name

Finds promotion briefs by name.

Edit Brief

Reads an existing promotion or offer brief and proposes revised content for you to review, based on a change that you describe in natural language. It doesn't save the changes. If details are missing, the agent asks you for them.

Update Brief

Saves the proposed changes to the brief's name, description, and additional notes after you review them. It keeps the brief's usage type and every field that you didn't change. To run this action, click **Update Brief** on the proposed changes, or say "update the brief".

Identify Business Unit, Query Records, and Update Record Fields

Identifies or verifies a business unit, queries records, and updates record fields.

Example utterances include:

- Create a promotion brief.
- Draft a promotion brief for our holiday promotion.
- Save this promotion brief.
- Create an offer brief.
- Draft an offer brief for our summer back-to-school promotion.
- Create an offer brief based on the Holiday Q4 promotion brief.
- Save this offer brief.
- Update this brief; give 10% off instead of 20%.
- Update this brief; change it to Buy 3 shoes get 1 free.
- Update this brief; to target "First year - College students".

## Agent Topic: Offer Save

From an offer brief with an approved in-memory preview, this topic creates an offer and one offer treatment for each channel. It links the records to the source brief. The active record must be a brief with the usage type Offer. The topic doesn't regenerate content, generate another preview, or save a brief.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">OfferMgmt__OfferSaveTopic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Supported Agent Types</td><td class="slds-cell-wrap" style="vertical-align:top;">Employee, Agentforce Employee Agent</td></tr></tbody></table>

The Create Offer from Brief action creates the offer and its treatments from the preview. It uses the brief ID, an optional promotion ID, the channel, heading, message body, and call to action for each treatment, and the offer's start and end date and time.

Example utterances include:

- Save the offer for this brief.
- Commit the offer preview to records.
- Persist the offer and treatments for this brief.