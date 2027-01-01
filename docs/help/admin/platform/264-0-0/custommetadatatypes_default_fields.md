---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b4591e64d7da860a545f50a38f0c18e5987a1c03944c3b9af1a04bf96ecb6f3c
title: Reference Custom Metadata Type Records in Default Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/custommetadatatypes_default_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.custommetadatatypes_default_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e52576fff45342ec30fe0655f36030558a0d69f0d1eb5e40d290eab4e69682ac
description: Default field values make your users more productive and decrease errors by reducing the number of fields to fill in manually. Reference a custom metadata type record in a default value. If a default field value changes, you can update it in the custom metadata type instead of updating multiple field references.
products:
  - Salesforce Platform
release: "264"
---
# Reference Custom Metadata Type Records in Default Values

Default field values make your users more productive and decrease errors by reducing the number of fields to fill in manually. Reference a custom metadata type record in a default value. If a default field value changes, you can update it in the custom metadata type instead of updating multiple field references.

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
            <p>Available in: <strong>Enterprise</strong>, <strong>Performance</strong>,
              <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
            </p>
            <p style="margin-bottom:0;">You can create, edit,
              and delete custom metadata type records from installed packages in:
              <strong>Group</strong> and <strong>Professional</strong> Editions
            </p>
          </td>

        </tr>
      </tbody>
    </table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/images/icon_example.png)

Example Let’s say that your organization applies different discount rates to opportunities. Here’s how you create the custom metadata field value.

- Create a custom metadata type. In this example, we name it DiscountPercent.
- Create a custom field for your type named discount.
- Create a record, and name it IT.
- Create a custom field on the Opportunities object, and name it Discount Rate.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/images/icon_note.png)

Note The formula editor doesn’t include custom metadata field types. Reference the custom metadata field value manually. The `TEXT()` function for picklists isn’t supported.

When done, you can reference the custom metadata field value as a default value to populate the Discount Rate field. The syntax is:

```
$CustomMetadata.CustomMetadataTypeAPIName.RecordAPIName.FieldAPIName
```

Use the correct suffixes. For the custom metadata type, use `__mdt`. For fields, use `__c`. Records require no suffix. Our example looks like this:

```
$CustomMetadata.DiscountPercent__mdt.IT.discount__c
```

When the maximum discount amount changes, you can make the update in one location.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/images/icon_tip.png)

Tip Remember that users can override default values if you don’t make the field settings read-only.

#### See Also

- [Custom Metadata Types](https://help.salesforce.com/s/articleView?id=platform.custommetadatatypes_overview.htm&release=264.0.0&type=5 "You can create your own declarative developer frameworks for internal teams, partners, and customers. Rather than building apps from data, you can build apps that are defined and driven by their own types of metadata. Metadata is the information that describes the configuration of each customer’s organization.")