---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9cbfef80a183fbfef660ced117c74a51f544d63155a2903ba73f09f1811156c
title: Vlocity Health Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_data_models_vlocity_health_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_data_models_vlocity_health_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 86f7a09cf043425618de2f92037238b7083bb65be90994a8b5201a2cd3fcccf2
description: The Vlocity Health Insurance data model is a comprehensive data model covering everything needed for a cloud front and middle office system across all health and health insurance businesses (large group, small group, individual (ACA), and Medicare Advantage).
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Vlocity Health Data Model

The Vlocity Health Insurance data model is a comprehensive data model covering everything needed for a cloud front and middle office system across all health and health insurance businesses (large group, small group, individual (ACA), and Medicare Advantage).

The data model covers concepts such as benefit plans and contracts, group census, quoting and enrollment, complete policy administration for individual and family policies, claims management, network management for health providers and pharmacies, formularies management for drug pricing, and much more.

The Vlocity Health data model is a 100% additive extension of the standard Salesforce data model that leverages and extends the Salesforce Cloud objects. The Vlocity Health data model is designed to work seamlessly with Salesforce Health Cloud.

Each ERD illustrates the important entities, relationships and the extensions to the Salesforce object model. For a list of all the data, system and integration objects for the Vlocity Health data model, see the object list below.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

For more information, see the [Vlocity Health Data Model](https://vlocity-university.litmos.com/course/2450370) eLearning module.

## Individual, Medicare, & Group Customer Model ERD

A subset of the Vlocity Health data model represents the customer.

![Customer Model ERD](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/individual__medicare____group_customer_model__20.png)

## Group Shop, Quote, and Enroll ERD

A subset of the Vlocity Health data model represents quotes and enrollment for groups.

![Enroll ERD](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/group_shop__quote__and_enroll__20.png)

## Group Account Management ERD

A subset of the Vlocity Health data model represents accounts.

![Account Management ERD](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/group_account_management__20.png)

## Individual & Medicare Shop, Quote, and Enroll ERD

A subset of the Vlocity Health data model represents quotes and enrollment for individuals.

![Individual & Medicare ERD](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/individual___medicare_shop__quote__and_enroll__20.png)

## Channel & Broker Management ERD

A subset of the Vlocity Health data model represents channels and brokers.

![Channel & Broker Management ERD](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/channel___broker_management__20.png)

## Network & Provider Management ERD

A subset of the Vlocity Health data model represents networks and providers.

![Network & Provider Management ERD](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/network___provider_management__20.png)

## Network & Provider Management + Health Cloud Provider Relationship Management ERD

A subset of the Vlocity Health data model represents network and provider relationships.

![Relationship Management ERD](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/health___network_management_and_hc_data_model__20.png)

## Formulary & Pharmacy Management ERD

A subset of the Vlocity Health data model represents pharmacies.

![Formulary & Pharmacy Management ERD](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/formulary___pharmacy_management__20.png)

## Billing & Payments Management ERD

A subset of the Vlocity Health data model represents billing.

![Billing & Payments Management ERD](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/billing___payments_management__20.png)

## Claims Management ERD

A subset of the Vlocity Health data model represents claims.

![Claims Management ERD](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/claims_management__20.png)

## Document Generation and Contract Management ERD

A subset of the Vlocity Health data model represents documents and contracts.

![Document Generation and Contract Management ERD](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/document_generation_and_contract_management__20.png)

## Vlocity Health Object List

For details about Vlocity Insurance and Financial Services objects, see the [Health Object List](https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/vlocityhealthobjectlist.pdf).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

This spreadsheet opens in a new tab and might take a few seconds to load.