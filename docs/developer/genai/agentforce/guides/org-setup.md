---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc1219d9bc3b542eb0d4c57fbee4fcf14510bb1bd1acf62c99e9228e0ae5ec40
title: Set Up Einstein Generative AI and Agentforce
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/org-setup.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/org-setup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d545e9829509b396f1b034730ed99244450cc89ad67ddf5f0d2f173197e4b874
products:
  - Agentforce
---
# Set Up Einstein Generative AI and Agentforce

Provision and set up Data 360, enable Einstein Generative AI, set up the Einstein Trust Layer, and set up agents.

**important:** Before you can set up the Einstein Trust Layer, you must configure Data 360 and enable Einstein Generative AI in your org. Data 360 is required to ensure that the Einstein Trust Layer functions correctly and protects your data.

## Provision Data 360

Before turning on Einstein generative AI features, ensure that Data 360 is provisioned and set up in your org. For information on Data 360 setup, see [Turn on Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm) in Salesforce Help.

## Turn on Einstein

To access Einstein generative AI features in your org, Einstein must be enabled. This step isn’t needed for new orgs because the Einstein setting is automatically turned on.

1. From Setup, in the Quick Find box, enter `Einstein Setup` and click **Einstein Setup**.
2. Enable **Turn on Einstein**, if it's not already turned on.

## Configure the Trust Layer

Configure the Einstein Trust Layer to align with your organizational privacy and security policies and requirements. For information on Trust Layer settings, see [Set Up Einstein Trust Layer](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_setup.htm).

## Add Agents

If you plan to use Agentforce agents, see [Set Up Agents](https://help.salesforce.com/s/articleView?id=ai.copilot_setup.htm) in Salesforce Help.

## See Also

- [Scratch Org Access](https://developer.salesforce.com/docs/ai/agentforce/guide/scratch-org.md)
- _Salesforce Help_: [Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm)
