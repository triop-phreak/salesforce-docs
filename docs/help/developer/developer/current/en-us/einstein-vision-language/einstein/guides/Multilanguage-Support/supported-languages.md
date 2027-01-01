---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c0835e1a75ffb8760ca825a3393388985a5c9456a7f816b23802d0455e38c8d
title: Supported Languages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-vision-language/einstein/guides/Multilanguage-Support/supported-languages.md
canonical_url: https://developer.salesforce.com/docs/analytics/einstein-vision-language/guide/supported-languages.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c19e538c9d49ce8c6ff24b149ac8e66546771ff7d585301b717aa1747b9fd80d
products:
  - Salesforce Platform
---

# Supported Languages

Einstein Vision and Einstein Language support English by default. You can implement Einstein Intent in additional languages.

Einstein Intent supports multiple languages. You still call the same APIs to create a dataset and train it to create a model. You specify the language of the dataset by passing in an optional `language` parameter. If you omit the parameter, the default is English (`en_US`).

The Einstein NER (beta) model also supports unstructured text in these languages.

## Supported Languages

| Language              | Parameter value |
| --------------------- | --------------- |
| Brazilian Portuguese  | `pt_BR`         |
| Chinese (Simplified)  | `zh_CN`         |
| Chinese (Traditional) | `zh_TW`         |
| Danish (beta)         | `da`            |
| Dutch                 | `nl_NL`         |
| English (UK)          | `en_GB`         |
| English (US)          | `en_US`         |
| French                | `fr`            |
| German                | `de`            |
| Italian               | `it`            |
| Japanese              | `ja`            |
| Korean (beta)         | `ko`            |
| Portuguese            | `pt_PT`         |
| Russian               | `ru`            |
| Spanish               | `es`            |
| Swedish (beta)        | `sv`            |

**note:** As a beta feature, Danish, Korean, and Swedish language support is a preview and isn’t part of the “Services” under your Main Services Agreement with Salesforce. Use this feature at your sole discretion, and make your purchase decisions only on the basis of generally available products and features. Salesforce doesn’t guarantee general availability of this feature within any particular time frame or at all, and we can discontinue it at any time. This feature is for evaluation purposes only, not for production use. It’s offered as is and isn’t supported, and Salesforce has no liability for any harm or damage arising out of or in connection with it. All restrictions, Salesforce reservation of rights, obligations concerning the Services, and terms for related Non-Salesforce Applications and Content apply equally to your use of this feature.
