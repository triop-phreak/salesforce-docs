---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a08b74462b124d16a1d813c45bc5e5349ff627550474850cc31a5233ddb640e
title: Debit Points Across Subtypes Using Dynamic Sequences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_loyalty_debit_points_across_subtypes_dynamic_sequences.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_loyalty_debit_points_across_subtypes_dynamic_sequences.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f71109f7f647ba0e37adb00b95672cdc5e6a1373679e001a17bcb7cd20b77a6
description: Support flexible point deductions by setting the subtype sequence to a resource. You can automatically adjust the sequence as currency types, subtypes, and other details change across transactions. This approach is especially useful when your currency type is set to a resource. Previously, you could specify a subtype sequence only when the currency used a fixed value, and could set only a fixed subtype sequence.
products:
  - Cross Cloud
release: "264"
---
# Debit Points Across Subtypes Using Dynamic Sequences

Support flexible point deductions by setting the subtype sequence to a resource. You can automatically adjust the sequence as currency types, subtypes, and other details change across transactions. This approach is especially useful when your currency type is set to a resource. Previously, you could specify a subtype sequence only when the currency used a fixed value, and could set only a fixed subtype sequence.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Loyalty Management.

**How:** For currencies that have tracing enabled and subtypes defined, when you configure the Debit Points action, set **Sequence Type** to **Dynamic list from a resource**. In Resource, select the resource—such as a loyalty program process parameter or an sObject parameter—that contains a comma-separated list of subcurrency names in debit order. In the resource, use Base for the base currency and Any for any remaining subcurrencies. For example, SubCrcy1,Base,SubCrcy2,Any.

#### See Also

- [_Salesforce Help:_ Loyalty Program Process Rule Actions](https://help.salesforce.com/s/articleView?id=xcloud.promotion_setup_rule_actions.htm&language=en_US)
- [_Developer Guide:_ Debit Points from Members](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-resources-debit-points-from-members.html)