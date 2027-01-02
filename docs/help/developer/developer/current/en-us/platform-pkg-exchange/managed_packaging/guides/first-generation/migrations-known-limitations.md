---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f8642f4b50aba98eaeae2cd8e8f7053e31b9670d9f46ac9c639d857093b01cb
title: Considerations for Package Migrations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/first-generation/migrations-known-limitations.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg1-dev/guide/migrations-known-limitations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 30d2d0c45f0ffdcf101e8179f8d3470b040c831f8a7a19f3d7d477c7b083dee1
products:
  - AppExchange
---

# Considerations for Package Migrations

Review these limits and considerations for converting and migrating packages.

1.  Packages converted before June 15, 2025 can’t be promoted or migrated. Instead, run the convert command on your latest package version, and move forward with that package version.

2.  The daily package conversion limit is the same as your Dev Hub org’s scratch org allocation. See [Scratch Org Allocations for Salesforce Partners](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/isv_partner_scratch_org_allocations.htm) for details.

3.  The convert command may fail on your first attempt to convert a package. If this happens, retry again in a few minutes. This issue is most likely to occur if you create a new package for testing purposes, and immediately try to convert that package version.

4.  The package conversion process performs limited validation when creating the managed 2GP package version.


    1.  In some instances the limited validation could mask issues that would otherwise result in package conversion failure.

    2.  You can expect to see cryptic error messages in certain scenarios. Please share those error messages with us so we can improve them.

5.  During migration, the managed 1GP package version installed in the target org has the same version number as the managed 2GP migration package version.

6.  Only package versions created using API version 57 (Spring ’23) or above, can be converted. To promote a package version, it must have been created using API version 64 (Summer ’25) or later.

7.  Large packages containing 20,000+ metadata files aren’t supported at this time.

8.  Packages containing Data Cloud metadata can’t be converted.

9.  After you convert a managed 1GP package to 2GP, you can’t transfer the converted package to another Dev Hub org.
