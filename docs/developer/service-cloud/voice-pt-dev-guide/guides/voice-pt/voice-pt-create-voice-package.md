---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7eaa95bf11bc5293180ef332a79dc62d3c130e6ff0db7f94385e15285035213
title: Create a Salesforce Voice Package
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-create-voice-package.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-create-voice-package.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3808607e83354c48065443ebfadb770cec4517e3fd114e3ec4043eecc86ebee0
products:
  - Service Cloud Voice
---



# Create a Salesforce Voice Package

With this managed package, you can develop and distribute resources that are needed to integrate your telephony system with Salesforce Voice and enable Voice in an org.

**important:** This guide is for telephony providers who are creating a solution that integrates Salesforce Voice with their telephony system. If that’s not you, see the [Salesforce Voice with Telephony Providers Implementation Guide](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_intro.htm) or [Salesforce Help](https://help.salesforce.com/articleView?id=service.voice_about.htm&type=5). To update your solution to include Messaging capabilities from Bring Your Own Channel for CCaaS along with Voice, see the [Bring Your Own Channel for CCaaS Developer Guide](https://developer.salesforce.com/docs/service/messaging-byoc-ccaas/guide/add-messaging-to-voice.html).

1.  [Create Developer Hub and Namespace Orgs](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-hub-namespace-orgs.md)


    Link a Developer Hub to a namespace org to use the Salesforce Developer Experience to develop a second-generation package.

2.  [Create a Salesforce DX Project](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-sfdx-project.md)


    Allow Salesforce Voice to communicate with your telephony provider. The package you’re creating includes a connector, contact center, settings metadata, and more.

3.  [Create and Deploy Your Package](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-deploy-package.md)


    Use these commands to create, update, and install the package.

4.  [Assign User Permissions](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-assign-permissions.md)


    Salesforce Voice with Partner Telephony comes with user permissions that must be assigned to users as part of the Salesforce Voice Contact Center Admin (Partner Telephony) and Salesforce Voice Contact Center Agent (Partner Telephony) permission sets.

5.  [Generate a Self-Signed Certificate with OpenSSL](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-generate-certificate.md)


    Use OpenSSL to generate an RSA private key and certificate.
