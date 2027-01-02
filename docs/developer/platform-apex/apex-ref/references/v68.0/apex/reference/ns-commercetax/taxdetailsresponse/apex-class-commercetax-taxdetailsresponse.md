---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 65c1b561694c77295fa97e98da5c63983322fcae51df45c82466441b8eb8e979
title: TaxDetailsResponse Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercetax/taxdetailsresponse/apex-class-commercetax-taxdetailsresponse.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercetax-taxdetailsresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3aea37b28bb5ec9f385ed27c8fa369ac75dbd7d54f5ba523b116f441aeafd21f
products:
  - Salesforce Platform
---

# TaxDetailsResponse Class

Stores details of the tax values that an external tax engine calculates in response to a tax calculation request.

## Namespace

[CommerceTax](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercetax.md)

## Usage

If your tax calculation request contains multiple line items, we recommend building your adapter using a list of `TaxDetailsResponse` instances. Each instance represents the tax details calculated for a given line item.

## Example


```apex
List<commercetax.TaxDetailsResponse> taxDetailsResponses = new List<commercetax.TaxDetailsResponse>();
                 for(integer i =0;i<1;i++){
                     Integer rate  = 1;
                     Double taxableAmount = lineItem.amount;
                     commercetax.TaxDetailsResponse taxDetailsResponse = new commercetax.TaxDetailsResponse();
                     taxDetailsResponse.setRate(Double.valueOf(rate));
                     taxDetailsResponse.setTaxableAmount(taxableAmount);
                     Double tax = taxableAmount*rate;
                     totalLineTax+=tax;
                     taxDetailsResponse.setTax(taxableAmount*rate);
                     taxDetailsResponse.setExemptAmount(0);
                     taxDetailsResponse.setExemptReason('exemptReason');
                     taxDetailsResponse.setTaxRegionId('taxRegionId');
                     taxDetailsResponse.setTaxId(String.valueOf(getRandomInteger(0,2323233)));
                     taxDetailsResponse.setSerCode('serCode');
                     taxDetailsResponse.setTaxAuthorityTypeId('taxAuthorityTypeId');
                     if(request.DocumentCode == 'SetsNullForResponseWithoutException'){
                         taxDetailsResponse.setImposition(null);
                     }else{
                         commercetax.ImpositionResponse imposition = new commercetax.ImpositionResponse();
                         imposition.setSubType('subtype');
                         imposition.setType('type');
                         taxDetailsResponse.setImposition(imposition);
                     }
 
                     if(request.DocumentCode == 'SetsNullForResponseWithoutException'){
                         taxDetailsResponse.setJurisdiction(null);
                     }else{
                         commercetax.JurisdictionResponse jurisdiction = new commercetax.JurisdictionResponse();
                         jurisdiction.setCountry('country');
                         jurisdiction.setRegion('region');
                         jurisdiction.setName('name');
                         jurisdiction.setStateAssignedNumber('stateAssignedNo');
                         jurisdiction.setId('id');
                         jurisdiction.setLevel('level');
                         taxDetailsResponse.setJurisdiction(jurisdiction);
                     }
 
                     taxDetailsResponses.add(taxDetailsResponse);
                 }
                 lineItemResponse.setTaxes(taxDetailsResponses);
                 totalTax +=totalLineTax;
                 totalAmount+=lineItem.amount;
```

