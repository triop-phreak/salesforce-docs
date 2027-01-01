---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2f698bf9fce0f38acf6b6ea031baf927cd38be5d1b35c37446ea2ca849ba9a5
title: Custom Field Behavior on Large Transaction
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_large_tran_custom_fields_on_large_transactions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_custom_fields_on_large_transactions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0a43c7547017474ccde12cba531db64ccc701064063013bf5508168ea22ed3c
description: Custom fields behave differently on large transaction quotes than on standard quotes. The following are important considerations when migrating custom fields to large transactions.
products:
  - Revenue Cloud
release: "264"
---
# Custom Field Behavior on Large Transaction

Custom fields behave differently on large transaction quotes than on standard quotes. The following are important considerations when migrating custom fields to large transactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

On a standard quote, GraphQL is used to fetch field data directly. GraphQL automatically returns all standard fields and any custom fields that you've added — including custom fields added through the Sales Transaction Line Editor to line-item entities. No extra configuration is required. When you add a custom field to the object, it appears on the standard quote.

On a large transaction, GraphQL isn't used to render data. Instead, rendering relies on context hydration, which returns only the fields explicitly defined in the context definition. Because hydration doesn't query records the way GraphQL does, it doesn't automatically pick up new custom fields. As a result, a custom field that appears automatically on a standard quote in STLE doesn't appear on the large transaction quote unless you explicitly add it to the context definition.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important If you added custom fields to line-item entities by using STLE for standard quotes, and you plan to use those same fields on large transactions, add the custom field to the context definition, and map the field so it appears correctly in the UI. If you skip these steps, the custom field data doesn't appear on large transaction quotes, even though the field is visible on standard quotes in STLE.