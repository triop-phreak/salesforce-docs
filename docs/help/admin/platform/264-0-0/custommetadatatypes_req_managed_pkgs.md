---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21140b7eba2160dd01fe0912537f058b3dd23704f792bd77c8001aaff4ddb5ba
title: Considerations for Custom Metadata Type Packages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/custommetadatatypes_req_managed_pkgs.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.custommetadatatypes_req_managed_pkgs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d175ae64ad4495389f83228157daa1ff03731dfdf9a990a127b6d09382b335cb
description: Be aware of the behaviors for packages that contain custom metadata types.
products:
  - Salesforce Platform
release: "264"
---
# Considerations for Custom Metadata Type Packages

Be aware of the behaviors for packages that contain custom metadata types.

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
            <p>Protected custom metadata types in managed packages are available in: <strong>Developer</strong>
              Edition and scratch orgs</p>
            <p>Package uploads and installs are available in <strong>Group</strong>,
              <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
            </p>
            <p style="margin-bottom:0;">Create, edit, and delete custom metadata type records from installed packages
              <strong>Group</strong> and <strong>Professional</strong> Editions
            </p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/images/icon_note.png)

Note We recommend that you keep sensitive custom metadata types such as secrets, personally identifying information, or any private data in their own managed package and set their Visibility to package protected for security.

## Types and Records

After you upload a Managed - Released package that contains a custom metadata type, you can’t change a public custom metadata record or type in the package to protected. But you can change protected records and types to public, or change package protected types to namespace protected.

## Fields

After you upload a Managed - Released package that contains a custom metadata type, you can’t:

- Add required fields to the custom metadata type.
- Set non-required fields to required.
- Delete custom fields that are in the uploaded version of the package. If you add a custom field after the upload, you can still delete it until you upload a new Managed - Released version.
- Change the manageability of any custom field in the package.

## Visibility

- Custom metadata types with Visibility set to protected aren’t visible to flows in a subscriber org.
- If you increase the visibility of a custom metadata type, you can’t later decrease the visibility. For example, if you change the visibility from **Only Apex code in the same managed package can see the type** to **All Apex code and APIs can use the type, and it’s visible in Setup**, you can’t change it later.

#### See Also

- [Package Custom Metadata Types and Records](https://help.salesforce.com/s/articleView?id=platform.custommetadatatypes_package_install.htm&release=264.0.0&type=5 "You can package custom metadata types and records in unmanaged packages, managed packages, or managed package extensions. Your packages can then be installed in Professional, Developer, Enterprise, Performance, Unlimited, and Database.com Edition organizations.")