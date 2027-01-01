---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 07c079c172cf865a857c4611a49dedd7f4888a2e193040b5fc3aaa77423cf9ed
title: InsClaimRecoveryService Methods
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insclaimrecoveryservice_methods.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimrecoveryservice_methods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28296dbdd48509bd1d8be14daa9583e9ff10fd9f5fc9cfd4eeb615d3f7b706d9
description: Get a list of claim recoveries and update the records that represent the recovery of funds for a claim with the help of the claim recovery service methods.
products:
  - Insurance
release: "264"
---
# InsClaimRecoveryService Methods

Get a list of claim recoveries and update the records that represent the recovery of funds for a claim with the help of the claim recovery service methods.

- **[InsClaimRecoveryService:getRecoveries](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimrecoveryservice__getrecoveries.htm&release=264.0.0&type=5)**  
    Use this service to get a list of claim recoveries (**InsuranceClaimRecovery\_\_c**) based on a specified claim Id or claim number.
- **[InsClaimRecoveryService:save](https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimrecoveryservice__save.htm&release=264.0.0&type=5)**  
    Use this service to accept an input of a list of information, which is transformed to create and update records for the InsuranceClaimRecovery\_\_c, an object that represents the recovery of funds for a claim.