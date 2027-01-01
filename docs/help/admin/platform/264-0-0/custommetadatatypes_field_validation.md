---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67afd775f46fee80734956791cb2f0c595437087c74880bad603c14746c2f3cb
title: Custom Metadata Type Fields and Validation Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/custommetadatatypes_field_validation.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.custommetadatatypes_field_validation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 880d4532911d2e42924e3a3aaa119eb44a75857404c29a7b9519a41556b34d2b
description: You can use validation rules with fields in custom metadata types, including relationship fields. Keep these tips in mind as you do.
products:
  - Salesforce Platform
release: "264"
---
# Custom Metadata Type Fields and Validation Rules

You can use validation rules with fields in custom metadata types, including relationship fields. Keep these tips in mind as you do.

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

You can use validation rules within custom metadata types just as you would for non-custom types. If you use relationship fields, you can use validation between two custom metadata types. You can also use them on the following targets:

  
| Field | Entity Definition | Field Definition |
| --- | --- | --- |
| Data Type | \- | ![Checkmark.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/extend_code/images/checkmark_16x16.png) |
| Developer Name | ![Checkmark.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/extend_code/images/checkmark_16x16.png) | ![Checkmark.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/extend_code/images/checkmark_16x16.png) |
| Namespace Prefix | ![Checkmark.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/extend_code/images/checkmark_16x16.png) | ![Checkmark.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/extend_code/images/checkmark_16x16.png) |
| Qualified API Name | ![Checkmark.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/extend_code/images/checkmark_16x16.png) | ![Checkmark.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/extend_code/images/checkmark_16x16.png) |

For example, let’s say you create a custom metadata type named Employee Records. The type contains the relationship field `Feedback__c`, which has an entity relationship. You can create a rule that traverses the relationship to check if the related object or field is a custom object or field.

```
EQUALS(RIGHT(Feedback__r.QualifiedApiName, 3), '__c')
```

The syntax is like any other validation rule, but instead of choosing a field, you select the entity relationship field that you created.

#### See Also

- [Custom Metadata Type Fields](https://help.salesforce.com/s/articleView?id=platform.custommetadatatypes_fields.htm&release=264.0.0&type=5 "Similar to a custom object or custom setting, a custom metadata type has a list of custom fields that represent aspects of the metadata.")
- [Validation Rules](https://help.salesforce.com/s/articleView?id=platform.fields_about_field_validation.htm&type=5&language=en_US)
- [Custom Metadata Types and Validation Rule Formulas](https://help.salesforce.com/s/articleView?id=platform.custommetadatatypes_validation_rules.htm&release=264.0.0&type=5 "Use custom metadata records to store validation rule record values. Then, reference the records directly within validation rules and eliminate the need to add the same values into different validation rules. Using packaging? You can define the logic and leave customization to a subscriber.")