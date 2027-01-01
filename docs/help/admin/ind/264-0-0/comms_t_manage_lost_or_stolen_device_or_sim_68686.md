---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3fe32275d62d2fe944ec19eff59ce817f13b25bb4db7940ba67c447bec457806
title: Manage Lost or Stolen Device or SIM (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_manage_lost_or_stolen_device_or_sim_68686.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_manage_lost_or_stolen_device_or_sim_68686.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7fc24a787a8592f5c532bf88f48feb0698818d08b1b4fbb2d2fd6ec63fa8ee9f
description: If a subscriber's SIM or device is lost or stolen, the subscriber can request to suspend the SIM card or block the device. Alternatively, the subscriber can request to resume the SIM card or unblock the device. This workflow enables agents to manage SIM cards and associated devices for subscribers.
products:
  - Communications
release: "264"
---
# Manage Lost or Stolen Device or SIM (Managed Package)

If a subscriber's SIM or device is lost or stolen, the subscriber can request to suspend the SIM card or block the device. Alternatively, the subscriber can request to resume the SIM card or unblock the device. This workflow enables agents to manage SIM cards and associated devices for subscribers.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

The following diagram shows the sequence of actions in the Manage Lost or Stolen Device or SIM process.

![Process Diagram for Manage Lost or Stolen Device or SIM Card](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/vpl_manage-lost-stolen-sim-device.png)

The use case for the scenario includes the following actions.

- Suspend or resume a SIM card:
    
    - The agent initiates the process for a specific mobile subscription on behalf of the customer.
    - The agent suspends an active SIM card when a customer reports that the SIM is lost or stolen.
    - The agent is not allowed to proceed if the eligibility criteria are not met or if there's an open order for the subscription.
    - The agent can resume a suspended a SIM card if it was suspended due to being lost or stolen.
    - If the SIM was suspended by the service provider due to reasons other than lost or stolen, the agent is not allowed to resume the SIM card.
    - A new order requests the suspension or resumption of the SIM card.
- Bar or unbar a device:
    
    - A mock integration is used to retrieve devices from an external system.
    - Creating a case registers a request to bar or unbar a device.
    - An email is sent to the contact after the request is submitted.

1. Use Interaction Launcher to verify a subscriber and start a customer interaction.
2. On the subscription card, click **Actions**, scroll down to the SIM section, and click **Manage lost or stolen device or SIM**.
3. Select the number provided by the subscriber, and click **Next**.
4. To suspend a SIM card:
    1. Under the **SIM** section, click **Suspend SIM** for the SIM number that the subscriber wants to suspend.
    2. Click **Yes, suspend SIM** .
    3. Communicate to the subscriber that the SIM is now suspended. A confirmation email is sent to the registered email address.
    4. Click **Back to home** to exit the workflow.
5. To block a device:
    1. Under the **Device** section, click **Block device** for the IMEI device number provided by the subscriber.
    2. Click **Yes, block device.**
    3. Communicate to the subscriber that the device is now blocked. A confirmation email is sent to the registered email address.
    4. Click **Back to home** to exit the workflow.
6. To resume a SIM card:
    1. Under the **SIM**section, click **Resume SIM** for the SIM number that the subscriber wants to resume.
    2. Click **Yes, resume SIM**.
    3. Communicate to the subscriber that the SIM is resumed. A confirmation email is sent to the registered email address.
    4. Click **Back to home** to exit the workflow.
7. To unblock a device:
    1. Under the **Device** section, click **Unblock device** for the IMEI device number provided by the subscriber.
    2. Click **Yes, unblock device**.
    3. Communicate to the subscriber that the device is now unblocked. A confirmation email is sent to the registered email address.
    4. Click **Back to home** to exit the workflow.