---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97f5418aa600f463125787adc8c4db658f0b515f00b2c6f6ec229d4a76b19f5d
title: Workflow for Matrix Action Example (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_workflow_for_matrix_action_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_workflow_for_matrix_action_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05fa2d955474c0f661a89a19c2e8ef3c86ea3e345f2f6fc390a68471203987be
description: For the managed package runtime, an Integration Procedure invokes a calculation matrix. The matrix applies a 15% discount to a quoted amount for an age between 16 and 24 and a GPA of 3.0 or greater.
products:
  - Omnistudio
release: "264"
---
# Workflow for Matrix Action Example (Managed Package)

For the managed package runtime, an Integration Procedure invokes a calculation matrix. The matrix applies a 15% discount to a quoted amount for an age between 16 and 24 and a GPA of 3.0 or greater.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

To download a DataPack of this example, click [here](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/3m000000Mh9K/h_NAgZr5utKrs26_ATA6Td1s8gOaonYYdIx64RIx4lY).

To build this example:

1. [Create the GoodStudentDiscountEligibility Calculation Matrix (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_goodstudentdiscounteligibility_calculation_matrix.htm&release=264.0.0&type=5 "For the managed package runtime, before you can create the Integration Procedure example with a Matrix Action, you must create the GoodStudentDiscountEligibility calculation matrix that it calls. This matrix returns a Qualified value of true for an Age between 16 and 24 and a GPA of 3.0 or greater.").
2. [Create the Integration Procedure That Invokes the Calculation Matrix (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_integration_procedure_that_invokes_the_calculation_matrix.htm&release=264.0.0&type=5 "For the managed package runtime, an Integration Procedure calls the GoodStudentDiscountEligibility calculation matrix and returns its result.").

- **[Create the GoodStudentDiscountEligibility Calculation Matrix (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_goodstudentdiscounteligibility_calculation_matrix.htm&release=264.0.0&type=5)**  
    For the managed package runtime, before you can create the Integration Procedure example with a Matrix Action, you must create the GoodStudentDiscountEligibility calculation matrix that it calls. This matrix returns a Qualified value of true for an Age between 16 and 24 and a GPA of 3.0 or greater.
- **[Create the Integration Procedure That Invokes the Calculation Matrix (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_integration_procedure_that_invokes_the_calculation_matrix.htm&release=264.0.0&type=5)**  
    For the managed package runtime, an Integration Procedure calls the GoodStudentDiscountEligibility calculation matrix and returns its result.