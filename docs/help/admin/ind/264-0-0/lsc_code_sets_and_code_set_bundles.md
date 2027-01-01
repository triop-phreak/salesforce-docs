---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 340775c3a8baa59f6ae390b51ecebbf0ab532870ffae695d22201e6a69793509
title: Code Sets and Code Set Bundles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_code_sets_and_code_set_bundles.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_code_sets_and_code_set_bundles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af2b21255aeba45d1aa6b38768dbcc37a74ad600f41b6f154645647f360f6be6
description: Having accurate information and standardized definitions is vital for the life sciences industry. Serious consequences can occur if organizations differ in their interpretation of a patient’s data. To avoid this scenario, the life sciences industry uses terminology systems that standardize the definitions of various situations and clinical data. These systems consist of subunits that the industry terms Coding, Codeable Concept, and Value Set.
products:
  - Life Sciences
release: "264"
---
# Code Sets and Code Set Bundles

Having accurate information and standardized definitions is vital for the life sciences industry. Serious consequences can occur if organizations differ in their interpretation of a patient’s data. To avoid this scenario, the life sciences industry uses terminology systems that standardize the definitions of various situations and clinical data. These systems consist of subunits that the industry terms Coding, Codeable Concept, and Value Set.

In the Life Sciences Cloud implementation of the Clinical data model, coding is termed code set and codeable concept is termed code set bundle. Code Set and Code Set Bundle are generic objects designed to store a wider variety of standardized codes required by the industry. They are aligned with FHIR R4.

- **[Codings, Codeable Concepts, and Value Sets](https://help.salesforce.com/s/articleView?id=ind.lsc_codings_codeable_concepts_value_sets.htm&release=264.0.0&type=5)**  
    To work effectively with these entities, it’s important to know what they are first. These entities are related to each other by way of hierarchies, concepts, or contexts.
- **[Recommendations for Using Code Sets and Code Set Bundles](https://help.salesforce.com/s/articleView?id=ind.lsc_code_set_recommendations.htm&release=264.0.0&type=5)**  
    The type and range of codes required vary across organizations. The code requirements also depend on the type of care and services organizations provide and on the terminology systems they prefer. As such, Life Sciences Cloud doesn’t pre-populate these objects with any codes from terminology systems.