-   **[TaxDetailsResponse Methods](#taxdetailsresponse-methods)**  


    Learn more about the available methods with the `TaxDetailsResponse` class.


## TaxDetailsResponse Methods

Learn more about the available methods with the `TaxDetailsResponse` class.

The `TaxDetailsResponse` class includes these methods.

-   **[setCustomTaxAttributes(customTaxAttributes)](#setcustomtaxattributescustomtaxattributes)**  


    Uses an instance of `CustomTaxAttributesResponse` class to include additional attributes in the tax response at the tax line item level.

-   **[setExemptAmount(exemptAmount)](#setexemptamountexemptamount)**  


    Sets the ExemptAmount field of the `TaxDetailsResponse` class.

-   **[setExemptReason(reason)](#setexemptreasonreason)**  


    Sets the ExemptReason field of the `TaxDetailsResponse` class.

-   **[setImposition(imposition)](#setimpositionimposition)**  


    Sets the Imposition field of the `TaxDetailsResponse` class using an instance of the `ImpositionResponse` class.

-   **[setJurisdiction(jurisdiction)](#setjurisdictionjurisdiction)**  


    Sets the Jurisdiction field of the `TaxDetailsResponse` using an instance of the `JurisdictionResponse` class.

-   **[setRate(rate)](#setraterate)**  


    Sets the Rate field of the `TaxDetailsResponse` class.

-   **[setSerCode(serCode)](#setsercodesercode)**  


    Sets the Service Code field of the `TaxDetailsResponse` class.

-   **[setTax(tax)](#settaxtax)**  


    Sets the Tax field of the `TaxDetailsResponse` class.

-   **[setTaxAuthorityTypeId(taxAuthorityTypeId)](#settaxauthoritytypeidtaxauthoritytypeid)**  


    Sets the TaxAuthorityTypeId field of the `TaxDetailsResponse` class.

-   **[setTaxId(taxId)](#settaxidtaxid)**  


    Sets the TaxId field of the `TaxDetailsResponse` class.

-   **[setTaxRegionId(taxRegionId)](#settaxregionidtaxregionid)**  


    Sets the TaxRegionId field on the `TaxDetailsResponse` class.

-   **[setTaxRuleDetails(taxRuleDetails)](#settaxruledetailstaxruledetails)**  


    Sets the TaxRuleDetails field of the `TaxDetailsResponse` class.

-   **[setTaxableAmount(taxableAmount)](#settaxableamounttaxableamount)**  


    Sets the TaxableAmount field of the `TaxDetailsResponse class`.


### `setCustomTaxAttributes(customTaxAttributes)`

Uses an instance of `CustomTaxAttributesResponse` class to include additional attributes in the tax response at the tax line item level.

#### Signature

`global void setCustomTaxAttributes(commercetax.CustomTaxAttributesResponse customTaxAttributes)`



#### Parameters

-   **_customTaxAttributes_**:

    Type: [CustomTaxAttributesResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/customtaxattributesresponse/apex-class-commercetax-customtaxattributesresponse.md#customtaxattributesresponse-class)

    Additional

    data or custom attributes to include in the tax response.


#### Return Value

Type: void

### `setExemptAmount(exemptAmount)`

Sets the ExemptAmount field of the `TaxDetailsResponse` class.

#### Signature

`global void setExemptAmount(Double exemptAmount)`



#### Parameters

-   **_exemptAmount_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

    Amount of tax on a line item that is exempt from tax calculation.


#### Return Value

Type: void

### `setExemptReason(reason)`

Sets the ExemptReason field of the `TaxDetailsResponse` class.

#### Signature

`global void setExemptReason(String reason)`



#### Parameters

-   **_reason_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Optional user-defined information on why a tax exemption applies to a line item.


#### Return Value

Type: void

### `setImposition(imposition)`

Sets the Imposition field of the `TaxDetailsResponse` class using an instance of the `ImpositionResponse` class.

#### Signature

`global void setImposition(commercetax.ImpositionResponse imposition)`



#### Parameters

-   **_imposition_**:

    Type: [ImpositionResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/impositionresponse/apex-class-commercetax-impositionresponse.md#impositionresponse-class)

    Contains information about why tax was imposed on a line item.


#### Return Value

Type: void

### `setJurisdiction(jurisdiction)`

Sets the Jurisdiction field of the `TaxDetailsResponse` using an instance of the `JurisdictionResponse` class.

#### Signature

`global void setJurisdiction(commercetax.JurisdictionResponse jurisdiction)`



#### Parameters

-   **_jurisdiction_**:

    Type: [JurisdictionResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/jurisdictionresponse/apex-class-commercetax-jurisdictionresponse.md#jurisdictionresponse-class)

    Contains address information about the tax jurisdiction used in the tax calculation process.


#### Return Value

Type: void

### `setRate(rate)`

Sets the Rate field of the `TaxDetailsResponse` class.

#### Signature

`global void setRate(Double rate)`



#### Parameters

-   **_rate_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

    Tax used during tax calculation.

    This value is often a decimal amount, such as 0.1 or 0.06, based on the applied tax percentage.


#### Return Value

Type: void

### `setSerCode(serCode)`

Sets the Service Code field of the `TaxDetailsResponse` class.

#### Signature

`global void setSerCode(String serCode)`



#### Parameters

-   **_serCode_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    Service code used in tax calculation.


#### Return Value

Type: void

### `setTax(tax)`

Sets the Tax field of the `TaxDetailsResponse` class.

#### Signature

`global void setTax(Double tax)`



#### Parameters

-   **_tax_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

    Amount of tax

    for a line item.


#### Return Value

Type: void

### `setTaxAuthorityTypeId(taxAuthorityTypeId)`

Sets the TaxAuthorityTypeId field of the `TaxDetailsResponse` class.

#### Signature

`global void setTaxAuthorityTypeId(String taxAuthorityTypeId)`



#### Parameters

-   **_taxAuthorityTypeId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    ID of the organization that oversees tax collection.


#### Return Value

Type: void

### `setTaxId(taxId)`

Sets the TaxId field of the `TaxDetailsResponse` class.

#### Signature

`global void setTaxId(String taxId)`



#### Parameters

-   **_taxId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    ID value used to determine

    the tax for an individual or business.


#### Return Value

Type: void

### `setTaxRegionId(taxRegionId)`

Sets the TaxRegionId field on the `TaxDetailsResponse` class.

#### Signature

`global void setTaxRegionId(String taxRegionId)`



#### Parameters

-   **_taxRegionId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    ID of the tax region used in tax calculation. A tax region represents a geographical area where tax is applied.


#### Return Value

Type: void

### `setTaxRuleDetails(taxRuleDetails)`

Sets the TaxRuleDetails field of the `TaxDetailsResponse` class.

#### Signature

`global void setTaxRuleDetails(commercetax.RuleDetailsResponse taxRuleDetails)`



#### Parameters

-   **_taxRuleDetails_**:

    Type: [RuleDetailsResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/ruledetailsresponse/apex-class-commercetax-ruledetailsresponse.md#ruledetailsresponse-class)

    Information about

    the Salesforce tax rules used during tax calculation.


#### Return Value

Type: void

### `setTaxableAmount(taxableAmount)`

Sets the TaxableAmount field of the `TaxDetailsResponse class`.

#### Signature

`global void setTaxableAmount(Double taxableAmount)`



#### Parameters

-   **_taxableAmount_**:

    Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

    Amount that c

    an be taxed on a line item.


#### Return Value

Type: void

