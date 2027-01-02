---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 50d8320dd0afdce0d6db8c31cfb79a91e885c70f939dbc83211a383082601736
title: "Step 2: Build a Package.xml Manifest"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/guides/introduction/meta-quickstart-retrieve-build-manifest.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-quickstart-retrieve-build-manifest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ed838ce1e80e8b39cfe00ae13624bef7c779513f3777a96c9e149c4420a8015
products:
  - Salesforce Platform
---

# Step 2: Build a Package.xml Manifest

The package.xml manifest file lists the components to retrieve from your org.

## Package.xml Manifest Structure

The package.xml manifest uses Extensible Markup Language (XML) to identify and migrate metadata components. The basic framework of the package.xml manifest is built with `<types>` elements. A `<types>` element specifies which metadata type you want to work with. You can add multiple `<types>` to a package.xml file.

Inside the `<types>` element is the `<name>` element and the `<members>` element. The `<members>` element selects for individual components of a specific type, and the \<name> element selects for metadata component types. To work with a specific component, input the _fullName_ of the component in the `<members>` element.

For example, to retrieve Account components, add Account in the `<members>` element and CustomObject in the `<name>` element in your package.xml. When you issue a retrieve call, you retrieve only the Account component from your org.



```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Account</members>
        <name>CustomObject</name>
    </types>
    <version>68.0</version>
</Package>
```

## Retrieve Custom Objects

To retrieve all components of a metadata type, you don’t specify the _fullName_ of a component. Instead, use the wildcard character \* (asterisk) in the `<members>` tag. Some components, such as standard objects, don’t support \* (asterisk) as a specifier.

To retrieve all custom objects from your org:

1.  (Optional) If you do not have a project folder, use Salesforce CLI to create a new directory that organizes your project. Run this command with your specified project name:

    `sf project generate --name YourProjectName`

2.  Create a file called package.xml in your project.
3.  In your text editor, open the file and paste in this script:



```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>CustomObject</name>
    </types>
    <version>68.0</version>
</Package>
```

Now you have a package.xml file that we can use to retrieve all custom objects. When you develop more on your own, you can retrieve more components from your org with multiple `<types>` elements.

**See Also**

- [Sample package.xml Manifest Files](https://developer.salesforce.com/docs/platform/api-metadata/using/manifest-samples.md)
- [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/platform/api-metadata/using/file-based-zip-file.md)
