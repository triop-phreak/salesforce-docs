---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c7e0c59ef65d866e18462ede0e1b2c3ed20653f0651b1e316683a7e900e940d
title: WorkersCompensationLiabilityAndSchedule Calculation Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_workerscompensationliabilityandschedule_calculation_procedure_529247.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_workerscompensationliabilityandschedule_calculation_procedure_529247.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 19364bdba72757aa7e3889cec19c857697fc5bfc73970a55087b1a4856b450dd
description: The WorkersCompensationLiabilityAndSchedule calculation procedure does this
products:
  - Insurance
release: "264"
---
# WorkersCompensationLiabilityAndSchedule Calculation Procedure

The WorkersCompensationLiabilityAndSchedule calculation procedure does this

We expect that you'll create your own calculation procedure to rate your workers compensation products. You can use **WorkersCompensationLiabilityAndSchedule** as an example, and make changes to this procedure so you can see how calculation procedures work.

Here's what each step of the **WorkersCompensationLiabilityAndSchedule** calculation procedure does:

1. Does matrix lookups to get the rate factor and minimum amount for employer's liability.
2. Calculates the employer's liability.
3. Calculates the premium for the employer's liability.
4. Calculates the location coverage.
5. Calculates the scheduled discount amount.
6. Calculates the scheduled discount amount.
7. Calculates the scheduled experience rating mod.