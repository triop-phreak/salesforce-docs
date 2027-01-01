---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ad99a6c0e4799ee803b649a35715117bb9f63e92d632d062fff6b96adffdfde
title: Vehicle Appraisal for Repossession in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_repossession_vehicle_appraisal.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_repossession_vehicle_appraisal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06fd53f1cef5d8e9655aba848b6efc34afc7c4cbd4033a8482cb2efb665f9160
description: Determine the current market value of a vehicle being considered for recovery with a guided valuation wizard. Specialists can then decide whether pursuing recovery is economically viable.
products:
  - Automotive
release: "264"
---
# Vehicle Appraisal for Repossession in Automotive Cloud

Determine the current market value of a vehicle being considered for recovery with a guided valuation wizard. Specialists can then decide whether pursuing recovery is economically viable.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

Vehicle appraisal for repossession reuses the Appraisal Management feature, adapted for repossession. Running the wizard creates an Appraisal, an Appraisal Item, one or more Appraisal Item Provider Valuations, and an Appraisal Adjustment. For general appraisal setup and use, see Set Up Appraisal Management and Create Appraisals in Automotive. Before specialists run the wizard, enable Appraisal Management and Automotive Components for Appraisal Management, add the required picklist values, and configure valuation sources. See Custom Picklist Values for Appraisal Management and Set Up Appraisal Valuation Sources for Vehicles. For the repossession wizard, configure `AutomotiveRepossession_GetValuationRecords` rather than `AppraisalManagement_GetValuationRecords`. The wizard supports vehicle-based collateral only. The Repossession Item must look up an Asset that has a Vehicle.

The wizard captures:

- Vehicle details such as make, model, and year.
- Condition Type — Excellent or Need Repair.
- Market valuations from providers, from which the specialist selects one.
- A proposed valuation with an adjustment and a calculated Final Value.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)

Note Unlike the general appraisal flow, the repossession wizard requires one provider value. You can't combine values from all providers.

Provider valuations come from the customer's own integrations to external valuation sources, not from a built-in calculation. The wizard calculates Final Value by applying the adjustment to the selected provider value. The Appraisal can reference a Repossession, and each Appraisal Item looks up a Repossession Item. So a specialist can capture an appraisal after a repossession and before it.

To run the wizard, see [Appraise a Repossession Vehicle](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_appraise_vehicle.htm&type=5&language=en_US).