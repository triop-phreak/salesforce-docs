---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fcfc14628b96604893e82111c145e3f48dd7961f34fcc4b62d5a2fe9432087d6
title: Delete Components from Managed Packages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-packaging-delete.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-packaging-delete.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7838ccb7c6286c219ba12f6f4bf3078bd552a08b977bfb024f26794c599e1d62
products:
  - Salesforce Platform
---
# Delete Components from Managed Packages

After you’ve released a managed package, you may decide to refactor the package and delete a component. It’s your responsibility to educate your customers about the potential impact from any components you delete. In the Release Notes for your upgraded package, list all custom components you’ve deleted and notify customers of any necessary actions.

**note:** To enable component deletion in your packaging org, log a case in the [Partner Community](https://partners.salesforce.com/).

To delete a component from a managed package:

1.  From Setup, enter `Lightning Components` in the Quick Find box.
2.  Select **Lightning Components**.
3.  Click **Del** for the component that you want to delete.

    ![Lightning Components in Setup](https://developer.salesforce.com/media/delete_from_managed_package.png)

**note:** When you remove a Lightning web component from a package, the component remains in a subscriber’s org after they install the upgraded package. The administrator of the subscriber’s org can delete the component, if desired.

AppExchange partners have two types of managed packaging to choose from, second-generation managed packaging (2GP) and first-generation managed packaging (1GP). We recommend using 2GP for all new managed packages. To delete components from your managed package, follow these guidelines.

- Delete components from your 2GP by removing them from your package directory and then [create a new package version](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp_create_pkg_ver.htm).
- Delete components from your 1GP by [deleting them from your 1GP packaging org](https://developer.salesforce.com/docs/atlas.en-us.pkg1_dev.meta/pkg1_dev/viewing_deleted_components.htm).
