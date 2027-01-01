---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2455d24bab4c35e8f204d8b72ac21e1939440103edbcb836ffbe5a8a87bcaaa7
title: Network Participation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_pnm_np.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_pnm_np.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d3bba731d36ac72cb2878b2520eea064cf1f4a394d0d35b613b5a3beadd981f
description: A network participation associates a provider or provider group with a network. Putting together a network participation for a provider or provider group is the logical next step to onboarding them into your organization’s network.
products:
  - Health
release: "264"
---
# Network Participation

A network participation associates a provider or provider group with a network. Putting together a network participation for a provider or provider group is the logical next step to onboarding them into your organization’s network.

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

The Network Participation Lightning component in Provider Network Management helps effectively associate provider groups and practitioners with a network. Provider Network Management also enables provider groups to organize their providers into specific tiers, which define the criteria for network participation. This component helps your users to easily associate ‌providers with a unique set of contracts and health plans.

For example, as a large national health plan, Cumulus Health Plans carries multiple networks, including an HMO, a PPO, and various Medicare offerings. As a final step in the contracting process, the contracting specialist must designate which network participation the new provider joins.

Network participations include these key components.

- Participating provider
- Network that the provider is participating in
- Location of the practice that’s covered by the network
- Contract that binds the provider, network, and location together
- Period the network participation is active for

Both individual practitioners and provider groups can be participants in network participations.

- **[Network Participation in Health Cloud](https://help.salesforce.com/s/articleView?id=ind.admin_pnm_np_comp.htm&release=264.0.0&type=5)**  
    The Network Participation Lightning component helps your users view and register network participations for the providers they onboard. Records created by this component are stored on the Healthcare Facility Network object. If a contract is specified for the network participation, then an additional record is created on the Provider Network Contract object as well.
- **[Configure the Network Participation Component](https://help.salesforce.com/s/articleView?id=ind.admin_pnm_np_config.htm&release=264.0.0&type=5)**  
    Add the Network Participation Lightning component on appropriate record pages to help your users register network participation for the providers that they bring into their network.