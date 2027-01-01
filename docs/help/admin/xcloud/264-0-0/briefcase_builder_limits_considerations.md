---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc58b4dcc79aaa86009686a003fabb7ff1d29e3f8cefe6da0de15e56d7cae59a
title: Limits and Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/briefcase_builder_limits_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.briefcase_builder_limits_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b3d3a071d4e1abc4a8bc8c7457bdc074c8a51a2c4f2fb3b62654b3c34dcfe00
description: As you create and work with offline briefcases, note these considerations and limits.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Limits and Considerations

As you create and work with offline briefcases, note these considerations and limits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

General Limits   
| Type | Maximum Limit | Comment |
| --- | --- | --- |
| Total active briefcases per org | 5 |   |
| Total top-level object rules per briefcase | 10 |   |
| Total object rules per briefcase, including top-level rules and related rules | 20 |   |
| Total levels of hierarchy for related object rules | 6 |   |
| Total custom metadata type rules per briefcase | 10 |   |
| Total records per object | 50,000 | Object rules default to 500 records per object. |
| Total records that can be retrieved offline across active briefcases in an org | 50,000 per user |   |
| Total filters per object | 10 |   |
| Users per briefcase | Salesforce doesn’t limit the number of users per briefcase, but the number of records plus the number of assigned users does affect briefcase performance. |   |

## Performance

- To optimize briefcase performance and obtain faster query results for records:
    - Include fewer objects and fewer records in a briefcase.
    - Reduce the number of records and add more filters on an object.
    - Avoid using unindexed fields in filters.
- When selecting objects for a briefcase, Salesforce recommends that you apply at least 1 filter to each object for optimal performance.
- To optimize performance, only indexed fields are listed in the Order By dropdown list for record sort order.
- A custom or standard field in the Order By field can affect briefcase performance. To optimize briefcase performance, select `Sysmodstamp`.

## Objects

- Unsupported
    - ContentDocument
    - ContentVersion
    - KnowledgeArticle
    - KnowledgeArticleVersion
    - External objects
    - Setup objects
- Supported
    - Standard and custom objects that are customizable and layoutable

## Filters

- When you apply filters to an object, you must enter a value for each field. You can’t save filters with missing values.
- An orange warning icon on a filter indicates an unindexed field. Unindexed fields can affect briefcase performance. For more information, click the warning icon.
    
    ![Filter By warning icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-briefcase_builder-264-0-0-production-enus/aa12b36e-38a5-47e9-8132-13476983eb1b/briefcase_builder/images/briefcase_builder_warning.png)
- A red error icon on a filter indicates an invalid value. To apply the filter, you must resolve invalid values. For more information, click the error icon.

## Fields

- These filter fields aren’t supported: HTMLMULTILINETEXT, HTMLSTRINGPLUSCLOB, MULTILINETEXT, and STRINGPLUSCLOB.
- Compound fields aren't supported, but individual fields within the compound fields are.
- Briefcase Builder supports filtering and sorting by encrypted fields, but these field actions depend on the type of encryption used. The two types of encryption schemes are probabilistic and deterministic. Briefcase Builder doesn’t allow sorting by encrypted fields. But Briefcase Builder allows filtering by deterministically encrypted fields with the operator EQUALS.
- When filtering by formula fields, we recommend pairing your filter with at least one non-formula field for better performance. Depending on the number of records and the complexity of the formula, filtering exclusively by formula fields can result in long query times or errors.

## Record Scope

For Record Scope, the default value is All Records. The value Assigned to Me is available only for the Service Appointment object.

## Briefcase Assignment

For briefcase assignments, Briefcase Builder supports Standard, Partner, and Custom Portal Manager User types.

## Person Account

The offline briefcase feature supports person accounts. Their fields are available as filters on the Account object.