---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a5e866f1daab48903e8fa0283450358d270171889aa3ef63bd8e5651ab5f7fe
title: Update Custom Triggers for Insurance Coexistence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_update_custom_triggers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_update_custom_triggers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed2e978fa24aefa1f88412033fd42d59d1c27e15339a954765ce2a8bf6126113
description: Update the triggers that you use with the Insurance managed package or Insurance CRM workflows to exclude Digital Insurance records.
products:
  - Insurance
release: "264"
---
# Update Custom Triggers for Insurance Coexistence

Update the triggers that you use with the Insurance managed package or Insurance CRM workflows to exclude Digital Insurance records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Digital Insurance, and Insurance CRM or the Insurance Industries and Insurance Industries Extension managed packages.</td></tr></tbody></table>

In your existing triggers for Product, Quote, Insurance Policy, and Claim records exclude Digital Insurance records based on the record type. Alternatively, filter quotes, insurance policies, and claims based on the value of the Record Source field. The Record Source field is empty for Insurance managed package and Insurance CRM records, and has the value Digital Insurance for Digital Insurance records.

Use similar filtering criteria when you create triggers for Digital Insurance workflows to exclude records from Insurance managed packages or Insurance CRM workflows.

#### See Also

- [Triggers](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_triggers.htm)