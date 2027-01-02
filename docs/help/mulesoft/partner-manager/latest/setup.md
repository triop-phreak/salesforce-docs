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
  [Deploying Partner Manager Runtime Apps](deploy-partner-manager).

- Configuring a payload storage API.

  You must configure a payload storage API that provides Partner Manager with a standardized way to
  connect to your solution for storing transmission content. For more information, see
  [Configuring a Payload Storage API](setup-payload-storage-api).

- Uploading your own, self-signed certificates, if you want to use them to establish secure
  connections with endpoints.

  You can use CA-signed certificates instead of your own self-signed certificates.

  For more information, see [Certificate and Keystore Storage](certificates).
