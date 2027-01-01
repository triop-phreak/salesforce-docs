---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6d1de94f27b6b48c3f65cf11f0a348ae5378b403649060f7bddf68b07c2311a
title: Create Prerequisite Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ev_relay_create_prereqs.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ev_relay_create_prereqs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29c65397067b1f8a761b78ac116add8f4b93ef2b13b373c41c41f33ddab84d9e
description: Create the prerequisite items that your event relay uses, such as a named credential, a channel, a channel member, and optionally a platform event.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Create Prerequisite Items

Create the prerequisite items that your event relay uses, such as a named credential, a channel, a channel member, and optionally a platform event.

- **[(Optional) Define a Platform Event](https://help.salesforce.com/s/articleView?id=platform.ev_relay_define_pe.htm&release=264.0.0&type=5)**  
    If you have a custom platform event defined in your Salesforce org that you want to use for the event relay, you can skip this step. You can also skip this step if you want to use the event relay with a change data capture event. Otherwise, follow the steps in this section to define an example platform event, `Carbon_Comparison__e`, which the event relay configuration steps use.
- **[Create a Named Credential for Event Relay Setup](https://help.salesforce.com/s/articleView?id=platform.ev_relay_create_named_credential.htm&release=264.0.0&type=5)**  
    A named credential stores your AWS account information. You use the named credential later to set up an event relay. You can create a named credential in the Salesforce user interface in Setup.
- **[Create a Channel and Channel Members](https://help.salesforce.com/s/articleView?id=platform.ev_relay_create_channel_section.htm&release=264.0.0&type=5)**  
    You can create a channel and add members by using Tooling API. A channel is a stream of events. It contains members that specify the type of events that can be received on the channel. A channel can contain a stream of platform events, including real-time event monitoring events, or change data capture events. For a channel of change data capture events, you can select the standard `ChangeEvents` channel instead of creating a custom channel.