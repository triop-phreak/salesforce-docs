---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4657fc2fb8b40599c32a231a906a11b4b33bc3852e0e4650d8a4eecc02a93baf
title: Harmonize Claims
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_harmonize_claims.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_harmonize_claims.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c5a05a587bf20afee6dd73dfd280db265db8957a19e357c417bdd0702559bca
description: To benefit from new and enhanced Claims features in the future, harmonize existing data and move to the Salesforce data model.
products:
  - Insurance
release: "264"
---
# Harmonize Claims

To benefit from new and enhanced Claims features in the future, harmonize existing data and move to the Salesforce data model.

- **[Claims Harmonization Overview](https://help.salesforce.com/s/articleView?id=ind.insurance_claims_harmonization_overview_600908.htm&release=264.0.0&type=5)**  
    Claims harmonization involves moving claims data from custom objects in the Vlocity managed package object model to standard objects in the Salesforce object model. The Vlocity model supports the Asset → InsuranceClaim relationship between policies and claims. The Salesforce model supports the InsurancePolicy → Claim relationship between policies and claims. Services and LWCs are updated to work with claims data in the Salesforce data model.
- **[Vlocity InsuranceClaim\_\_c to FSC Claim Harmonized Object Model Mapping](https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_insuranceclaimc_to_fsc_claim_harmonizedobject_model_mapping_600958.htm&release=264.0.0&type=5)**  
    Learn how fields in the Vlocity managed package object model correspond to fields in the Salesforce object model. Use these field mappings when you create scripts that move claims data from one model to the other.