---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 174129d69c1f167602a15bdc2f6a206a0ed939b8e3ca4cb7128535bbb83cb0bc
title: ApexClass
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-apexclass.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-apexclass.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4167eacb1a4304fc1d391a61393be0d01b45a9d72b3cb75251237e36646e8081
products:
  - Salesforce Platform
---

# ApexClass

Represents an Apex class. An Apex class is a template or blueprint from which Apex objects are created. Classes consist of other classes, user-defined methods, variables, exception types, and static initialization code.

For more information, see the [Lightning Platform Apex Code Developer's Guide](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/).

**note:** By default, you can’t deploy updates to an Apex class if there are one or more active jobs for that class. To deploy updates in this case, do one of the following.

- Cancel Apex jobs before deploying changes to Apex code. Reschedule the jobs after the deployment.
- Enable deployments with Apex jobs in the Salesforce user interface in the Deployment Settings page.

## Parent Type

This type extends [MetadataWithContent](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadatawithcontent.md) and inherits its fields.

## Supported Calls

All Metadata API calls except CRUD-Based Calls, which prevents deployment outside of proper deployment lifecycle and test-execution constraints.

## File Suffix and Directory Location

The file suffix is `.cls` for the class file. The accompanying metadata file is named `ClassName.cls-meta.xml`.

Apex classes are stored in the `classes` folder in the corresponding package directory.

## Version

Apex classes are available in API version 10.0 and later.

## Fields

### apiVersion

- **Type:** double
- **Required:** Yes
- **Description:** The API version for this class. Every class has an API version specified at creation.

### content

- **Type:** base64Binary
- **Required:** No
- **Description:** The Apex class definition. Base 64-encoded binary data. Before making an API call, client applications must encode the binary attachment data as base64. Upon receiving a response, client applications must decode the base64 data to binary. This conversion is handled for you by a SOAP client. This field is inherited from the [MetadataWithContent](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadatawithcontent.md) component.

### fullName

- **Type:** string
- **Required:** No
- **Description:** The Apex class name. The name can only contain characters, letters, and the underscore (_) character, must start with a letter, and can’t end with an underscore or contain two consecutive underscore characters. This field is inherited from the [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) component.

### packageVersions

- **Type:** [PackageVersion[]](#packageversion-type)
- **Required:** No
- **Introduced:** API version 16.0
- **Description:** The list of installed managed package versions that are referenced by this Apex class.

For more information about managed packages, see [Second-Generation Managed Packages](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_dev2gp.htm) in the Salesforce DX Developer Guide.

### status

- **Type:** ApexCodeUnitStatus (enumeration of type string)
- **Required:** Yes
- **Description:** The status of the Apex class. The following string values are valid:

ApexCodeUnitStatus includes an `Inactive` option, but it’s only supported for [ApexTrigger](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-apextrigger.md); it isn’t supported for ApexClass.
- **Possible values:**
  - **Active** — The class is active.
  - **Deleted** — The class is marked for deletion. This value is useful for managed packages, because it allows a class to be deleted when a managed package is updated.

## PackageVersion Type

PackageVersion identifies a version of a managed package. A package version is a number that identifies the set of components included in a package. The version number has the format `majorNumber.minorNumber.patchNumber` (for example, 2.1.3). The major and minor numbers increase to a chosen value during every major release. The `patchNumber` is generated and updated only for a patch release. It’s available in API version 16.0 and later.

See [Set Package Versions for Apex Classes and Triggers](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_manpkgs_subscriber_version.htm) in the Apex Developer Guide.

### Fields

#### majorNumber

- **Type:** int
- **Required:** Yes
- **Description:** Required. The major number of the package version. A package version number has a `majorNumber.minorNumber` format.

#### minorNumber

- **Type:** int
- **Required:** Yes
- **Description:** Required. The minor number of the package version. A package version number has a `majorNumber.minorNumber` format.

#### namespace

- **Type:** string
- **Required:** No
- **Description:** Required. In a packaging context, a namespace prefix is a one to 15-character alphanumeric identifier that distinguishes your package and its contents from packages of other developers on AppExchange. Namespace prefixes are case-insensitive. For example, ABC and abc aren’t recognized as unique. Your namespace prefix must be globally unique across all Salesforce orgs.

Salesforce automatically prepends your namespace prefix, followed by two underscores (“__”), to all unique component names in your Salesforce organization. A unique package component is one that requires a name that no other component has within Salesforce, such as custom objects, custom fields, custom links, s-controls, and validation rules. For more information about namespaces, see [Create and Register Your Namespace](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp_create_namespace.htm) in the Second-Generation Managed Packaging Developer Guide.

#### packageId

- **Type:** string
- **Required:** No

## Declarative Metadata Sample Definition

The following sample creates the `MyhelloWorld.cls` class, and the corresponding `MyHelloWorld.cls-meta.xml` metadata file.

`MyHelloWorld.cls` file:

```
public class MyHelloWorld {
// This method updates the Hello field on a list
// of accounts.
public static void addHelloWorld(Account[] accs){
	for (Account a:accs){
		if (a.Hello__c != 'World')
		a.Hello__c = 'World';
		}
	}
}
```

`MyHelloWorld.cls-meta.xml`:

```
<?xml version="1.0" encoding="UTF-8"?>
<ApexClass xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiVersion>68.0</apiVersion>
</ApexClass>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

