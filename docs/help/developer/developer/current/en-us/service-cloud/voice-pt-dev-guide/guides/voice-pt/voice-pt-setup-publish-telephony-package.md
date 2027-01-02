---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a77155a54b2cf529c3d4e648b6d6d18444b97639775bee07f249105591b8319e
title: Set Up and Publish Your Partner Telephony Package
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-setup-publish-telephony-package.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-setup-publish-telephony-package.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9d394fc883e333242f267e6a4c58e3c22af9327bdddba82cc3e5c1fd4fdfb28
products:
  - Service Cloud Voice
---

# Set Up and Publish Your Partner Telephony Package

To get started with Salesforce Voice with Partner Telephony, set up and publish a managed package. With this package, you can develop and distribute resources that are needed to integrate your telephony system with Salesforce Voice and enable Salesforce Voice in an org.

**important:** This guide is for telephony providers who are creating a solution that integrates Salesforce Voice with their telephony system. If that’s not you, see the [Salesforce Voice with Telephony Providers Implementation Guide](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_intro.htm) or [Salesforce Help](https://help.salesforce.com/articleView?id=service.voice_about.htm&type=5). To update your solution to include Messaging capabilities from Bring Your Own Channel for CCaaS along with Voice, see the [Bring Your Own Channel for CCaaS Developer Guide](https://developer.salesforce.com/docs/service/messaging-byoc-ccaas/guide/add-messaging-to-voice.html).

**note:** We assume that you’re a Salesforce admin who is comfortable using git, generating public and private keys, and working with Salesforce APIs.

To integrate your telephony system with Salesforce Voice, you’ll also include a connector in your package that enables Salesforce and your telephony system to talk to each other. The connector enables inbound and outbound calling as well as common call controls such as mute, hold, and transfer.

- **[Using Scratch Orgs](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-scratch-org.md)**


    When developing your managed package, we recommend using a scratch org. The scratch org is a source-driven and disposable deployment of Salesforce code and metadata.

- **[Create a Salesforce Voice Package](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-create-voice-package.md)**


    With this managed package, you can develop and distribute resources that are needed to integrate your telephony system with Salesforce Voice and enable Voice in an org.

- **[Get Started with the Quick Start Partner Telephony Package](https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-quick-start-package.md)**


    You can explore the partner telephony features in your partner telephony-enabled org. We’ve published a sample quick start package that you can install in your org, create a contact center, and get started.
