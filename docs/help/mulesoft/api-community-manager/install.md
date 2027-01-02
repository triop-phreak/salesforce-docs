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
[Licensing Overview](licensing-overview) section.

> [!NOTE] Installing, updating, or configuring API Community Manager must be done by a user account
> with the **System Administrator** profile in the API Community Manager Salesforce organization.

> [!NOTE] If your Anypoint Platform organization is
> [hosted in the EU region](https://docs.mulesoft.com/eu-control-plane/platform-access-eu) you must
> replace all occurrences of the `anypoint.mulesoft.com` domain with `eu1.anypoint.mulesoft.com` in
> all the steps in this section.

The following sections guide you through installing and configuring API Community Manager:

- [Installation Prerequisites](installation-prerequisites)

- [Install API Community Manager Package](install-acm)

- [Guided Setup](guided-setup)

- [Manual Setup](manual-setup)

- [Configure the Platform Cache](cache)

- [Create a Community](create-community)

- [Verify the Installation](install-validate)

- [Optionally Configure Search in CMS Content](search-cms)

- [Optionally Configure Branded Emails](branded-emails)

- [MuleSoft Government Cloud Data Control](govcloud-data-control)
