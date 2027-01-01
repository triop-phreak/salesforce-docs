---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c26504ccd565827e5a05a51acdfe0d4c8ada10682e0673621bda2fc984349a2d
title: Custom Metadata Types and Advanced Formula Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/custommetadatatypes_formula_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.custommetadatatypes_formula_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0904d1195ab6cca3157c4823ed5b017127cf663dddc5ff39a653ce406f37fd29
description: When you create a custom metadata type, you can reference its values in an advanced formula field. If a field value changes, you can update it in the custom metadata type instead of changing multiple, hard-coded formulas. If you use packaging, define the logic you want and allow your subscribers to customize the details.
products:
  - Salesforce Platform
release: "264"
---
# Custom Metadata Types and Advanced Formula Fields

When you create a custom metadata type, you can reference its values in an advanced formula field. If a field value changes, you can update it in the custom metadata type instead of changing multiple, hard-coded formulas. If you use packaging, define the logic you want and allow your subscribers to customize the details.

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
            <p>Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and
              <strong>Developer</strong> Editions
            </p>
            <p style="margin-bottom:0;">You can create, edit, and delete custom metadata type
              records from installed packages in: <strong>Group</strong> and <strong>Professional</strong>
              Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/images/icon_example.png)

Example Let’s say that you want to validate that the amount in the Account object’s Annual Revenue field is greater than 0 and does not exceed $100 billion.

- Create a custom metadata type. In this example, we name it Min and Max Amounts.
- Create two custom fields for your type named Minimum Revenue and Maximum Revenue.
- Create a record, and name it FY19.

Now reference the custom metadata record in a formula field. The syntax is:

```
$CustomMetadata.CustomMetadataTypeAPIName.RecordAPIName.FieldAPIName
```

Use the correct suffixes. For the custom metadata type, use `__mdt`. For fields, use `__c`. Records require no suffix.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/images/icon_note.png)

Note Long text area fields aren't supported in formula references.

Your formula might look like this:

```
OR(
   AnnualRevenue < CustomMetadata.AnnualRevenue__mdt.Annual_Revenue.Minimum_Revenue__c,
   AnnualRevenue > $CustomMetadata.AnnualRevenue__mdt.Annual_Revenue.Maximum_Revenue__c
)
```

If the minimum and maximum amounts change, make the edit in the custom metadata record instead of in multiple formulas.

#### See Also

- [Custom Metadata Types](https://help.salesforce.com/s/articleView?id=platform.custommetadatatypes_overview.htm&release=264.0.0&type=5 "You can create your own declarative developer frameworks for internal teams, partners, and customers. Rather than building apps from data, you can build apps that are defined and driven by their own types of metadata. Metadata is the information that describes the configuration of each customer’s organization.")
- [Custom Metadata Type Fields](https://help.salesforce.com/s/articleView?id=platform.custommetadatatypes_fields.htm&release=264.0.0&type=5 "Similar to a custom object or custom setting, a custom metadata type has a list of custom fields that represent aspects of the metadata.")