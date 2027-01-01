---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa9dc9110049895070fe8e74aaaf83f40386491c22f2eb114dee1ee9bcfad6c5
title: Save Your Secrets in AWS Secrets Manager
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_ac_save_aws_secretmanager.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_ac_save_aws_secretmanager.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 86bcf7ab7e53f80e5a1ad38ac8e76cd120bb759c303f320290b470c367bb2f76
description: For contact center version 19 and later, save your secrets in the AWS Secrets Manager.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Save Your Secrets in AWS Secrets Manager

For contact center version 19 and later, save your secrets in the AWS Secrets Manager.

This article applies to:

- Service Cloud Voice with Partner Telephony from Amazon Connect

1. In the AWS Management console, search for Secrets Manager, and then click **Secrets Manager**.
2. Locate your contact center's secret, and set the CONSUMER\_KEY\_PARAM\_NAME, PRIVATE\_KEY\_PARAM\_NAME, and SUBJECT keys within that secret.
3. Copy the values for the CONSUMER\_KEY\_PARAM\_NAME and PRIVATE\_KEY\_PARAM\_NAME keys and paste them into a text file.
    
    These values are the names of the keys within a single secret that hold the credentials.
4. Update the keys identified in your text file with their credential values. For example, if your PRIVATE\_KEY\_PARAM\_VALUE is test-contactcenter-salesforce-rest-api-auth-private-key, replace its value with the generated private key.
5. To save the secret, follow the steps as mentioned [here](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_lambda_aws_oauth.htm).