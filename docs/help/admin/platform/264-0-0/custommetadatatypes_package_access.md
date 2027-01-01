---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fe8e11140426c995d6c290fdb221e29ec5779536bd028e79d5e46e5a845bd292
title: Access Rules When Packaging Custom Metadata Types and Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/custommetadatatypes_package_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.custommetadatatypes_package_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cceebc703fcd7efd1ca5dd7c518b1bd6a65a9d760aae1349862c0fd4affcc564
description: Understand the access rules when you develop a managed package that contains or reads custom metadata types and records.
products:
  - Salesforce Platform
release: "264"
---
# Access Rules When Packaging Custom Metadata Types and Records

Understand the access rules when you develop a managed package that contains or reads custom metadata types and records.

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

When you create a custom metadata type, the package type and the Visibility field determine whether the custom metadata type is public or private. You can only create protected custom metadata types in a developer or scratch org that are then deployed in a managed package.

When a custom metadata type is package-level protected using 2GP, records are only accessible from code within that managed package. Also the subscriber, and other packages, even within the same namespace, can’t access the custom metadata type or its records. A 2GP can only be created through the Salesforce DX command-line interface (SFDX CLI).

To enable package-level protection for a custom metadata type, set the Visibility field to PackageProtected declaratively, or using metadata API.

When a custom metadata type is namespace protected, code that’s in the same namespace as the custom metadata types can read the records. Code that’s in a namespace that doesn’t contain either the type or the protected record can’t read the protected records. To set the accessibility of a package as namespace protected, set the Visibility field to Protected declaratively, or using metadata API.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/images/icon_warning.png)

Warning Protected custom metadata types behave like public custom metadata types when they’re outside of a managed package. Public custom metadata types are readable for all profiles, including the guest user. Don’t store secrets, personally identifying information, or any private data in these records. Use protected custom metadata types only in managed packages. Outside of a managed package, use named credentials or encrypted custom fields to store secrets like OAuth tokens, passwords, and other confidential material.

When a type is public, you can’t convert it to protected. The subscriber can’t create records of a protected type.

If you change a type from protected to public, its protected records remain protected, and all other records become public. If you use Setup to create a record on a protected type, **Protected Component** is selected by default.

After a managed package is released, subsequent versions of the package can be changed to a less restrictive protection level. For example, a package protected custom metadata type can be re-released as namespace protected. However, you can’t change the protection level to be more restrictive after it has been released in a managed package.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.003300330033%">
          <col style="width:66.996699669967%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33448e128">Entity</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33448e131">Accessibility</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d33448e128 ">Package Creator Org</td>

            <td data-label="Accessibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d33448e131 ">
              <ul>
                <li>Admins in the org developing the package can create a custom metadata record in their
                  own package, regardless of the location of the record’s corresponding type. If an admin
                  adds the record to the package, the record is deployed to the subscriber org.</li>

                <li>Package creator orgs can delete protected managed released records in the org in which
                  they were created, even if the corresponding type was created in a different org. When
                  subscribers upgrade, the records are deleted from the subscriber org.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d33448e128 ">Metadata API Callout</td>

            <td data-label="Accessibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d33448e131 ">Metadata API callouts behave as if they’re executed by the subscriber org code. As a
              result, someone can use a callout to view or change all records created by the subscriber
              org. However, the callout is used only to view or change the public records of installed
              managed packages. Configure a remote site setting to the subscriber’s Metadata API endpoint
              to use the Metadata API in the subscriber’s org.</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d33448e128 ">Metadata in Apex</td>

            <td data-label="Accessibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d33448e131 ">Metadata in Apex callouts behave as if they’re executed by subscriber org code. As a
              result, someone can use a callout to view or change all records created by the subscriber
              org. The callout can be used to view or change the public and protected records of installed
              managed packages. </td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d33448e128 ">Record Creator</td>

            <td data-label="Accessibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d33448e131 ">
              <ul>
                <li>When you create a protected custom metadata record in your org, only your code, code
                  from unmanaged packages, and code from the same namespace can access the record.</li>

                <li>Record creators can create an unpackaged record using a Metadata API callout, even from
                  managed code. Managed-installed code needs a remote site setting configured to execute all
                  callouts. However, creators and subscribers can’t create a custom metadata record in an
                  installed managed package using the Metadata API.</li>

                <li>If a field of a custom metadata type is upgradeable, the record creator can change the
                  record’s field value in the creator’s own org. Then, the record creator can upload a new
                  version of the package, even if a different org created the type. If the record is in a
                  managed package, these changes are propagated to the subscriber org when the org upgrades
                  to a new version.</li>

                <li>If a field is subscriber controlled, subscribers can also change the value in their own
                  org. If the record is in a managed package, the new field value is propagated only to new
                  package subscribers. Existing subscribers that upgrade to the latest version of the
                  package don’t get the new field value.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d33448e128 ">Subscriber Org</td>

            <td data-label="Accessibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d33448e131 ">If a field is subscriber controlled, subscribers can also change the value in their
              own org. If the record is in a managed package, the new field value is propagated only to
              Subscriber Org new package subscribers. Existing subscribers that upgrade to the latest
              version of the package don’t get the new field value.</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" style="vertical-align:top;" headers="d33448e128 ">SQL Queries in Apex</td>

            <td data-label="Accessibility" class="slds-cell-wrap" style="vertical-align:top;" headers="d33448e131 ">
              <p>You can use SOQL queries in your Apex code to view a custom metadata record only if at
                least one of the following conditions is true.</p>
              <ul>
                <li>The record is public.</li>
                <li>Your Apex code is in the same package as the custom metadata type.</li>
                <li>Your Apex code is in the same package as the record.</li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Package Custom Metadata Types and Records](https://help.salesforce.com/s/articleView?id=platform.custommetadatatypes_package_install.htm&release=264.0.0&type=5 "You can package custom metadata types and records in unmanaged packages, managed packages, or managed package extensions. Your packages can then be installed in Professional, Developer, Enterprise, Performance, Unlimited, and Database.com Edition organizations.")
- [_Metadata API Developer Guide:_ CustomObject](https://https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm)
- [_Second-Generation Managed Packaging Developer Guide:_ Namespaces](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_dev2gp_plan_namespaces.htm)