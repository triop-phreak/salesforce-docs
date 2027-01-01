---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a82f5d1fb3a1659ee6e8d02509890cdf695c6a695b28c4984ccd91908bec458
title: How Authorize Payment for Auto Claims Works
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_how_authorize_payment_for_auto_claims_works_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_how_authorize_payment_for_auto_claims_works_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9de1175c1f77ac1c98eaa21fafd6c06e9e67fc4e97277d270fcc39f3df1eba63
description: Understand the workflow for payment authorization, and the levels of claim users and their authorities.
products:
  - Insurance
release: "264"
---
# How Authorize Payment for Auto Claims Works

Understand the workflow for payment authorization, and the levels of claim users and their authorities.

To learn about payment authorization, see [Create a Payment Authorization Workflow](https://help.salesforce.com/s/articleView?id=ind.insurance_finauth_create_workflow.htm&release=264.0.0&type=5 "Configure the building blocks of your business process for financial transaction payment authorization.").

## Claim Users and Authorities

Take a look at the roles and users for each level. The financial authorities and corresponding users, along with the required configurations are already configured in the Property and Casualty Express Org for payment authorization workflow to function.

  
| Level | Role | User Name |
| --- | --- | --- |
| Level 1 | Claims Team Handler | Vidya Kumar |
| Level 2 | Claims Team Member | Kim Park |
| Level 3 | Claims Team Leader | Aaron Matthews |

Limit how much users at each financial authority level can pay or approve at different levels for each type of financial activity by using User Financial Authority records.

   
| Claim Financial Authority Level | Coverage Spec | Loss Authority ($) | Expense Authority ($) |
| --- | --- | --- | --- |
| Level 1 | autoCollision | 2000 | 500 |
| Level 1 | autoBI | 2000 | 0 |
| Level 1 | autoPD | 0 | 500 |
| Level 2 | autoCollision | 4000 | 500 |
| Level 2 | autoBI | 10000 | 1000 |
| Level 2 | autoPD | 2000 | 500 |
| Level 3 | autoCollision | 10000 | 1000 |
| Level 3 | autoBI | 20000 | 1500 |
| Level 3 | autoPD | 5000 | 100 |