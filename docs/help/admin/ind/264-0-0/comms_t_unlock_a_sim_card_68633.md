---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b474040d8bbd416407654f38a53b0d014f809955141b909673936bb06c1a348a
title: Unlock a SIM Card (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_unlock_a_sim_card_68633.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_unlock_a_sim_card_68633.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90c71df5aa2ad989e64ab6b832dc75c12e68601b5d0c3c7dcc91efdbb6936158
description: If a subscriber's SIM card gets locked, for example by entering an incorrect PIN, the subscriber can request a SIM unlock code to unlock their SIM card and reset their PIN. This workflow enables agents to verify the subscriber's ICCID and then provide the SIM unlock code as requested by the subscriber.
products:
  - Communications
release: "264"
---
# Unlock a SIM Card (Managed Package)

If a subscriber's SIM card gets locked, for example by entering an incorrect PIN, the subscriber can request a SIM unlock code to unlock their SIM card and reset their PIN. This workflow enables agents to verify the subscriber's ICCID and then provide the SIM unlock code as requested by the subscriber.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

If a customer's SIM card gets locked (for example, by entering an incorrect PIN), the customer can request a SIM unlock code to unlock their SIM card and reset their PIN. The user initiates the process for a specific mobile subscription on behalf of the customer. The process requires the SIM ICCID to be specified for verification. After the customer provides the ICCID, the agent enters the ICCID which is validated against the one stored in the SIM asset. When successfully validated, the SIM unlock codes are retrieved from an external system and displayed. The agent then provides the details to the customer to enable them to unlock their SIM card.

The following diagram shows the sequence of actions in the Unlock a SIM Card process.

![Unlock a SIM Card Process Diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/vpl_request-sim-unlock-code.png)

1. Use Interaction Launcher to verify a subscriber and start a customer interaction.
2. On the subscription card, click **Actions**, scroll down to the SIM section, and click **Request SIM Unlock Code**.
3. Enter the ICCID provided by the subscriber and click **Verify**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_tip.png)
    
    Tip
    
    To find the ICCID to use with sample data for testing purposes, you can go to the customer's Account page, and on the Related tab scroll down to the Billing Assets section. The number in the Serial Number column is the ICCID for the mobile number.
4. Communicate the SIM unlock code to the subscriber and then click **Close** to exit the workflow.