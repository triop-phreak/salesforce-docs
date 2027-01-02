---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eecce7e71bd5e23ac8e31f3c33bb9f8235d3948bc8d9faa2bc7485bc12fe884b
title: Specify Dependencies on Unpackageable Metadata
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/first-generation/migration-unpackageable-md.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg1-dev/guide/migration-unpackageable-md.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 77be2b52a6ab3e3b7aefd3b06b8b73c838b1743b1a4daf218d1545ce12c94fc8
products:
  - AppExchange
---

# Specify Dependencies on Unpackageable Metadata

It’s possible that the managed 1GP package you’re converting includes tests or references to unpackageable metadata.

To ensure your package conversion is successful, references to unpackageable metadata must be specified in your [project configuration file](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev2gp_config_file.htm). If you followed the steps in [Convert Your Managed 1GP Package to 2GP](https://developer.salesforce.com/docs/atlas.en-us.pkg1_dev.meta/pkg1_dev/migration_conversion_workflow.htm), you created a Salesforce DX project in step three. When you create a Salesforce DX project, the project configuration file (`sfdx-project.json`) is automatically created.

If you think you may have these kinds of references, review [Specify Unpackaged Metadata for Package Version Creation Tests](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp_unpackaged_md.htm) and [Reference Standard Value Sets by Specifying a Seed Metadata Directory.](https://help.salesforce.com/s/articleView?id=release-notes.rn_packaging_standard_value_sets.htm&release=244&type=5) In [Migrating Your Subscribers from 1GP to 2GP](https://developer.salesforce.com/docs/atlas.en-us.pkg1_dev.meta/pkg1_dev/migration_pkg_migration_workflow.htm), we share when in the conversion workflow to specify unpackageable metadata.
