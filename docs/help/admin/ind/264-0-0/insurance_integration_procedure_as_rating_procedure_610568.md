---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98919630dce00809a0affa71b6d8af82583a2cb92ddc7e4bc03e2399250fef5b
title: Integration Procedure as Rating Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_integration_procedure_as_rating_procedure_610568.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_integration_procedure_as_rating_procedure_610568.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b14b61dfd5fb12654b417a6cfe104f71b30b6c06c41f05ddd0f2b239d505226
description: If you calculate ratings for multi-instance insurance products or health plans, or if you use a third-party rating engine, use an Integration Procedure as a rating procedure.
products:
  - Insurance
release: "264"
---
# Integration Procedure as Rating Procedure

If you calculate ratings for multi-instance insurance products or health plans, or if you use a third-party rating engine, use an Integration Procedure as a rating procedure.

For less complex products and plans, an expression set can function as your rating procedure instead. If you're not sure whether to use an Integration Procedure, see [Rating Procedure Best Practices](https://help.salesforce.com/s/articleView?id=ind.insurance_rating_best_practices_610890.htm&release=264.0.0&type=5 "Setting up your first rating procedure? These best practices help you optimize your rating implementations.").

Integration Procedures can include multiple steps and multiple expression sets. Manage the data structure yourself using Integration Procedure tools.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

If you have Integration Procedures from earlier releases, you can use calculation matrices and calculation procedures instead of lookup tables and expression sets.

When you're working with rating Integration Procedures, the two most important things to keep track of are:

- Input JSON structure.
    
    Examine this structure so you understand what's coming into your Integration Procedure.
- Output JSON structure.
    
    Set up an output structure similar to that of a expression set's output that can be parsed by the `InsProductService:getRatedProducts` or `InsProductService:repriceProduct` service and mapped to the correct values in the product JSON.

Your Integration Procedure can also use a merge List Action to make multi-instance ratings possible, and can transform data with Omnistudio Data Mappers.

After you create your Integration Procedure, use the Simulator on the Integration Procedure Designer to test it. Enter the same data you used to test expression sets called by this Integration Procedure. The Integration Procedure simulation result should conform to `PricingCalculationService.CalculationProcedureResults`.

When you go on to test your rating procedure on a product, keep in mind that Integration Procedures don't work the same way on the product simulator as expression sets do.

Before you begin:

- Consider using an expression set instead of an Integration Procedure. Integration Procedures can use more system resources, so use them only if the calculation is too complex for expression sets.
- Create a product model.
- Create all lookup tables required for this rating.
- Create all expression sets required for this rating.

- **[Required Input in a Rating Integration Procedure](https://help.salesforce.com/s/articleView?id=ind.insurance_required_input_610609.htm&release=264.0.0&type=5)**  
    Each input JSON node in a rating Integration Procedure must include `parentProdKey` and `productKey`. These two keys carry over as input to the expression sets called by this Integration Procedure.
- **[Calculation Steps in a Rating Integration Procedure](https://help.salesforce.com/s/articleView?id=ind.insurance_calculation_steps_in_the_integration_procedure_610647.htm&release=264.0.0&type=5)**  
    An Integration Procedure that rates an insurance or health product includes at least one Expression Set Action, or it includes a Remote Action that calls the third-party rating engine you use to rate products.
- **[Data Transforms in a Rating Integration Procedure](https://help.salesforce.com/s/articleView?id=ind.insurance_data_transforms_610698.htm&release=264.0.0&type=5)**  
    Transform data if necessary based on the format of the input JSON and the format of the results of the expression set or external rating engine.
- **[Required Output in a Rating Integration Procedure](https://help.salesforce.com/s/articleView?id=ind.insurance_required_output_610709.htm&release=264.0.0&type=5)**  
    The output of your rating Integration Procedure needs to follow the same structure as expression set output.
- **[Services that Call Rating Integration Procedures](https://help.salesforce.com/s/articleView?id=ind.insurance_services_that_call_rating_integration_procedures_610740.htm&release=264.0.0&type=5)**  
    When you create a rating Integration Procedure, think about what services call it. The services inform how you create the Integration Procedure and the structure of input and output data.
- **[Integration Procedure for an Auto Insurance Product Rating](https://help.salesforce.com/s/articleView?id=ind.insurance_integration_procedure_for_auto_610774.htm&release=264.0.0&type=5)**  
    The product model underpins all the business processes used in a line of business. Services that price insurance products pull data from the product model, perform rating procedure calculations using that data, and then insert coverage and premium prices into the product model.