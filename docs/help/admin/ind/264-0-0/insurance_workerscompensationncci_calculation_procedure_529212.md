---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63734257a48a1ba05a24f28730acf447aca8a4f46ccd77b88f81b5b479445b74
title: WorkersCompensationNCCI Calculation Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_workerscompensationncci_calculation_procedure_529212.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_workerscompensationncci_calculation_procedure_529212.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0de6a8e0a3f13dbc2bc219585aadc2a8554b8628968b2fee08e41ae25d0d6dbd
description: The WorkersCompensationNCCI calculation procedure includes variables, constants, and calculation steps. Some of those calculation steps are matrix lookups that call specific calculation matrices.
products:
  - Insurance
release: "264"
---
# WorkersCompensationNCCI Calculation Procedure

The WorkersCompensationNCCI calculation procedure includes variables, constants, and calculation steps. Some of those calculation steps are matrix lookups that call specific calculation matrices.

We expect that you'll create your own calculation procedure to rate your Workers Compensation products. You can use **WorkersCompensationNCCI** as an example, and make changes to this procedure so you can see how calculation procedures work.

To learn more about creating and editing calculation procedures in general, see [Calculation Procedures and Matrices](https://help.salesforce.com/s/articleview?id=xcloud.os_calculation_procedures_and_matrices.htm&type=5). To learn more about Expression Sets, the replacement for calculation procedures in later releases, see [Business Rules Engine](https://help.salesforce.com/s/articleview?id=ind.business_rules_engine.htm&type=5).

Here's what each step of the **WorkersCompensationNCCI** calculation procedure does:

1. Does matrix lookups to get the rate factor and minimum amount for NCCI.
2. Calculates the payroll line.
3. Calculates the tentative payroll line premium amount.
4. Does a matrix lookup to get the cost multiplier for any loss.
5. Calculates the actual payroll line premium amount.
6. Calculates the waiver of subrogation coverage amount.
7. Calculates the Longshore and Harbor Workers' Compensation Act coverage amount.

## Aggregation Steps

WorkersCompensationNCCI includes aggregation steps that calculate aggregated premiums for specific coverages:

1. Calculates the aggregate premium for Coverage A by taking the sum of final rate for payroll line premium outputs from each run of the calculation steps.
2. Calculates the aggregate premium for waiver of subrogation by taking the sum of final rate for waiver of subrogation outputs from each run of the calculation steps.
3. Calculates the aggregate premium for Longshore and Harbor Workers' Compensation Act coverage by taking the sum of final rate for Longshore and Harbor Workers' Compensation Act coverage outputs from each run of the calculation steps.