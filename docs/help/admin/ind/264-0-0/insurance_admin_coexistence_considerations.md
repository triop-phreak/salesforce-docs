---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1dea8c5a58ec972f3366961a9fee3292d22d923a53617a4775917f9f9b18f72b
title: Insurance Coexistence Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_coexistence_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_coexistence_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6bf890566a7d3301e54b608949fabad9e6e37a1f4e2b31ffd304979939623ed3
description: Before you set up Insurance Coexistence, make sure that you review some key factors that affect your implementation.
products:
  - Insurance
release: "264"
---
# Insurance Coexistence Considerations

Before you set up Insurance Coexistence, make sure that you review some key factors that affect your implementation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Digital Insurance, and Insurance CRM or the Insurance Industries and Insurance Industries Extension managed packages.</td></tr></tbody></table>

- Configure your existing org with Insurance CRM or the Insurance managed package for coexistence before you set up products using Digital Insurance. If you have set up products using Digital Insurance on the org, don’t configure the org for coexistence.
- Although Digital Insurance can coexist with Insurance CRM or the Insurance managed package, these solutions don't interoperate. For example, you can’t set up a home insurance product by using Digital Insurance and then create quotes for the product by using Insurance CRM or the Insurance managed package workflows.
- After you turn on Insurance Coexistence, you can’t turn it off.
- Insurance Coexistence doesn’t support the implementation of group benefits with Digital Insurance if the org already has a group insurance implementation with the Insurance managed package.
- Insurance Coexistence is supported with the standard Omnistudio data model, and with the standard and managed package runtime and designers.
- The Insurance managed package creates record types for the Product and Quote objects. When you set up your org for Insurance Coexistence, you must create unique record types for the Product, Quote, Insurance Policy, Claim objects to use in Digital Insurance workflows. Make sure that you create the record types before you set up any products using Digital Insurance. You can also use these record types to customize record pages for users to see only the relevant components based on whether the record was created using Digital Insurance or the Insurance managed package.
- After you turn on Insurance Coexistence, the quote, insurance policy, insurance contract, and claim records that you create with the Digital Insurance workflows have a Record Source field with the value Digital Insurance. When you create these records with Insurance managed package or Insurance CRM workflows, the records have an empty Record Source field. Use the value of the Record Source field to filter records in list views and other bulk operations.