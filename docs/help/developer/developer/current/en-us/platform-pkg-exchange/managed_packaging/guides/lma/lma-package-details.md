---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 96aea6201af89eff6471b83482962e02146da75c9b25f50875b180a27122ccb7
title: Package and Package Version Object Fields
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/lma/lma-package-details.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg2-dev/guide/lma-package-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a6ca793666eaf1e597033c4cb092fca497c931f53b80e1df117684363b897f45
products:
  - AppExchange
---

# Package and Package Version Object Fields

The License Management App (LMA) includes a Package custom object and a Package Version custom object. These objects display details about each 1GP or 2GP package and package version you’ve listed on AgentExchange.

To view details about a package record, from the LMA, select the **Packages** tab, and then select the package name. You can view package versions in the Package Version related list.

**note:** The LMA creates the package records, which contain critical information for tracking your licenses and packages. Treat these fields as read-only and ensure that your object permissions protect package records.

| Package Custom Object Fields | Description                                                                                                                          |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Developer Name               | The name of the org that owns the package. For 1GP, the org name is the packaging org. For 2GP, it’s the Dev Hub org.                |
| Developer Org ID             | The 18-character ID of the org that owns the package. For 1GP, the org ID is the packaging org ID. For 2GP, it’s the Dev Hub org ID. |
| Last License Refresh         | The date when the License Refresh tool was last run.                                                                                 |
| Latest Version               | The most recent package version you’ve released.                                                                                     |
| Lead Manager                 | The owner of the lead records that the LMA creates when a customer installs your package.                                            |
| Next Available Refresh       | The date when the License Refresh tool can be run again.                                                                             |
| Owner                        | The LMA owns all package records.                                                                                                    |
| Package ID                   | The 18-character ID that identifies the package. This ID starts with 033.                                                            |
| Package Name                 | The name you specified when you created the package.                                                                                 |

| Package Version Object Fields | Description                                                         |
| ----------------------------- | ------------------------------------------------------------------- |
| Package                       | The package name and links to the package record’s detail page.     |
| Package Version Name          | The name you specified when you created the package version.        |
| Release Date                  | The date you created this package version.                          |
| Version Number                | The version number in major.minor.patch format. For example, 3.1.0. |
| Version ID                    | The 18-character ID of this package version.                        |
