---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7a9052058a13fdcc2860909f56f829e7db2d61f5d2ce09a072c8d1e257eaddde
title: Configuring Receive Settings for Inbound EDIFACT Messages
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/partner-manager/latest/edifact-receive-read-settings.md
canonical_url: https://docs.mulesoft.com/partner-manager/latest/edifact-receive-read-settings
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8ea6c224a776d539ab92d6b2943cf638d1e19d7838c2328a2f5b16164596db61
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
---
product: Partner Manager
version: 2.x
is-latest-version: true
---

# Configuring Receive Settings for Inbound EDIFACT Messages

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Partner Manager receive settings include the EDIFACT acknowledgements and validation rules to apply
when processing an inbound EDIFACT message from the specified partner.

To configure EDIFACT receive settings:

1.  In the sidebar, select **Partners**.

2.  Select the partner to which these settings apply.

3.  In the **Validation and acknowledgement settings** section’s **Receive from <partner-name>**
    column, click **EDIFACT**.

4.  Select a link to configure:

    - [Acknowledgment settings](#ack-settings)

    - [Validation settings](#validation-settings)

    - [Control Numbers](#control-numbers)

5.  Click **Save**.

> [!NOTE] Your changes can take up to five minutes take effect on the runtime.

## Acknowledgment Settings

Optionally configure acknowledgment settings for each Inbound EDIFACT message flow by enabling the
**Send CONTRL functional acknowledgement when messages fail to route to a message flow** setting.

When there is a routing failure, this acknowledgment indicates that the message is rejected.

If you enable one of these options, either select the partner endpoint to which to send the
acknowledgments or create a new endpoint for this purpose.

## Validation Settings

Select one or more of the following options to ensure that all EDIFACT messages received from the
partner meet validation rules:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Setting</th><th>Description</th><th>Default</th></tr></thead><tbody><tr><td><p>Enforce length limits</p></td><td><div><div><ul><li><p>If selected, Partner Manager rejects a message with values that are too short or long.</p></li><li><p>If not selected, Partner Manager accepts the message.</p></li></ul></div></div></td><td><p>Enabled</p></td></tr><tr><td><p>Enforce value repeats</p></td><td><div><div><ul><li><p>If selected, Partner Manager rejects a message with values that are repeated too many or too few times.</p></li><li><p>If not selected, Partner Manager accepts the message.</p></li></ul></div></div></td><td><p>Enabled</p></td></tr><tr><td><p>Enforce valid characters</p></td><td><div><div><ul><li><p>If selected, Partner Manager rejects a message that contains invalid characters.</p></li><li><p>If not selected, the invalid characters are either ignored or replaced, and Partner Manager accepts the message.</p></li></ul></div></div></td><td><p>Enabled</p></td></tr><tr><td><p>Allow unknown segments</p></td><td><div><div><ul><li><p>If selected, Partner Manager ignores unknown segments.</p></li><li><p>If not selected, Partner Manager rejects a message that contains unknown segments.</p></li></ul></div></div></td><td><p>Disabled</p></td></tr><tr><td><p>Enforce segment order</p></td><td><div><div><ul><li><p>If selected, Partner Manager enables the segment to be reordered.</p></li><li><p>If not selected, Partner Manager rejects a message that contains segments that are out of order.</p></li></ul></div></div></td><td><p>Enabled</p></td></tr><tr><td><p>Allow Unused segments</p></td><td><div><div><ul><li><p>If selected, Partner Manager ignores unused segments.</p></li><li><p>If not selected, Partner Manager rejects a message that contains unused segments.</p></li></ul></div></div></td><td><p>Enabled</p></td></tr><tr><td><p>Enforce segment repeats</p></td><td><div><div><ul><li><p>If selected, Partner Manager rejects a message that contains segments that repeat too many times.</p></li><li><p>If not selected, Partner Manager accepts the message.</p></li></ul></div></div></td><td><p>Enabled</p></td></tr><tr><td><p>Enforce code set validations</p></td><td><div><div><ul><li><p>If selected, Partner Manager enforces EDIFACT code set validations, as defined in the EDIFACT schemas.</p></li><li><p>If not selected, Partner Manager accepts the message.</p></li></ul></div></div></td><td><p>Disabled</p></td></tr></tbody></table>

If a message does not meet an enabled rule, Partner Manager rejects it.

Partner Manager logs all errors and reports them in the CONTRL acknowledgments.

## Control Numbers

Use these settings to apply validations related to your partner or to your use of control numbers
within the EDIFACT message:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Setting</th><th>Description</th><th>Default</th></tr></thead><tbody><tr><td><p>Require unique interchange control number</p></td><td><div><div><ul><li><p>If selected, Partner Manager records the interchange numbers previously processed and rejects duplicate interchange numbers from the same partner, as determined by the interchange sender and receiver identification.</p></li><li><p>If not selected, Partner Manager enables processing of the received interchange to continue.</p></li></ul></div></div></td><td><p>Disabled</p></td></tr><tr><td><p>Require unique message control number</p></td><td><div><div><p>If selected, Partner Manager enforces globally unique message control numbers (UNH01) for received transaction sets.</p></div><div><p>This configuration requires message control numbers to be unique across all EDIFACT messages received from the same partner and application, as determined by the interchange sender and receiver identification and application codes.</p></div></div></td><td><p>Disabled</p></td></tr></tbody></table>

## See Also

- [Creating Inbound Message Flows](https://docs.mulesoft.com/partner-manager/latest/create-inbound-message-flow)

- [Creating Partners](https://docs.mulesoft.com/partner-manager/latest/create-partner)

- [Modify Partner Settings](https://docs.mulesoft.com/partner-manager/latest/modify-partner-settings)
