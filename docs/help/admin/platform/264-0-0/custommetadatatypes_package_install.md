---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d22917028379b9e77cc1cf4b4ba021e134a0b1e0288b97f6ce5179c00f98ea42
title: Package Custom Metadata Types and Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/custommetadatatypes_package_install.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.custommetadatatypes_package_install.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f994dd5b5a4e923ac458cb1267def1a48b3600fe0eb15d1e3925a97212379f3
description: You can package custom metadata types and records in unmanaged packages, managed packages, or managed package extensions. Your packages can then be installed in Professional, Developer, Enterprise, Performance, Unlimited, and Database.com Edition organizations.
products:
  - Salesforce Platform
release: "264"
---
# Package Custom Metadata Types and Records

You can package custom metadata types and records in unmanaged packages, managed packages, or managed package extensions. Your packages can then be installed in Professional, Developer, Enterprise, Performance, Unlimited, and Database.com Edition organizations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Protected custom metadata types in managed packages are available in:
                <strong>Developer</strong> Edition and scratch orgs
              </p>
              <p>Package uploads and installs are
                available in <strong>Group</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>,
                <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
              </p>
              <p style="margin-bottom:0;">Create, edit, and delete
                custom metadata type records from installed packages <strong>Group</strong> and
                <strong>Professional</strong> Editions
              </p>
            </td>

          </tr>
        </tbody>
      </table>

You can add custom metadata types and records to packages using the Lightning Platform user interface. From Setup, enter Packages in the Quick Find box, then select **Packages**, click your package name, and then click **Add**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/images/icon_note.png)

Note You can’t uninstall a package with a custom metadata type if you’ve created your own records of that custom metadata type.

As with all packageable metadata components, you can also add custom metadata types and records to a package by specifying the package’s full name in package.xml. For example, we specify the package in this fragment from Relaxation Gauntlet’s package.xml file.

```markup
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
   <fullName>Relaxation Gauntlet</fullName>
...
```

- **[Add Custom Metadata Type Fields to Existing Packages](https://help.salesforce.com/s/articleView?id=platform.custommetadatatypes_add_fields_packages.htm&release=264.0.0&type=5)**  
    Custom metadata type fields can’t be added directly to a custom metadata type that’s in an installed managed package.
- **[Access Rules When Packaging Custom Metadata Types and Records](https://help.salesforce.com/s/articleView?id=platform.custommetadatatypes_package_access.htm&release=264.0.0&type=5)**  
    Understand the access rules when you develop a managed package that contains or reads custom metadata types and records.
- **[Considerations for Custom Metadata Type Packages](https://help.salesforce.com/s/articleView?id=platform.custommetadatatypes_req_managed_pkgs.htm&release=264.0.0&type=5)**  
    Be aware of the behaviors for packages that contain custom metadata types.

## Add Custom Metadata Types

1. Select the **Custom Metadata Type** component type.
2. Select the custom metadata type you want to add to your package.
3. Click **Add to Package**.

## Add Custom Metadata Records

1. Select the custom metadata type’s label ​from the available component types—for example, `Threat Tier`, or if the type is from a package that you’re extending, `Threat Tier [vacations]`.
2. Select the records to add.
3. Click **Add to Package**.

If you add a record to your package, its corresponding type is automatically added.

For information on packaging and installing, see the [Components Available in Managed Packages](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/packaging_packageable_components.htm#mdc_custom_metadata_types).