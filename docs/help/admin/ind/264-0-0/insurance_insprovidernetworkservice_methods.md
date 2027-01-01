---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea1b34f042febfc11b35bb955d6433566e156fdb073881bf2f6ce74e825ab80e
title: InsProviderNetworkService Methods
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insprovidernetworkservice_methods.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insprovidernetworkservice_methods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8ab0741edffdd88d615c786389b0a508e9f019ac7f45d002c5033bfa5bf2db1
description: These are the available InsProviderNetworkService methods.
products:
  - Insurance
release: "264"
---
# InsProviderNetworkService Methods

These are the available InsProviderNetworkService methods.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)

Important

These services are retired from the Insurance Winter '22 release onward.

- **[InsProviderNetworkService:cloneNetwork](https://help.salesforce.com/s/articleView?id=ind.insurance_insprovidernetworkservice__clonenetwork.htm&release=264.0.0&type=5)**  
    Use this service in an OmniScript to clone a Provider Network.
- **[InsProviderNetworkService:getProviders](https://help.salesforce.com/s/articleView?id=ind.insurance_insprovidernetworkservice__getproviders.htm&release=264.0.0&type=5)**  
    Use this service to get a list of Providers and Provider Networks, based on the contact name, postal code, or profile attributes.
- **[InsProviderNetworkService:getProvidersByArea](https://help.salesforce.com/s/articleView?id=ind.insurance_insprovidernetworkservice__getprovidersbyarea.htm&release=264.0.0&type=5)**  
    Use this service to get all providers and their networks for a given geographical location. This service returns both individual and organizational providers along with the networks they are a member of, by using `state` and `postalCode` as inputs.
- **[InsProviderNetworkService:getProvidersByNameOrNPI](https://help.salesforce.com/s/articleView?id=ind.insurance_insprovidernetworkservice__getprovidersbynameornpi.htm&release=264.0.0&type=5)**  
    Use this service to allow users to search for Providers using a search key.
- **[InsProviderNetworkService:getProvidersDetail](https://help.salesforce.com/s/articleView?id=ind.insurance_insprovidernetworkservice__getprovidersdetail.htm&release=264.0.0&type=5)**  
    This service allows you to retrieve Provider information, including group affiliations and locations.