---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6dbd5b623fdda11327148696ef823788651e5e5d28610b803bebf81b2a3ba8c
title: View 'Is Associated With CLM'
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_view_is_associated_with_clm.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_view_is_associated_with_clm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b1d0a273bf9620c21c5e46c1f8a04a853764496fa9c4b34e677682b4d2fcd34d
description: The Is Associated With CLM field is associated with the Contract object. It indicates whether the contract record is created using the Salesforce Contracts application. The Is Associated With CLM field is automatically enabled when you create, import, or check out a contract document version from UI or using APIs.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# View 'Is Associated With CLM'

The Is Associated With CLM field is associated with the Contract object. It indicates whether the contract record is created using the Salesforce Contracts application. The Is Associated With CLM field is automatically enabled when you create, import, or check out a contract document version from UI or using APIs.

Contract document generation and contract lifecycle management features are accessible only when the ContractManagement and DocGen licenses are enabled.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note The contract Object State Definition is enforced only when the Is Associated With CLM field is enabled. By default, this field is not visible on the UI. The Is Associated With CLM field is automatically set to true during Import, Check out, or Generate actions.

To make the Is Associated With CLM field visible on the UI, perform these steps:

1. From Setup, click Object Manager.
2. Type Contract in the Quick Find box.
3. Click Contract and then click Fields & Relationships.
4. Click **Is Associated With CLM** and then click Set Field-Level Security.
5. From the Visible column select the users you want this field to be visible.
6. Save your changes.
7. Update the Page Layout configuration:
    1. From Setup, click Object Manager.
    2. Type Contract in the Quick Find box.
    3. Click Contract and then click Page Layouts.
    4. In the Quick Find box, search for Is Associated with CLM.
    5. Drag and drop the field under the Contract Details section.
    6. Save your changes.
8. View **Is Associated With CLM** on the UI:
    1. Open a contract.
    2. Click the Details tab to view the Is Associated With CLM checkbox.