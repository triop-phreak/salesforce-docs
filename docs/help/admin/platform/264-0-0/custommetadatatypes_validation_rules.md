---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4cde2d1504c28307dd54c8631562adae72e6e6f10b34139f726ab24ebd8937bd
title: Custom Metadata Types and Validation Rule Formulas
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/custommetadatatypes_validation_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.custommetadatatypes_validation_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c717c3358e9ed243a8fd3c08f0c7940e041f0f5f17e0cc43d50fbd4bb795ebf
description: Use custom metadata records to store validation rule record values. Then, reference the records directly within validation rules and eliminate the need to add the same values into different validation rules. Using packaging? You can define the logic and leave customization to a subscriber.
products:
  - Salesforce Platform
release: "264"
---
# Custom Metadata Types and Validation Rule Formulas

Use custom metadata records to store validation rule record values. Then, reference the records directly within validation rules and eliminate the need to add the same values into different validation rules. Using packaging? You can define the logic and leave customization to a subscriber.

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

Example Consider a validation rule that limits the discount on a brand to 10 percent. When you apply a change in the discount, values within the validation rule need updating. With multiple rules that check the discount amount, you must update all rules. By using custom metadata records within these validation rules, you simply update the discount amount within the custom metadata record without modifying any of the validation rules.

- Create a custom metadata type. In this example, the custom metadata type is named DiscountLimits.
- Create a custom field for your type named maxDiscount.
- Create a record and name it FoodDiscount.

When done, you can reference the custom metadata record in your validation rule. The syntax is:

```
$CustomMetadata.CustomMetadataTypeAPIName.RecordAPIName.FieldAPIName
```

Use the correct suffixes. For the custom metadata type, use `__mdt`. For fields, use `__c`. Records require no suffix. Your validation rule for this example looks like this:

```
Discount > $CustomMetadata.DiscountLimits__mdt.FoodDiscount.maxDiscount__c
```

You can also use the insert field dialog to reference custom metadata records within a validation rule. In Setup, go to management settings for the relevant object.

#### See Also

- [Validation Rules](https://help.salesforce.com/s/articleView?id=platform.fields_about_field_validation.htm&type=5&language=en_US)
- [Custom Metadata Type Fields and Validation Rules](https://help.salesforce.com/s/articleView?id=platform.custommetadatatypes_field_validation.htm&release=264.0.0&type=5 "You can use validation rules with fields in custom metadata types, including relationship fields. Keep these tips in mind as you do.")