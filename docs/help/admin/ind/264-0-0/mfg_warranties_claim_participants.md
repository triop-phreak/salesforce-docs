---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0adfd5cf4f323f3aa2ac0596a006fef2b9bce890d2720f5005e18aa7723dc39f
title: Claim Participant Fields in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_warranties_claim_participants.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_claim_participants.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c3f0ebe3a3189d3d5d24b301c7500efe57af1233377af26890bdae3728fef539
description: Associate multiple stakeholders with a warranty claim using Claim Participant records, for example, a dealer representative, an end customer, and a service technician. By capturing information about the stakeholders related to a warranty claim, warranty claim adjudicators can easily contact them to solicit additional information or request clarification. Review the fields available on the Claim Participant record.
products:
  - Manufacturing
release: "264"
---
# Claim Participant Fields in Manufacturing Cloud

Associate multiple stakeholders with a warranty claim using Claim Participant records, for example, a dealer representative, an end customer, and a service technician. By capturing information about the stakeholders related to a warranty claim, warranty claim adjudicators can easily contact them to solicit additional information or request clarification. Review the fields available on the Claim Participant record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

To determine the level of access of each persona to different fields, customize the Claim Participant record page layout and field-level security settings.

  
| Field | Description | Usage |
| --- | --- | --- |
| Claim | The claim in which this participant has one or more roles. | Specified by partners or claim adjudicators. |
| Name | An auto-generated number that’s assigned to this record. | Auto-populated by Salesforce. |
| Participating Account | The account of the claim participant. | Specified by partners or claim adjudicators. |
| Participating Contact | The contact of the claim participant. | Specified by partners or claim adjudicators. |
| Role | The roles that the claim participant can have in the claim. For example, dealer representative, end customer, and service technician. | Specified by partners or claim adjudicators. |

![A Claim Participant record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/claim_participant.png)