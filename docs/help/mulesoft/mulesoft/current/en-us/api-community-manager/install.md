---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 317d2f9a9b3fe3ade0c9cf7e79471f92a9c7128a1e898d3ca50c9e4671d9884d
title: Install and Configure
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/api-community-manager/install.md
canonical_url: https://docs.mulesoft.com/api-community-manager/install
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ebd99c50b6849de6a2e26816419cb82dfea933046a6094381f1f4643ca12f5c2
description: MuleSoft Documentation Site
products:
  - API Community Manager
latest: true
---
---
product: API Community Manager
---

# Install and Configure

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint API Community Manager is composed of a Salesforce organization with Experience Cloud and a
managed package that is installed in this organization. The managed package contains the components
and data objects that interact with your Anypoint Platform organization. The usage of data objects
in the managed package may change or deprecate without notice.

An instance of API Community Manager connects to only one Anypoint Platform organization. The
Anypoint user can connect to one or more instances of API Community Manager, possibly including
sandbox instances and instances in other Salesforce organizations.

The API Community Manager package is installed in a Salesforce organization that is independent of
any other Salesforce organizations that your company might already have, so that the API community
data is isolated from your company operational data, such as ERP or CRM data.

The Salesforce organization with Experience Cloud is provisioned through and included in the
Anypoint API Community Manager license from MuleSoft. You don’t need to procure this Salesforce
organization separately, and you cannot reuse existing Salesforce licenses for API Community
Manager. Find more information about API Community Manager licenses in the
[Licensing Overview](https://docs.mulesoft.com/api-community-manager/licensing-overview) section.

> [!NOTE] Installing, updating, or configuring API Community Manager must be done by a user account
> with the **System Administrator** profile in the API Community Manager Salesforce organization.

> [!NOTE] If your Anypoint Platform organization is
> [hosted in the EU region](https://docs.mulesoft.com/eu-control-plane/platform-access-eu) you must
> replace all occurrences of the `anypoint.mulesoft.com` domain with `eu1.anypoint.mulesoft.com` in
> all the steps in this section.

The following sections guide you through installing and configuring API Community Manager:

- [Installation Prerequisites](https://docs.mulesoft.com/api-community-manager/installation-prerequisites)

- [Install API Community Manager Package](https://docs.mulesoft.com/api-community-manager/install-acm)

- [Guided Setup](https://docs.mulesoft.com/api-community-manager/guided-setup)

- [Manual Setup](https://docs.mulesoft.com/api-community-manager/manual-setup)

- [Configure the Platform Cache](https://docs.mulesoft.com/api-community-manager/cache)

- [Create a Community](https://docs.mulesoft.com/api-community-manager/create-community)

- [Verify the Installation](https://docs.mulesoft.com/api-community-manager/install-validate)

- [Optionally Configure Search in CMS Content](https://docs.mulesoft.com/api-community-manager/search-cms)

- [Optionally Configure Branded Emails](https://docs.mulesoft.com/api-community-manager/branded-emails)

- [MuleSoft Government Cloud Data Control](https://docs.mulesoft.com/api-community-manager/govcloud-data-control)
