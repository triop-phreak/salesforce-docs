---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7361446ff3ab797a73a2f040fa4b6ba94b5b9fa4af8e99e6f9b28663b93dba2
title: Conduct Pre-Repossession Vehicle Appraisal and Financial Viability
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_auto_pre_repossession_appraisal_viability.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_auto_pre_repossession_appraisal_viability.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 732e25f4fe89b9d28c096a950897de7cfcfe22a7c877ab69b8f4c280b9d414fa
description: Decide whether repossession is economically viable before you act. Value the collateral with a guided appraisal wizard, then feed that value into a financial-viability review of loan and lease balances and loan-to-value.
products:
  - Cross Cloud
release: "264"
---
# Conduct Pre-Repossession Vehicle Appraisal and Financial Viability

Decide whether repossession is economically viable before you act. Value the collateral with a guided appraisal wizard, then feed that value into a financial-viability review of loan and lease balances and loan-to-value.

First, value the collateral with a guided appraisal wizard that walks specialists through Vehicle Trim and Mileage, Vehicle Condition, Vehicle Valuation, and Proposed Valuation, pre-filling vehicle data so the specialist chooses the ownership type and condition (Fair, Good, Very Good, or Excellent), selects a valuation provider, picks the provider value (Clean, Average, or Rough), and optionally applies an adjustment. The specialist selects a market valuation and records the final value on a new appraisal record for the vehicle. Market valuations come from the customer's own integrations to external valuation sources, not from a built-in calculation. That value then feeds financial viability: track loan and lease balances, monitor Collection Plan milestones, and loan-to-value so underwriters and financial officers can determine the next best action.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with Automotive Cloud and the Collections and Recovery capability.

**Who:** Assign the Industries Repossession Management permission set to initiate pre-repossession from the Repossession Console. The Automotive Foundation User and Vehicle and Asset Finance Foundation permission sets are prerequisites.

**How:** Open the Repossession record in the Repossession Console app. Switch to the Collateral tab. For the collateral you want to value, select Create Appraisal (or New) to launch the appraisal wizard. Step through Vehicle Trim and Mileage, Vehicle Condition, Vehicle Valuation, and Proposed Valuation: choose the ownership type and condition (Fair, Good, Very Good, or Excellent), select a valuation provider, pick the provider value (Clean, Average, or Rough), and optionally apply an adjustment. The specialist selects a provider valuation, adjusts it if needed, and records the final value on a new appraisal record for the vehicle, which then feeds the financial-viability review (loan and lease balances and loan-to-value). Provider valuations come from the customer's own integrations to external valuation sources.