---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa0410230ad678d4a1a14fa05161ac2f92cf13e0580b9342e31a7734a7eabfba
title: Conditional Steps For Calculation Procedures (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_conditional_steps_for_calculation_procedures.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_conditional_steps_for_calculation_procedures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b71d5372aa55e3d86f8a70d2af2baf83e82d34f5f07e512668d0fb45049c7252
description: For the managed package runtime, for each step in the Calculation Procedure, you can define a condition that must be met in order for the step to be executed. The step is only executed when the condition is met.
products:
  - Omnistudio
release: "264"
---
# Conditional Steps For Calculation Procedures (Managed Package)

For the managed package runtime, for each step in the Calculation Procedure, you can define a condition that must be met in order for the step to be executed. The step is only executed when the condition is met.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

To specify a condition, check **Conditional Step** and enter the condition for the step. If the condition compares a variable with a constant, the constant must be defined in the Constant section.

For an example that includes a Conditional Step, see [Create the GoodStudentDiscountCalculation Calculation Procedure (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_goodstudentdiscountcalculation_calculation_procedure.htm&release=264.0.0&type=5 "For the managed package runtime, the GoodStudentDiscountCalculation calculation procedure calls the GoodStudentDiscountEligibility calculation matrix, which applies a 15% discount to a quoted amount for an Age between 16 and 24 and a GPA of 3.0 or greater.").