---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12da081a0909b5137da29f52e5e880da40d0b1a76bf0d7156f37cf33c6730756
title: Network Participation in Health Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/eu_pnm_np_comp.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.eu_pnm_np_comp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf1bb152f41cc841b2f3894b82b3212c7b3b66e0787861667f8de8e9dd5cd35b
description: The Network Participation Lightning component helps you view and register network participations for the providers you onboard. Records created with this component are stored on the Healthcare Facility Network object. If a contract is specified for the network participation, then an additional record is created on the Provider Network Contract object as well.
products:
  - Health
release: "264"
---
# Network Participation in Health Cloud

The Network Participation Lightning component helps you view and register network participations for the providers you onboard. Records created with this component are stored on the Healthcare Facility Network object. If a contract is specified for the network participation, then an additional record is created on the Provider Network Contract object as well.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions of Health Cloud</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Health Cloud doesn’t support creating specialized payer-provider contracts. However, you can create standard, non-specialized contracts using the Contract object. You can then attach documents to this contract with the specific terms of the contract.

The Network Participation Lightning component is compatible with the Business Account record pages, Person Account record pages, and Healthcare Payer Network record pages. The component’s behavior is contextually determined by the type of the record page it’s added to.

- Business Account record pages:
    - During the registration of new network participations, the participation location references Healthcare Facility records.
    - Users can select individual providers associated with the business account’s provider group to register multiple network participations. A network participation is always registered for the business account that it's created from.
    - The component lists network participations filtered by the Business Account record that the component is viewed from.
- Person Account record pages:
    - During the registration of new network participations, the participation location references Healthcare Practitioner Facility records.
    - The process skips the provider selection page and selects the provider of the Person Account record that's used to create the network participation.
    - The component lists network participations filtered by the Person Account record that the component is viewed from.
- Healthcare Payer Network record pages:
    - The New Participation button is hidden and users can’t create network participations from that record page.
    - The component lists network participations filtered by the Healthcare Payer Network that the component is viewed from.

Use the component to record multiple network participations in batches. All you have to do is select the required practice locations, providers, and networks on the appropriate pages. However, if multiple locations are selected, then the providers associated with those locations are automatically selected for registering network participations.