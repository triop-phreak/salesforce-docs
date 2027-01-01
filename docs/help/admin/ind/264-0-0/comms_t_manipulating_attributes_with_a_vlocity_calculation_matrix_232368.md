---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a4bb60a91f04b1257acc7c5e56a4ab2a4c31f787306650aa9d06b4a92f6d911
title: Manipulating Attributes with a Vlocity Calculation Matrix
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_manipulating_attributes_with_a_vlocity_calculation_matrix_232368.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_manipulating_attributes_with_a_vlocity_calculation_matrix_232368.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e5b6aa73c20b300bb798bb3765a4b553c64cd5073f179f52cae98f4456968cfc
description: You can use callouts and auto tasks to manipulate attributes based on a calculation matrix. Use a Vlocity Calculation Matrix to reduce integration complexity and conditional programming logic.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Manipulating Attributes with a Vlocity Calculation Matrix

You can use callouts and auto tasks to manipulate attributes based on a calculation matrix. Use a Vlocity Calculation Matrix to reduce integration complexity and conditional programming logic.

For example, a service provider may have two inventory systems. You could hard code rules in the integration adapter, but it would be better to use a matrix that is configurable through the UI. The matrix would define when to use each system for resource reservation and allocation.

Another example involves a workforce management system, where commands depend on multiple attributes, such as:

- INPUT: Order action, requested services, technology, sub-technology, etc.
- OUTPUT: command name

To set up an auto task with the support of a Vlocity Calculation Matrix:

1. Ensure you have the following:
    
    - Vlocity Calculation Matrix
    - Calculation Procedure
    - Item Implementation
    - Matrix Calculation JSON
2. From the App Launcher, find and click Item Implementation.
3. Click New.
4. Specify the Item Implementation and the Thor Implementation as shown in the example.
    
    ![Item Implementation Detail with Thor Implementation set to: http://product-autotasks/calculate](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_calcmatrix_itemimpl.png)
5. Click the Orchestration Item Definitions tab.
6. Click New.
7. From Record Type of new record, select Auto Task.
8. Click Continue. The New Orchestration Item Definition appears.
9. In the Item Implementation field, enter the name of the item implementation you defined in step 4.
10. In the Auto Task Parameters fields, enter the JSON, where:
    
    - (1) "configurationVersionId" is the global key of the Calculation Procedure Version.
    - (2) "inputs" are the set of inputs for the calculation.
    - (3) {Input Column Name} is the name of an input column in the Vlocity Matrix.
    - (4) "type" is the type of order item lookup.
    - (5) "attr\_code" is the identifier for the order item lookup, usually the attribute code.
    - (6) "outputs" is the set of outputs for the calculation.
    - (7) {Matrix Table Name}\_\_{Matrix Output Column Name} is the output column for the matrix lookup. Any value retrieved from this is placed at the attribute stated in the output.
11. Click Save.