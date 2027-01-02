---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a1599a3727ef1cdf3e25084f1ce210798a669454d92e341bb83746d064eefe08
title: Customize the Destination List for Call Transfers in Omni-Channel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-omni-customize-transfer-destination.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-omni-customize-transfer-destination.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea5398e745a1b634c27239e564b68da3ae87f426f8e690e87ee08395ce5bf88a
products:
  - Service Cloud Voice
---

# Customize the Destination List for Call Transfers in Omni-Channel

Customize the list of transfer destinations to only show the destination types that apply when transferring calls for Omni-Channel.

During an in-progress call, reps can transfer a caller to any of the following transfer destination types through the Omni-Channel widget:

-   Agent
-   Contact
-   Queue
-   Flow

![Destination Types for Omni-Channel Transfers](https://developer.salesforce.com/media/voice-pt-dev-guide/voice_pt_omni_customize_transfer_destination.png)

By default, the widget displays all transfer destination types, giving reps the option to transfer a call to a specific rep, contact, queue, or flow.

To customize the list so that only certain transfer destination types appear:

-   Using the Connector API, set the value of `contactTypes` in `PhoneContactsResult` to the list of transfer destination types you want to appear in the Omni-Channel widget. If `contactTypes` isn't set, all transfer destination types are listed in the widget for reps to pick from.

**See Also**  


-   [*Service Cloud Connector API Reference*](https://developer.salesforce.com/docs/service/service-connector-api/overview)

