---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d157d6c12ea33b9613cee7ee6bdb8bdc48b13dcf7f80caebb3a6fa1e4a6dc80c
title: Metadata Access in Apex Code
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/first-generation/packaging-metadata-in-apex.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg2-dev/guide/packaging-metadata-in-apex.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 63bfabbcdf3d303feafb2370b38113bb81079873bae8cea6c959689e1b42afdb
products:
  - AppExchange
---

# Metadata Access in Apex Code

Use the `Metadata` namespace in Apex to access metadata in your package.

Your package may need to retrieve or modify metadata during installation or update. The `Metadata` namespace in Apex provides classes that represent metadata types, as well as classes that let you retrieve and deploy metadata components to the subscriber org. These considerations apply to metadata in Apex:

- You can create, retrieve, and update metadata components in Apex code, but you can’t delete components.
- You can currently access records of custom metadata types and page layouts in Apex.
- Managed packages not approved by Salesforce can’t access metadata in the subscriber org, unless the subscriber org enables the **Allow metadata deploy by Apex from non-certified Apex package version** org preference. Use this org preference when doing test or beta releases of your managed packages.

If your package accesses metadata during installation or update, or contains a custom setup interface that accesses metadata, you must notify the user. For installs that access metadata, notify the user in the description of your package. The notice should let customers know that your package has the ability to modify the subscriber org’s metadata.

You can write your own notice, or use this sample:

`This package can access and change metadata outside its namespace in the Salesforce org where it’s installed.`

Salesforce verifies the notice during the security review.

For more information, see [Metadata](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_metadata.htm) in the _Apex Developer Guide_.
