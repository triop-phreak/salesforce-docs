---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92cb2cee625a12126d7ad8fabe15bcbb6b241a471d32af51a005d4312f242dc8
title: Salesforce Contracts Analytics Dashboard Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_embed_salesforce_contracts_analytics_dashboards.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_embed_salesforce_contracts_analytics_dashboards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5424e2dfce13d69b665d3a68dcaeec40aed1d74502a7c6d3e61a89ecd91f9762
description: Salesforce Contracts Analytics includes dashboards that you can embed and access in Lightning Experience pages.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Salesforce Contracts Analytics Dashboard Attributes

Salesforce Contracts Analytics includes dashboards that you can embed and access in Lightning Experience pages.

For more general instructions on embedding CRM Analytics dashboards to lightning pages, see [Embed Dashboards in Lightning Pages](https://help.salesforce.com/s/articleView?id=analytics.bi_embed_lightning.htm&type=5&language=en_US).

Refer to the table to know more about dashboard-specific attributes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note Auto-embedding is limited to the Salesforce Contracts console app. The Salesforce console includes pre-configured embedded analytics components that become available after the required licenses are provisioned

   
| Dashboard | Dashboard API | Is Auto Embedded? | Filter String for Manual Addition |
| --- | --- | --- | --- |
| Contract Admin | Contract\_Admin | Yes | not applicable |
| Sales Operation | Sales\_Operation | Yes | not applicable |
| Contract Stage Insights | Contract\_Stage\_Insights | Yes | {"datasets":{"CLM\_ContractHistory":\[{"fields":\["Contract.Id"\],"filter":{"operator":"in","values":\["$Id"\]},"locked":null,"hidden":null}\]}} |
| Contract Line Items Embedded | Contract\_Line\_Items\_Embedded | Yes | {"datasets":{"CLM\_Sales\_Contract\_Line":\[{"fields":\["Contract.Id"\],"filter":{"operator":"in","values":\["$Id"\]},"locked":null,"hidden":null}\]}} |
| Contracts Account Embedded | Contracts\_Account\_Embedded | No | {"datasets":{"CLM\_Sales\_Contract\_Line":\[{"fields":\["Contract.Account.Id"\],"filter":{"operator":"in","values":\["$Id"\]},"locked":null,"hidden":null}\],"CLM\_Contract":\[{"fields":\["AccountId"\],"filter":{"operator":"in","values":\["$Id"\]},"locked":null,"hidden":null}\]}} |
| Contracts Quote Embedded | Contracts\_Quote\_Embedded | No | {"datasets":{"CLM\_Sales\_Contract\_Line":\[{"fields":\["Contract.SourceQuoteId"\],"filter":{"operator":"in","values":\["$Id"\]},"locked":null,"hidden":null}\]}} |
| B2B Sales Home Embedded | B2B\_Sales\_Home\_Embedded | No | not applicable |
| Records That Need My Attention | Records\_That\_Need\_My\_Attention | Yes | not applicable |
| Records That Need My Attention Sales | Records\_That\_Need\_My\_Attention\_Sales | Yes | not applicable |