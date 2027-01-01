---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca27f3aefd8d59dbdcf7daa9e3d3537366a5005d78d15de8316f536defee5e43
title: Replace Open CTI with Salesforce Voice with Partner Telephony from Amazon Connect (Path 2)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/cti_migrate_voice_pt_amazon.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.cti_migrate_voice_pt_amazon.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f301a205da6cbc0de5cb34c30547d9936f4b8077e0d685155073d518afd410bb
description: Learn how to migrate from Open CTI to Salesforce Voice with Partner Telephony from Amazon Connect. This migration path is ideal if you already operate your own Amazon Connect instance and want to bring it into Salesforce Voice.
products:
  - Service Cloud
release: "264"
---
# Replace Open CTI with Salesforce Voice with Partner Telephony from Amazon Connect (Path 2)

Learn how to migrate from Open CTI to Salesforce Voice with Partner Telephony from Amazon Connect. This migration path is ideal if you already operate your own Amazon Connect instance and want to bring it into Salesforce Voice.

You maintain ownership and control of the AWS account, IVR contact flows, routing, and telephony costs, while Salesforce handles the Amazon Connect connector.

**What You Keep**

In this migration path, you keep:

- Your AWS account and your billing relationship with AWS
- Your Amazon Connect instance, contact flows, queues, and rep skills
- Your phone numbers, IVR, recording config, and AWS-side automations

**What Changes**

Here's what changes when you migrate:

- The Salesforce-side adapter is replaced with the Salesforce Voice Amazon Connect connector.
- Salesforce provides the rep UI, while Amazon Connect remains the telephony engine.
- Some Amazon Connect rep functions, such as login, status, and call accept and end, now route through Salesforce via Omni-Channel instead of the standalone Connect app for reps.

1. Check the [Salesforce Voice Setup Prerequisites](https://help.salesforce.com/s/articleView?id=service.voice_setup_prereqs.htm&type=5&language=en_US).
2. [Turn on Salesforce Voice with Partner Telephony from Amazon Connect](https://help.salesforce.com/s/articleView?id=service.voice_setup_amazon_enable.htm&type=5&language=en_US).
3. [Configure AWS Identity and Access Management (IAM) Role for Voice](https://help.salesforce.com/s/articleView?id=service.voice_ac_iam_role.htm&type=5&language=en_US).
4. Complete the shared migration steps documented in [Shared Steps for Open CTI Migration](https://help.salesforce.com/s/articleView?id=service.cti_migrate_shared.htm&release=264.0.0&type=5 "If you're migrating from Open CTI to another Voice solution from Salesforce, complete these steps regardless of your migration path.").
5. Configure AWS and Salesforce.
    1. In AWS Connect, associate your Salesforce org via the Amazon Connect integration setup.
    2. In Salesforce, configure the Contact Center with your Amazon Connect instance ARN.
    3. Map your existing Amazon Connect users to Salesforce users.
    4. Configure Amazon Connect contact flows to route calls into the Salesforce Voice Contact Center.

**Roadblocks to Watch For**

When following this migration path, watch out for these issues.

- **AWS account region mismatch:** Verify that your Amazon Connect instance is in a region supported by Salesforce Voice.
- **Existing Amazon Connect rep app conflicts:** Reps using the standalone Amazon Connect app and the new Salesforce Voice softphone will see duplicate sessions, so plan a clean cutover.
- **Custom Amazon Connect Lambdas:** If your contact flows call custom Lambdas that integrate with your CRM, consider retiring them after migration, as the same logic will now be replicated in Omni-Channel flows.

**Extend Amazon Connect to Other Channels**

For organizations who want voice and other digital channels (chat, SMS, social) unified on Amazon Connect, consider [Salesforce Contact Center with Amazon Connect (SCC-AC)](https://help.salesforce.com/s/articleView?id=service.voice_scc_overview.htm&type=5&language=en_US). This solution extends path 2 and requires that you operate your own Amazon Connect instance. Review the [limitations](https://help.salesforce.com/s/articleView?id=service.voice_scc_limitations.htm&type=5&language=en_US).