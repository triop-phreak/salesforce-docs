---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fffa5250ca23ecf8c5c0e80ea34d9da94cc2e9154eb555ba288e1bdea5c7b92f
title: Version Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/version/apex-methods-system-version.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-version.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2fc8cf5408057845cbb3b3decd4d6786fe5400b864bcef57b33a9a7912889b65
products:
  - Salesforce Platform
---

# Version Class

Use the Version methods to get the version of a first-generation managed package (1GP) or a migrated second-generation managed package (2GP), and to compare package versions.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

A package version is a number that identifies the set of components uploaded in a package. The version number has the format _majorNumber.minorNumber.patchNumber_ (for example, 2.1.3). The major and minor numbers increase to a chosen value during every major release. The _patchNumber_ is generated and updated only for a patch release.

A called component can check the version against which the caller was compiled using the [`System.requestVersion`](https://developer.salesforce.com/docs/platform/apex-ref/references/system/apex-methods-system-system.md#requestversion) method and behave differently depending on the caller’s expectations. This allows you to continue to support existing behavior in classes and triggers in previous package versions while continuing to evolve the code.

The value returned by the `System.requestVersion` method is an instance of this class with a two-part version number containing a major and a minor number. Since the `System.requestVersion` method doesn’t return a patch number, the patch number in the returned Version object is null.

The `System.Version` class can also hold also a three-part version number that includes a patch number.

See [Version Apex Code Behavior](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-manpkgs-behavior.html) in the *Apex Developer Guide*.

## Example

This example shows how to use the methods in this class, along with the `requestVersion` method, to determine the managed package version of the code that is calling your package.


```apex
if (System.requestVersion() == new Version(1,0))
{
    // Do something
}
if ((System.requestVersion().major() == 1) 
     && (System.requestVersion().minor() > 0)
     && (System.requestVersion().minor() <=9))
{
    // Do something different for versions 1.1 to 1.9
}
else if (System.requestVersion().compareTo(new Version(2,0)) >= 0)
{
    // Do something completely different for versions 2.0 or greater
}

```

-   **[Version Constructors](#version-constructors)**  

-   **[Version Methods](#version-methods)**  


## Version Constructors

The following are constructors for `Version`.

-   **[Version(major, minor)](#versionmajor-minor)**  


    Creates a new instance of the `Version` class as a two-part package version using the specified major and minor version numbers.

-   **[Version(major, minor, patch)](#versionmajor-minor-patch)**  


    Creates a new instance of the `Version` class as a three-part package version using the specified major, minor, and patch version numbers.


### Version(major, minor)

Creates a new instance of the `Version` class as a two-part package version using the specified major and minor version numbers.

#### Signature

`public Version(Integer major, Integer minor)`



#### Parameters

-   **_major_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

    The major version number.

-   **_minor_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

    The minor version number.


### Version(major, minor, patch)

Creates a new instance of the `Version` class as a three-part package version using the specified major, minor, and patch version numbers.

#### Signature

`public Version(Integer major, Integer minor, Integer patch)`



#### Parameters

-   **_major_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

    The major version number.

-   **_minor_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

    The minor version number.

-   **_patch_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

    The patch version number.


## Version Methods

The following are methods for `Version`. All are instance methods.

-   **[compareTo(version)](#comparetoversion)**  


    Compares the current version with the specified version.

-   **[major()](#major)**  


    Returns the major package version of the of the calling code.

-   **[minor()](#minor)**  


    Returns the minor package version of the calling code.

-   **[patch()](#patch)**  


    Returns the patch package version of the calling code or `null` if there is no patch version.


### compareTo(version)

Compares the current version with the specified version.

#### Signature

`public Integer compareTo(System.Version version)`



#### Parameters

-   **_version_**:

    Type: [System.Version](#version-class)


#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

Returns one of the following values:

-   zero if the current package version is equal to the specified package version
-   an Integer value greater than zero if the current package version is greater than the specified package version
-   an Integer value less than zero if the current package version is less than the specified package version

#### Usage

If a two-part version is being compared to a three-part version, the patch number is ignored and the comparison is based only on the major and minor numbers.

### major()

Returns the major package version of the of the calling code.

#### Signature

`public Integer major()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### minor()

Returns the minor package version of the calling code.

#### Signature

`public Integer minor()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

### patch()

Returns the patch package version of the calling code or `null` if there is no patch version.

#### Signature

`public Integer patch()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class)

