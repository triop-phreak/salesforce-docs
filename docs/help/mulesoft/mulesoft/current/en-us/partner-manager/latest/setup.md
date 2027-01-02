---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 06b4f1afcfccd8e0789ae8d142bddea866ee032de6078efac719ab734549f0f3
title: Setting up the Partner Manager Environment
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/partner-manager/latest/setup.md
canonical_url: https://docs.mulesoft.com/partner-manager/latest/setup
source_site: docs.mulesoft.com
content_type: documentation
content_hash: aac8078bc6725d096a535d16e42b6ea6b16eba50b95acf7ac7e92fb7c5f2bafe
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

# Setting up the Partner Manager Environment

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Setting up the Anypoint Partner Manager environment involves the following:

- Configuring Partner Manager deployment settings.

  You can deploy Partner Manager to either CloudHub or Anypoint Runtime Fabric, and you can
  configure separate deployment settings for each business group environment. Configure Partner
  Manager deployment settings in access management, as described in
  [Deploying Partner Manager Runtime Apps](https://docs.mulesoft.com/partner-manager/latest/deploy-partner-manager).

- Configuring a payload storage API.

  You must configure a payload storage API that provides Partner Manager with a standardized way to
  connect to your solution for storing transmission content. For more information, see
  [Configuring a Payload Storage API](https://docs.mulesoft.com/partner-manager/latest/setup-payload-storage-api).

- Uploading your own, self-signed certificates, if you want to use them to establish secure
  connections with endpoints.

  You can use CA-signed certificates instead of your own self-signed certificates.

  For more information, see [Certificate and Keystore Storage](https://docs.mulesoft.com/partner-manager/latest/certificates).
