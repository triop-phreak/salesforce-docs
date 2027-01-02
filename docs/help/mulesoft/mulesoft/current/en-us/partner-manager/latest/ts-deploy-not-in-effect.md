---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 16b78a42096f6b6a715eb60b8ad642a8bc9db0f7a446733530b1fc33caa29c79
title: Updated message flow configuration does not take effect on the runtime B2B integration applications
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/partner-manager/latest/ts-deploy-not-in-effect.md
canonical_url: https://docs.mulesoft.com/partner-manager/latest/ts-deploy-not-in-effect
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1a5a2a8cbda2a1b06e44ab4f7ee11866ed1822c2788fa3e25f6d2603e1385fe9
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

# Updated message flow configuration does not take effect on the runtime B2B integration applications

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

As you continue to use Anypoint Partner Manager, you might need to update the configuration
associated with a previously deployed message flow. For example, after updating the configuration,
you still find your message flow executing with the previous or older set of configurations.

## Causes

Any of the following can lead to this type of error:

- You might have not deployed the message flow after making changes to the message flow’s
  configuration.

- You might be within the five-minute synchronization window for changes from Anypoint Partner
  Manager to reflect on your B2B integration applications.

## Solutions

You can deploy the changed message flow or wait for the synchronization window to complete.

### Deploy the Changed Message Flow

After you make changes to the message flow configuration, you must deploy it in order for the new
configurations to become effective on your B2B integration applications.

To deploy your message flow after making changes:

1.  From within your Anypoint Partner Manager environment (either Sandbox or Production), select
    your <Hostname> profile.

2.  Select **Message Flows**.

3.  Search for your message flow by name.

4.  After you locate the message flow, click on the message flow card to open it.

5.  Confirm that each section in the flow shown in the interface displays a green checkmark next to
    it, and click Deploy to deploy the configurations to Mule.

6.  Provide the necessary reason to trigger a new deployment, and wait for the process to complete.

When the deployment is successfully completed, Anypoint partner manager responds with a successful
notification.

### Wait for the Synchronization Window to Complete for All Changes

Your runtime B2B integration applications executing on your Mule runtimes receive the latest
configuration from the Anypoint Partner Manager control plane at five-minute intervals.

Depending on when you made the configuration changes to your message flows in Partner Manager and
deployed them, your changes can take up to five minutes to take effect on the runtime.
