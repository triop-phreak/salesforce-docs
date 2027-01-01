---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3817ee313c1eda2b19ff38a744e928b4eb8dd6a2211042a720d88cb6ca4308e1
title: InsFormularyService Methods
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insformularyservice_methods.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insformularyservice_methods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1b2a7f98a09dfd1aa147d3af894c2ecfcd6ff52db83c6fd48e5c24cccc68d7b
description: These are the available InsFormularyService methods.
products:
  - Insurance
release: "264"
---
# InsFormularyService Methods

These are the available InsFormularyService methods.

- **[InsFormularyService:getListOfCoveredDrugs](https://help.salesforce.com/s/articleView?id=ind.insurance_insformularyservice__getlistofcovereddrugs.htm&release=264.0.0&type=5)**  
    Use this service to get a list of brand name or generic drugs in a formulary that are part of a health plan.
- **[InsFormularyService:getListOfDrugs](https://help.salesforce.com/s/articleView?id=ind.insurance_insformularyservice__getlistofdrugs.htm&release=264.0.0&type=5)**  
    Use this service to get a list of drugs within their effective marketing dates.
- **[InsFormularyService:getListOfPlanMedicationPrices](https://help.salesforce.com/s/articleView?id=ind.insurance_insformularyservice__getlistofplanmedicationprices.htm&release=264.0.0&type=5)**  
    Use this service to get a list of prices for covered drugs within a provider network, including copay calculation.
- **[InsFormularyService:getProducts](https://help.salesforce.com/s/articleView?id=ind.insurance_insformularyservice__getproducts.htm&release=264.0.0&type=5)**  
    One of the eligibility rules to retrieve health plans is to ensure that the plan covers the medications that the customer is taking. Use this service to facilitate the process to retrieve eligible products linked to Formularies, which contains medications (`drugs`) where the customer (`accountId`) medications are included.