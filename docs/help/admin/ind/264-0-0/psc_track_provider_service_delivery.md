---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f0e2b6e8161501fc3c13323e812d7b7f38e73e399b6fadbf32b355f33f5d21b
title: Provider Recruitment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_track_provider_service_delivery.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_track_provider_service_delivery.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6dccaae564c13f72ec7589b86cf33b3c8f0080a478dc37e7ccbaa064e4c7f3b8
description: Build and manage a network of providers by capturing details of providers, their facilities, and their specialties in the Provider Management data model.
products:
  - Public Sector
release: "264"
---
# Provider Recruitment

Build and manage a network of providers by capturing details of providers, their facilities, and their specialties in the Provider Management data model.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Use the Healthcare Provider, Healthcare Provider Specialty, Healthcare Facility, and related objects to capture provider details. Use the Benefit Specialty object to map your agencies’ benefits with the specialties of providers in your network. This mapping enables caseworkers to use Provider Search to find suitable providers and facilities that can deliver benefits to constituents.

Use the Code Set object to capture the distinct service that a provider offers and each variation of a benefit that a caseworker can assign to constituents. For example, your Human Services Department offers a nursing care benefit to individuals with disability-related health needs. Create code set records to reflect nursing specialties, weekday and weekend care, and other variations of the benefit. Use the Code Set Bundle object to group code sets, and the Benefit Item Code object to map a benefit to a code set or a code set bundle.

#### See Also

- [Provider Management Data Model](https://developer.salesforce.com/docs/atlas.en-us.psc_api.meta/psc_api/psc_provider_management_data_model.htm)