---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b5ef4170adfe3c7ef37175e5152a9a5f4416ba0378f9431079f24cbeda4fe22
title: Select and Enable a Dev Hub Org
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-setup/sfdx-setup-enable-devhub.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-setup-enable-devhub.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 096134990cdb5a5337d38b460a4cf045fbebef5be217af1187d7554d5e5b4a67
products:
  - Salesforce Platform
---

# Select and Enable a Dev Hub Org

The Dev Hub lets you create scratch orgs, unlocked packages, and second-generation managed packages. Your Dev Hub is also the designated place to manage all your scratch orgs, packages, and namespaces.

| Required Editions                                                                                  |
| -------------------------------------------------------------------------------------------------- |
| Available in: Salesforce Classic and Lightning Experience                                          |
| Dev Hub available in: **Developer**, **Enterprise**, **Performance**, and **Unlimited** Editions   |
| Scratch orgs available in: **Developer**, **Enterprise**, **Group**, and **Professional** Editions |

Determine which org to use as your Dev Hub org, then enable the Dev Hub setting in that org. Dev Hub comprises objects with permissions that allow admins to control the level of access available to a user and an org. If you’re developing an unlocked package that you intend to deploy to other orgs, enable the Dev Hub setting in one of your active production orgs. This ensures that your package is owned by an active org.

All Salesforce ISV and OEM partners should designate their Partner Business Org (PBO) as their Dev Hub org, see [Enable Dev Hub and Second-Generation Managed Packaging](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_pkg_enable_devhub.htm) for more details.

To enable Dev Hub in an org:

1.  Log in as System Administrator to your production, Developer Edition, or trial org.

2.  From Setup, enter `Dev Hub` in the Quick Find box and select **Dev Hub**.

    If you don't see Dev Hub in the Setup menu, make sure that your org is one of the supported editions.

3.  To enable Dev Hub, click **Enable**.

    After you enable Dev Hub, you can’t disable it.

**note:** You can’t enable Dev Hub in a sandbox.

The Dev Hub org instance determines where scratch orgs are created.

- Scratch orgs created from a Dev Hub org in Government Cloud are created on a Government Cloud instance.
- Scratch orgs created from a Dev Hub org in Hyperforce are created on a Hyperforce instance.

Consider these factors if you select a trial or Developer Edition org as your Dev Hub.

- You can create up to six scratch orgs and package versions per day, with a maximum of three active scratch orgs.
- Trial orgs expire on their expiration date.
- Developer Edition orgs can expire due to inactivity.
- Package versions are associated with your Dev Hub org. When a trial or Developer Edition org expires, you lose access to the package versions.
