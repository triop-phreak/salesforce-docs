---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f7bc186560b934b4a32411a6ade811d36da85273c8240028de49b0a5e8a4487
title: ApexTestSuite
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-apextestsuite.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-apextestsuite.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bcf9c3e835e4f53d1292aed645955454a2412a0d70ecf998af72c27a208d5120
products:
  - Salesforce Platform
---

# ApexTestSuite

Represents a suite of Apex test classes to include in a test run.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ApexTestSuite components have the suffix `.testSuite` and are stored in the `testSuites` folder.

## Version

Introduced in API version 38.0.

## Fields

### testClassName

- **Type:** string[]
- **Required:** No
- **Description:** A list of Apex test classes, specified by name, to include in this test suite.

## Declarative Metadata Sample Definition

To include namespaced tests in an Apex test suite, specify each namespace individually. Local Apex tests consist of all tests in the org that don’t originate from managed packages.

```
<?xml version="1.0" encoding="UTF-8"?>
<ApexTestSuite xmlns="http://soap.sforce.com/2006/04/metadata">
   <testClassName>LocalTestClass</testClassName>
      <!-- LocalTestClass adds the test class named LocalTestClass. -->
   <testClassName>A*Class</testClassName>
      <!-- A*Class adds AClass, AnotherClass, AwesomeClass, and so on. -->
   <testClassName>Namespace1.NamespacedTestClass</testClassName>
   <testClassName>*</testClassName> <!-- Adds all local tests. -->
   <testClassName>Namespace1.*</testClassName> <!-- Adds all tests in Namespace1. -->
   <testClassName>Namespace2.*</testClassName> <!-- Adds all tests in Namespace2. -->
</ApexTestSuite>
```

These syntaxes are supported in `package.xml`. If the test classes in your suites are already present in the target org, you can omit the `ApexClass` type in `package.xml`.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
   <types>
      <members>*</members>
      <name>ApexClass</name>
   </types>
   <types>
      <members>*</members>
      <name>ApexTestSuite</name>
   </types>
   <version>38.0</version>
</Package>
```

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
   <types>
      <members>*</members>
      <name>ApexClass</name>
   </types>
   <types>
      <members>Suite1</members>
      <members>Suite2</members>
      <name>ApexTestSuite</name>
   </types>
   <version>38.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

