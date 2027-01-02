---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 963836de22ae3de10770d84c25cffb6c5d150c032b0e35ec2066f15aa944c455
title: InputParameter Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/inputparameter/apex-class-blng-inputparameter.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-class-blng-inputparameter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb258ab47673a6ddc728c6dd13d9dc08d60d44ef42db29e18c3989e06db36d74
products:
  - Salesforce Billing
---

# InputParameter Class

Captures and retrieves additional parameters to be sent during the capture payment transaction.

## Namespace

blng

-   **[InputParameter Methods](#inputparameter-methods)**  


## InputParameter Methods

The following are methods for `InputParameter`.

-   **[setAdditionalParameters(additionalParams)](#setadditionalparametersadditionalparams)**  


    Creates a map of any additional parameters that the user sent with the payment capture request. This method and its parameters are optional.

-   **[getAdditionalParameters()](#getadditionalparameters)**  


    Returns additional parameters sent during the capture payment request.


### setAdditionalParameters(additionalParams)

Creates a map of any additional parameters that the user sent with the payment capture request. This method and its parameters are optional.

#### Signature

`global static void setAdditionalParameters(Map<String,String> additionalParams)`



#### Parameters

**_additionalParams_:** Type: Map\<String,String>

#### Return Value

Type: void

### getAdditionalParameters()

Returns additional parameters sent during the capture payment request.

#### Signature

`global static Map<string, string> getAdditionalParameters()`



#### Return Value

Type: Map\<String, String>

