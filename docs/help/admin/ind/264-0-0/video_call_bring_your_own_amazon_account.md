---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a69956ee5b5f0c09136beafbd6fa5e283db03641ca58405503699a3d027e31f4
title: Amazon Account Requirements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/video_call_bring_your_own_amazon_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.video_call_bring_your_own_amazon_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cea6eeb853fdb8212024d64405b89319c6375f4229076b7d2db930515002def7
description: Virtual Calls uses Amazon EventBridge API Destinations to connect events from Amazon Chime SDK to Salesforce Platform Events. Use your own Amazon Account to set up Virtual Calls.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Amazon Account Requirements

Virtual Calls uses Amazon EventBridge API Destinations to connect events from Amazon Chime SDK to Salesforce Platform Events. Use your own Amazon Account to set up Virtual Calls.

The Amazon Chime SDK and Amazon Chime APIs provide the backend support for the Virtual Calls feature in the video session between customer and operator. Virtual Calls closed captioning employs real-time streaming of audio to Amazon Transcribe Medical for processing the transcript and to record the results.

Ask the AWS administrator to follow these guidelines to set up the AWS account to implement Virtual Calls:

- Dedicate an AWS account to the Salesforce Virtual Calls Console application workload
- Run an AWS CloudFormation template to create the necessary resources
- Provide access to the AWS Console
- Install the AWS Command Line Interface
- Create a Connected App with Salesforce

When you enable Virtual Calls, accept the disclaimer on the confirmation screen.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-video_call-264-0-0-production-enus/ca02253d-ed2f-4839-9df4-161a9783eab5/images/icon_important.png)

Important Review the disclaimer closely before accepting it. The integration with your BYOA AWS Services isn’t covered by your organization’s MSA with Salesforce.