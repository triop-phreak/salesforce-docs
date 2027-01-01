---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a98bc2e117b1df18111400b68038bf35cd6c3146f0bc9cf76ebf56695d5c3f32
title: Object and Field Alias Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/object_field_alias_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.object_field_alias_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 555d73ff937c4cfde60fb1ebebe62137cbfcfa204ed7a186dddbcbd38340ba2f
description: Let’s look at some points to consider when you create, modify, or delete object and field aliases.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Object and Field Alias Considerations

Let’s look at some points to consider when you create, modify, or delete object and field aliases.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

- You can create field aliases for source fields only if you have access to the underlying source object to which the source field belongs.
- You can’t modify or delete a field alias that’s used in an active expression set.
- You can modify the source field of a field alias only if the field alias isn’t used in an expression set version.[https://help.salesforce.com/s/articleView?id=ind.netzero\_outcome\_management\_setup.htm&type=5&language=en\_US](https://help.salesforce.com/s/articleView?id=ind.netzero_outcome_management_setup.htm&type=5&language=en_US)
- You can modify the source field for a field alias that’s used in an inactive expression set version if:
    - The source field belongs to the same source object that's used to create the field alias.
    - The data type of the source field is unchanged.
- You can’t modify the usage type of a field alias after the alias is created.
- Reference fields that point to multiple objects or do not point to any valid sObjects are not supported.
- Compound fields and fields that are derived or part of compound fields are not supported.
- The following field types are supported as field aliases:
    - PERCENT
    - CURRENCY
    - NUMERIC
    - INTEGER
    - LONG
    - DOUBLE
    - INT
    - DATE
    - DATEONLY
    - BIRTHDAY
    - DUEDATE
    - BOOLEAN
    - AUTONUMBER
    - STATICENUM
    - DYNAMICENUM
    - RECORDTYPE
    - PHONE
    - FAX
    - EMAIL
    - ENUMORID
    - URL
    - CURRENCYCODE
    - MULTILINETEXT
    - TEXT
    - TEXTAREA
    - PICKLIST
    - STRING
    - ENTITYID
    - PERSONNAME
    - SWITCHABLE\_PERSONNAME