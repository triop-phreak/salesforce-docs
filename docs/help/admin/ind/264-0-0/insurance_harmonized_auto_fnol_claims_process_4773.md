---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65dc7538975faeff49079347daae4f8bb2dd281ac71123c2154825aa10a66df0
title: Harmonized Auto FNOL Claims Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_harmonized_auto_fnol_claims_process_4773.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_harmonized_auto_fnol_claims_process_4773.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e8e553e0c175e0a7ce77a5dbf4dc5af4ea0ac0256eb9b7e9f7f895535428e003
description: This business process writes to the harmonized Claims process which now supports both the existing Vlocity and FSC object model (custom objects in managed package) and the new Salesforce object model (standard Salesforce objects).
products:
  - Insurance
release: "264"
---
# Harmonized Auto FNOL Claims Process

This business process writes to the harmonized Claims process which now supports both the existing Vlocity and FSC object model (custom objects in managed package) and the new Salesforce object model (standard Salesforce objects).

**Where:** This feature is available in the Insurance Application Suite under Property and Casualty Application. This harmonized workflows are available to anyone with a Salesforce FSC license.

**Why:** The Claims object is now mapped to the new harmonized Claims object that supports both the existing Vlocity object model (custom objects in managed package) and the new Salesforce object model (standard Salesforce objects). For more information on the new harmonized claims object, see [Claims Harmonization](https://help.salesforce.com/s/articleView?id=ind.insurance_claims_harmonization_overview_600908.htm&release=264.0.0&type=5 "Claims harmonization involves moving claims data from custom objects in the Vlocity managed package object model to standard objects in the Salesforce object model. The Vlocity model supports the Asset → InsuranceClaim relationship between policies and claims. The Salesforce model supports the InsurancePolicy → Claim relationship between policies and claims. Services and LWCs are updated to work with claims data in the Salesforce data model.").

**How:** The Harmonized Auto FNOL Claims Process is built using an OmniScript. You can find the renew policy OmniScript in the OmniStudio OmniScript Designer under:

- Type: **lwcauto**
- Subtype: **FNOL**
- Version name: **MultiAutoClaimFNOL**