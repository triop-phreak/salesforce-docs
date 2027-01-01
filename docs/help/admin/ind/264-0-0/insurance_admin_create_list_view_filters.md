---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9f685e100364b58a455cc9f0b9cd15e83aee7dd931a71a1821b8e800be22ecf
title: Create List Views for Insurance Coexistence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_create_list_view_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_create_list_view_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e7bf2131ff846c2280b7e5c5cf410ebc1902aaf512adebf34135789454734b7
description: Create custom list views for Quote, Insurance Policy, and Claim to segregate records based on whether they were created using Digital Insurance, Insurance managed package, or Insurance CRM workflows. Without the custom list views, users see all the records irrespective of the originating solution and could try to perform an invalid action on a record.
products:
  - Insurance
release: "264"
---
# Create List Views for Insurance Coexistence

Create custom list views for Quote, Insurance Policy, and Claim to segregate records based on whether they were created using Digital Insurance, Insurance managed package, or Insurance CRM workflows. Without the custom list views, users see all the records irrespective of the originating solution and could try to perform an invalid action on a record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Digital Insurance, and Insurance CRM or the Insurance Industries and Insurance Industries Extension managed packages.</td></tr></tbody></table>

To segregate records by the originating solution, filter Quote, Insurance Policy, and Claim records by the record type. Alternatively, filter records by the value of the Record Source field. When records are created using Digital Insurance workflows, the field has a value of Digital Insurance. When records are created using Insurance managed package or Insurance CRM workflows, the field has an empty value.

Additionally, segregate records by the associated product to create product-specific list views such as Home Insurance Quotes or Auto Silver Quotes. Filter the records by the value of the Product field.

#### See Also

- [Create or Clone a List View in Lightning Experience](https://help.salesforce.com/s/articleView?id=xcloud.customviews_lex.htm&language=en_US)