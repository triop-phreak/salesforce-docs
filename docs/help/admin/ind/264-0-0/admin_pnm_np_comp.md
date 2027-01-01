---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32bf2b1ee368c79eaa29900e92879a64ef70c3cae2ccdbd4f78a14deae04e594
title: Network Participation in Health Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_pnm_np_comp.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_pnm_np_comp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75409aff1672afb59e9f36163d60a8e43726184873d45650ff016258b9d751cb
description: The Network Participation Lightning component helps your users view and register network participations for the providers they onboard. Records created by this component are stored on the Healthcare Facility Network object. If a contract is specified for the network participation, then an additional record is created on the Provider Network Contract object as well.
products:
  - Health
release: "264"
---
# Network Participation in Health Cloud

The Network Participation Lightning component helps your users view and register network participations for the providers they onboard. Records created by this component are stored on the Healthcare Facility Network object. If a contract is specified for the network participation, then an additional record is created on the Provider Network Contract object as well.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
              <strong>Unlimited</strong> Editions of Health Cloud with the Health Cloud Provider Network
              Management Add-on license
            </p>
          </td>

        </tr>
      </tbody>
    </table>

The Network Participation Lightning component is compatible with the Business Account, Person Account, and Healthcare Payer Network record pages. The component’s behavior is contextually determined by the type of the record page it’s added to.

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

Your users can use the component to record multiple network participations in batches. All they have to do is select the required practice locations, providers, and networks on the appropriate pages. However, if multiple locations are selected, then the providers associated with those locations are automatically selected for registering network participations.