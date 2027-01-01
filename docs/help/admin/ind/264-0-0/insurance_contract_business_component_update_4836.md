---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0a253f4bec041cec04667519879ff614ccd5bed31da95a16ffcb0ea7908c532
title: Contract Business Component Update
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_contract_business_component_update_4836.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_contract_business_component_update_4836.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a576aa3dc361e316872988c938afeafbaa948e51666500fa3427009a699352c
description: You can now set the time period for which the contract is valid in the Contract Creation OmniScript.
products:
  - Insurance
release: "264"
---
# Contract Business Component Update

You can now set the time period for which the contract is valid in the Contract Creation OmniScript.

**Where:** You can find the Contract Creation OmniScript in the Vlocity OmniScript Designer under:

- Type: InsGVB
- SubType: CreateContract
- OmniScript Name: Create Contract

**Why:** We added a new component for use in the Contract Creation OmniScript called `setContractTerm`. This component helps you set the time period for which the contract is valid.