---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: e43a547aabca4183dce1b2a0424ee8c9fccf56cd98ea92bea7d21c34ce75111e
title: AmountDetailsResponse Class
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_class_commercetax_AmountDetailsResponse.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_commercetax_AmountDetailsResponse.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: b86bf8cc56f3a678631628c89261c4fbc6a4eda38a0c79da7cdcbc128e5717a6
description: Sets tax amount fields based on a response from the external tax engine.Learn more about the methods available from the AmountDetailsResponse class.Sets the value of the ExemptAmount field.Sets the value of the TaxAmount field.Sets the value of the TotalAmount field.Sets the value of the TotalAmountWithTax field.
---
# AmountDetailsResponse Class

Sets tax amount fields based on a response from the external tax engine.

## Namespace

[CommerceTax](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_commercetax.htm "Manage the communication between Salesforce and an external tax engine.")

## Example

In this example, an instance of AmountDetailsResponse class in a mock adapter calculates several tax amount fields. The totalTax and totalAmount parameters were defined in an instance of [LineItemResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_commercetax_LineItemResponse.htm#apex_class_commercetax_LineItemResponse "Response class that stores details of a list of one or more line items on which the tax engine has calculated tax.") class. The adapter then assigns the instance to lineItemResponse.

commercetax.AmountDetailsResponse amountResponse = new commercetax.AmountDetailsResponse();
amountResponse.setTotalAmountWithTax(totalTax+totalAmount);
amountResponse.setExemptAmount(0);
amountResponse.setTotalAmount(totalAmount);
amountResponse.setTaxAmount(totalTax);
lineItemResponse.setAmountDetails(amountResponse);

- **[AmountDetailsResponse Methods](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_commercetax_AmountDetailsResponse.htm#apex_commercetax_AmountDetailsResponse_methods)**  
    Learn more about the methods available from the AmountDetailsResponse class.

## AmountDetailsResponse Methods

Learn more about the methods available from the AmountDetailsResponse class.

The following are methods for AmountDetailsResponse.

- **[setExemptAmount(exemptAmount)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_commercetax_AmountDetailsResponse.htm#apex_commercetax_AmountDetailsResponse_setExemptAmount)**  
    Sets the value of the ExemptAmount field.
- **[setTaxAmount(taxAmount)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_commercetax_AmountDetailsResponse.htm#apex_commercetax_AmountDetailsResponse_setTaxAmount)**  
    Sets the value of the TaxAmount field.
- **[setTotalAmount(totalAmount)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_commercetax_AmountDetailsResponse.htm#apex_commercetax_AmountDetailsResponse_setTotalAmount)**  
    Sets the value of the TotalAmount field.
- **[setTotalAmountWithTax(totalAmtWithTax)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_commercetax_AmountDetailsResponse.htm#apex_commercetax_AmountDetailsResponse_setTotalAmountWithTax)**  
    Sets the value of the TotalAmountWithTax field.

### setExemptAmount(exemptAmount)

Sets the value of the ExemptAmount field.

#### Signature

global void setExemptAmount(Double exemptAmount)

#### Parameters

- **exemptAmount**:
    
    Type: [Double](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_double.htm#apex_methods_system_double "Contains methods for the Double primitive data type.")
    
    The amount of a line item's total amount that's exempt from tax calculation.

#### Return Value

Type: void

### setTaxAmount(taxAmount)

Sets the value of the TaxAmount field.

#### Signature

global void setTaxAmount(Double taxAmount)

#### Parameters

- **taxAmount**:
    
    Type: [Double](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_double.htm#apex_methods_system_double "Contains methods for the Double primitive data type.")
    
    The calculated amount of tax for a line item.

#### Return Value

Type: void

### setTotalAmount(totalAmount)

Sets the value of the TotalAmount field.

#### Signature

global void setTotalAmount(Double totalAmount)

#### Parameters

- **totalAmount**:
    
    Type: [Double](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_double.htm#apex_methods_system_double "Contains methods for the Double primitive data type.")
    
    The total amount of a line item, excluding tax.

#### Return Value

Type: void

### setTotalAmountWithTax(totalAmtWithTax)

Sets the value of the TotalAmountWithTax field.

#### Signature

global void setTotalAmountWithTax(Double totalAmtWithTax)

#### Parameters

- **totalAmtWithTax**:
    
    Type: [Double](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_double.htm#apex_methods_system_double "Contains methods for the Double primitive data type.")
    
    The total amount of a line item combined with the calculated tax for that line item.

#### Return Value

Type: void