---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e226a27c9ed76a22ec60555edfe91902621ab7371aaba4fb42bfc25090acce40
title: Expression Sets for Commissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_expression_sets_for_commissions_624353.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_expression_sets_for_commissions_624353.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 938b9501bef6bda82d9ab055ac6d8d262de00accf60ff1f6a906e73554fccd20
description: Expression Sets give you the flexibility to perform multiple steps to arrive at a commission amount. You can incorporate a Decision Matrix lookup into an Expression Set.
products:
  - Insurance
release: "264"
---
# Expression Sets for Commissions

Expression Sets give you the flexibility to perform multiple steps to arrive at a commission amount. You can incorporate a Decision Matrix lookup into an Expression Set.

Example: To pay override commissions to high performers, you use one matrix to calculate a base commission, and a second matrix to calculate an override commission.

For a $10,000 premium:

1. Use a flat matrix to calculate the base commission.
    
    Looking up the $10,000 premium on the matrix, a 15% rate applies. So multiply $10,000 by 15%.
    
    $10,000 x 15% = $1,500 base commission
2. Use a tiered matrix to calculate the override commission based on the base commission amount.
    
    Looking up the $1,500 base commission on the matrix, 5% applies to the first $999, and 10% applies to the remaining $501.
    
    ($999 x 5%) + ($501 x 10%) = $49.95 + $50.10 = $100.05 override commission
3. Add the base commission to the override commission to get the total commission.
    
    $1,500 base + $100.05 override = $1,600.05 total commission