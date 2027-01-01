---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d68c2d905eb0902aa7ce832c23d8c6334baac408a52caa32ccaafd714c595b32
title: Set Up Attribute-Based Pricing with Time Plan and Time Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_set_up_attribute_based_pricing_with_time_plan_and_time_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_set_up_attribute_based_pricing_with_time_plan_and_time_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b116046a289245cf1edf7366cb77a827ddaeacfc8f709317ed628f32a3b8b452
description: Time Plan Attribute-Based Pricing supports output columns for Time Plan and Time Policy. In accordance with Time Plan and Time Policy, you can create adjustment records with Source = 'ABP'.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Set Up Attribute-Based Pricing with Time Plan and Time Policy

Time Plan Attribute-Based Pricing supports output columns for Time Plan and Time Policy. In accordance with Time Plan and Time Policy, you can create adjustment records with Source = 'ABP'.

To add the Time Plan and Time Policy columns to Time Plan Attribute-Based Pricing:

1. Click the + tab.
2. Click Pricing Plans.
3. Click Default Pricing Plan.
4. In the Pricing Plan Steps section, add a flag named `CreateAdjustment` in the parameters for your Attribute-Based Pricing and set the flag to True.
    
    ![Parameters](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_pricingplanparams.png)
    
    The JSON is:
    
    `{"ProcedureName":"TimePlanAttributeBasedProcedure", "MatrixName":"TimePlanAttributeBasedMatrix", "RangeFields":"Quantity", "CreateAdjustment":"true"}`
5. Ensure you see MRC, NRC, Time Plan, and Time Policy in your matrix output columns.
    
    ![Calculation steps](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_calcsteps.png)
    
    In the Calculation Matrix, output columns consist of Time Plan and Time Policy, along with MRC and NRC. Ideally, your matrix can contain all combinations of the attributes values.
    
    ![The Plan Attribute based matrix](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_calcmatrix.png)
6. View the line items created for Pricing Adjustments that are matched in the Attribute-Based Pricing. The Source column indicates **ABP**.
    
    ![ABP](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cpq_pricingadj.png)