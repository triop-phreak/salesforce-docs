---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2887d860823d5628c72368556d72b5b6d5aa3dda9075fa9f5a0d046ae85ec9f1
title: About Package Conversion and Package Migration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/first-generation/migration-get-started.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg1-dev/guide/migration-get-started.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ecadd940e6777b8c6cb403d68a2730dca3d957ec3d537bd610dacefe5bbf59b1
products:
  - AppExchange
---

# About Package Conversion and Package Migration

There are two main stages involved in package migrations. It starts with package conversion and ends with package migration.

Package conversion takes a managed-released 1GP package version, and creates a 2GP package version with identical metadata. As you explore the package conversion process, you can convert a package to 2GP and still continue your 1GP package development.

After a package conversion completes:

- The original managed 1GP package is unaltered.
- You have both your original managed 1GP package version and a new managed 2GP package version.

Package migration is the process of upgrading your existing 1GP subscribers to the new 2GP package. During package migration there’s no change in package metadata or customer data associated with the package.

Let's look at an example scenario.

![Graphic displays the package conversion flow](https://developer.salesforce.com/media/pkg1_dev/migration_conversion_states.png)

1. The package conversion process takes the latest released major.minor of Acme's 1GP managed package (4.0) and converts it into a 2GP managed package version with the same major.minor version number (4.0).

After package conversion, Acme has a new 2GP managed package version 4.0, and the metadata in both their 1GP and 2GP package versions are identical.

2. Package migration occurs when a 1GP managed package installed in a subscriber org is migrated to the corresponding converted 2GP package.

To migrate a subscriber to the managed 2GP package version, the major.minor version of the managed 2GP and the installed managed 1GP must match. In the example in the diagram, Subscriber A has version 4.0 of Acme's 1GP package installed, and after migration Subscriber A has version 4.0 of Acme's 2GP package installed. Moving forward, if Acme decides to release version 4.2, they must use a 2GP package version to upgrade migrated subscribers to version 4.2.
