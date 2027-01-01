---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 268dcc25d22e2cfc6879ebdac56b006833c0bfd0e780310d38bb65fa2a9674b9
title: Before You Start
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-ae/automate-resume-processing/guides/aes-before-you-start.md
canonical_url: https://developer.salesforce.com/docs/ai/automate-resume-processing/guide/aes-before-you-start.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28cb106bb160b198a318b1eaaa7575286f2b54f9ecd3a109bf7c5d584a2b8c0f
products:
  - Agentforce
---
# Before You Start

## 1. Set Up Your Salesforce Org

Before you begin, verify that Data 360 is available in your org and that Einstein Generative AI is enabled. Document AI runs on Data 360 and uses models enabled through Einstein Generative AI.

### Verify Data 360

Data 360 is automatically provisioned as soon as a Data 360 license is added to your Salesforce org. However, if auto provisioning isn't available or if you’re working in a Developer Edition or sandbox org, [enable it manually](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5).

### Enable Einstein Generative AI

To enable Einstein, follow the instructions under Step 2 in [Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5).

## 2. Gather Credentials

Before you start the resume processing automation workflow, complete these prerequisites to gather the necessary credentials.

- [Prerequisite 1 - Create and Configure an External Client App](https://developer.salesforce.com/docs/ai/automate-resume-processing/guide/aes-create-external-client-app.md)
  - Client_Id (Customer Key): `3MVGBlahBlahBlahBlah`
  - Client_Secret (Customer Secret): `E3CFBlahBlah`
- [Prerequisite 2 - Retrieve Your Salesforce Domain URL](https://developer.salesforce.com/docs/ai/automate-resume-processing/guide/aes-retrieve-sf-domain-url.md)
  - Org_Domain: `https://your-domain.my.salesforce.com`
