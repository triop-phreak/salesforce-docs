---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 666ec24cb4c43623688a993bb65dd9c326ded9a2cbe30fbaf36bd92fb1a8f3a4
title: Collateral and Title Management for Repossession
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_repossession_collateral_title.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_repossession_collateral_title.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25fc13c69bf3f1aa80426907dbf045a545c4f09947449b8a0223daa3e67be126
description: See whether a repossessed vehicle is worth recovering, and manage the title documents needed to sell it, all from the Collateral tab.
products:
  - Automotive
release: "264"
---
# Collateral and Title Management for Repossession

See whether a repossessed vehicle is worth recovering, and manage the title documents needed to sell it, all from the Collateral tab.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

The Collateral tab on the Repossession record groups the vehicle's information into cards, which repeat per repossession item.

- **Basic Information card** — asset, VIN, vehicle registration number, make, model, repossession item, and stage; plus derived figures: repossession cost, appraisal value, recovery estimate (appraisal value minus repossession cost), and loan-to-value.
- **Associated Asset Documents card** — documents by name, type, category, status, and created date.
- **Appraisal card** — the vehicle's appraisal value and details. See [Vehicle Appraisal for Repossession in Automotive Cloud](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_vehicle_appraisal.htm&type=5&language=en_US).
- **Repossession Item Cost card** — the itemized recovery costs captured for the vehicle. See [Recovery Cost Tracking for Repossession Items](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_recovery_cost_tracking.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)

Note By default, specialists create title documents and verified title records with the standard record-create experience. Validation is available only when the document validation settings are enabled.

## Document validation

On the Associated Asset Documents card, select **Submit** to save a document without extraction. To verify a title document, optionally with AI-assisted extraction, see [Verify Vehicle Associated Asset Documents for Repossession](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_verify_asset_documents.htm&type=5&language=en_US).