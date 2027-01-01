---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 39c985b9243aa71d4db4d68376312de489223419948ee62904c3e59fdfda2fbd
title: Network Participations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/eu_pnm_np.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.eu_pnm_np.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f67fe4a3ebfe74d4de0a31fbf6f71eed79c6e4f9b44e255854328ea24b6aa57a
description: Network participation record providers who participate in a network. Putting together a network participation for a provider is a step in onboarding that provider into your health organization’s network.
products:
  - Health
release: "264"
---
# Network Participations

Network participation record providers who participate in a network. Putting together a network participation for a provider is a step in onboarding that provider into your health organization’s network.

Network participations have these key components.

- The participating provider
- The network that the provider is participating in
- The location of the practice that’s covered by the network
- The contract that binds the provider, network, and location together
- The period the network participation is active for.

Both individual practitioners and provider groups can be participants in network participations.

- **[Network Participation in Health Cloud](https://help.salesforce.com/s/articleView?id=ind.eu_pnm_np_comp.htm&release=264.0.0&type=5)**  
    The Network Participation Lightning component helps you view and register network participations for the providers you onboard. Records created with this component are stored on the Healthcare Facility Network object. If a contract is specified for the network participation, then an additional record is created on the Provider Network Contract object as well.
- **[Register Network Participations](https://help.salesforce.com/s/articleView?id=ind.eu_pnm_add_np.htm&release=264.0.0&type=5)**  
    To register network participations for a provider, use the Network Participation component on the provider’s business account or person account record page.