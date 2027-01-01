---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f8e7d84d33e4f8da3980fdcd0390b10544dc5617eddbe54c37455739c894030
title: Add Custom Metadata Type Fields to Existing Packages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/custommetadatatypes_add_fields_packages.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.custommetadatatypes_add_fields_packages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6b148ce63ab598eee17c473b53845980134173ddeeabbd30c43d7bfced06ed2
description: Custom metadata type fields can’t be added directly to a custom metadata type that’s in an installed managed package.
products:
  - Salesforce Platform
release: "264"
---
# Add Custom Metadata Type Fields to Existing Packages

Custom metadata type fields can’t be added directly to a custom metadata type that’s in an installed managed package.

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

To add fields,

1. Create a new unmanaged custom metadata type in your Salesforce org.
2. Add the new custom fields to the unmanaged type.
3. Use an entity relationship field to map the new unmanaged type to the managed type.
    1. Create a **Metadata Relationship** field.
    2. For Related To, select **Entity Definition**.
    3. On the New Custom Field page, check **Required** and **Unique**.
    4. Save the custom field.
4. Query the managed type to join the unmanaged type to the results and add the fields to the result set.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/images/icon_example.png)

Example You can use two methods to query across the relationship in SOQL: a right-join from the new object that adds new custom fields, or a left-join from the parent object. For example,

Right join:

```
select ManagedCmt__r.Id, ManagedCmt__r.MasterLabel, AnotherField__c from ExtraFieldsCmt__mdt
```

Left join:

```
select Id, MasterLabel, (SELECT AnotherField__c FROM ExtraFieldsCmts__r) from ManagedCmt__mdt
```