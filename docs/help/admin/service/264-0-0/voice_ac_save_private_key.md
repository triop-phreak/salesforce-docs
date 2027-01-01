---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ebdc8811ffbf96c98aad63c1ea857026cb9ca6ed052b0d6245b3481d2ce336a3
title: Save Your Private Key to the AWS Parameter Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_ac_save_private_key.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_ac_save_private_key.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 951fd704a6beec64c66e3e54fdb40108fa4c37c67a10ea61c0ea086167ca0e75
description: Add the private key from your self-signed certificate to the AWS Parameter Store.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Save Your Private Key to the AWS Parameter Store

Add the private key from your self-signed certificate to the AWS Parameter Store.

This article applies to:

- Salesforce Voice with Partner Telephony from Amazon Connect

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_tip.png)

Tip Copy the private key from your notepad so it’s easy to paste it into AWS.

1. In the AWS Management Console, search for Systems Manager, and then click **Systems Manager**.
2. Under Application Management, click **Parameter Store**.
3. Click **Create parameter**.
4. For Name, enter a name such as callcentername-salesforce-rest-api-auth-private-key.
5. For Tier, select **Standard**.
6. For Type, select **SecureString**.
7. For KMS key source, select **My current account**.
8. For KMS Key ID, if you have another KMS key, this field is automatically populated.
9. For Value, paste the server.key private key from the self-signed certificate that you created [here](https://help.salesforce.com/s/articleView?id=service.voice_ac_generate_cert.htm&type=5&language=en_US).
10. Click **Create parameter**.