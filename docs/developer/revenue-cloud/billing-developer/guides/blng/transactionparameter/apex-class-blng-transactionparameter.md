---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f81a35785eafa5101223bf44cc34335088afe08e464e934ab69a7856d45e532a
title: TransactionParameter Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/transactionparameter/apex-class-blng-transactionparameter.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-class-blng-transactionparameter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d632ba4e213ae0725f31fd46f04ee87ff916d6d0ab31ff86246e9201e17d2129
products:
  - Salesforce Billing
---

# TransactionParameter Class

Acts as a container to store calculation-specific information.

## Namespace

blng

-   **[TransactionParameter Methods](#transactionparameter-methods)**  


## TransactionParameter Methods

The following are methods for `TransactionParameter`.

-   **[setRequestingInvoiceId(requestingInvoiceId)](#setrequestinginvoiceidrequestinginvoiceid)**  


    Sets RequestingInvoiceId.

-   **[getRequestingInvoiceId()](#getrequestinginvoiceid)**  


    Gets Requesting InvoiceId.

-   **[setCardCodeResponse(cardCodeResponse)](#setcardcoderesponsecardcoderesponse)**  


    Sets cardCodeResponse.

-   **[getCardCodeResponse()](#getcardcoderesponse)**  


    Gets cardCodeResponse.

-   **[setCardNumber(requestingCreditCardNumber)](#setcardnumberrequestingcreditcardnumber)**  


    Sets requestingCreditCardNumber.

-   **[getCardNumber()](#getcardnumber)**  


    Gets requestingCreditCardNumber.

-   **[setPayment(paymentInstance)](#setpaymentpaymentinstance)**  


    Sets payment details like merchantRefId, RequestCreditCardNumber__c, CardCodeResponse__c, GatewayID__c. Also sets payment method details for PaymentType__c, CardExpirationYear__c, CardExpirationMonth__c, BankName__c, BankAccountType__c, BankAccountNumber__c, BankAccountName__c, CardType__c, BankRoutingCode__c if they aren't already set.

-   **[getPayment()](#getpayment)**  


    Gets Payment.

-   **[getMerchantId()](#getmerchantid)**  


    Gets merchantRefId.

-   **[setMerchantId()](#setmerchantid)**  


    Sets MerchantId.

-   **[getGatewayId()](#getgatewayid)**  


    Gets Gateway ID.

-   **[getResponseValueByKey()](#getresponsevaluebykey)**  


    Gets ResponseValueByKey

-   **[setGateway(gateway)](#setgatewaygateway)**  


    Sets Gateway ID.

-   **[setPaymentMethod(paymentMethod)](#setpaymentmethodpaymentmethod)**  


    Sets PaymentMethod.

-   **[getPaymentMethod()](#getpaymentmethod)**  


    Gets PaymentMethod.

-   **[setInvoice(invoice)](#setinvoiceinvoice)**  


    Sets invoice.

-   **[getInvoice()](#getinvoice)**  


    Gets Invoice.

-   **[setInputParameter(inputParameter)](#setinputparameterinputparameter)**  


    Sets the input parameters for a payment capture transaction.

-   **[getInputParameter()](#getinputparameter)**  


    Returns the input parameters sent from the `inputParameter` class.

-   **[setInvoiceLine(line)](#setinvoicelineline)**  


    Sets listOfInvoiceLine.

-   **[getInvoiceLine()](#getinvoiceline)**  


    Gets listOfInvoiceLine.

-   **[setTransaction(transactionInstance)](#settransactiontransactioninstance)**  


    Sets transaction instance and details like merchantRefId, RequestCreditCardNumber, ResponseCode, and GatewayID.

-   **[getTransaction()](#gettransaction)**  


    Gets Transaction.

-   **[setAccount(accountInstance)](#setaccountaccountinstance)**  


    Sets Account.

-   **[getAccount()](#getaccount)**  


    Gets Account.

-   **[setRequestBody(requestBody)](#setrequestbodyrequestbody)**  


    Sets RequestBody.

-   **[getRequestBody()](#getrequestbody)**  


    Gets RequestBody.

-   **[setFirstName(firstName)](#setfirstnamefirstname)**  


    Sets FirstName.

-   **[getFirstName()](#getfirstname)**  


    Gets FirstName.

-   **[setLastName(lastName)](#setlastnamelastname)**  


    Sets LastName.

-   **[getLastName()](#getlastname)**  


    Gets LastName.

-   **[setEmailId(emailId)](#setemailidemailid)**  


    Sets EmailId.

-   **[getEmailId()](#getemailid)**  


    Gets EmailId.

-   **[setStreet(street)](#setstreetstreet)**  


    Sets street.

-   **[getStreet()](#getstreet)**  


    Gets Street.

-   **[setCity(city)](#setcitycity)**  


    Sets City.

-   **[getCity()](#getcity)**  


    Gets City.

-   **[setState(state)](#setstatestate)**  


    Sets state.

-   **[getState()](#getstate)**  


    Gets State.

-   **[setZipCode(zipCode)](#setzipcodezipcode)**  


    Sets zip code.

-   **[getZipCode()](#getzipcode)**  


    Gets ZipCode.

-   **[setCountry(country)](#setcountrycountry)**  


    Sets Country.

-   **[getCountry()](#getcountry)**  


    Gets Country.

-   **[setPhone(phone)](#setphonephone)**  


    Sets phone.

-   **[getPhone()](#getphone)**  


    Gets Phone.

-   **[setCurrencyId(currencyId)](#setcurrencyidcurrencyid)**  


    Sets Currency Id.

-   **[getCurrencyId()](#getcurrencyid)**  


    Gets Currency Id.

-   **[setAmount(amount)](#setamountamount)**  


    Sets amount.

-   **[getAmount()](#getamount)**  


    Gets Amount.


### setRequestingInvoiceId(requestingInvoiceId)

Sets RequestingInvoiceId.

#### Signature

`global void setRequestingInvoiceId(Id requestingInvoiceId)`



#### Parameters

**_requestingInvoiceId_:** Type: Id

#### Return Value

Type: void

### getRequestingInvoiceId()

Gets Requesting InvoiceId.

#### Signature

`global Id getRequestingInvoiceId()`



#### Return Value

Type: Id

### setCardCodeResponse(cardCodeResponse)

Sets cardCodeResponse.

#### Signature

`global void setCardCodeResponse(String cardCodeResponse)`



#### Parameters

**_cardCodeResponse_:** Type: String

#### Return Value

Type: void

### getCardCodeResponse()

Gets cardCodeResponse.

#### Signature

`global String getCardCodeResponse()`



#### Return Value

Type: String

### setCardNumber(requestingCreditCardNumber)

Sets requestingCreditCardNumber.

#### Signature

`global void setCardNumber(String requestingCreditCardNumber)`



#### Parameters

**_requestingCreditCardNumber_:** Type: String

#### Return Value

Type: void

### getCardNumber()

Gets requestingCreditCardNumber.

#### Signature

`global String getCardNumber()`



#### Return Value

Type: String

### setPayment(paymentInstance)

Sets payment details like merchantRefId, RequestCreditCardNumber__c, CardCodeResponse__c, GatewayID__c. Also sets payment method details for PaymentType__c, CardExpirationYear__c, CardExpirationMonth__c, BankName__c, BankAccountType__c, BankAccountNumber__c, BankAccountName__c, CardType__c, BankRoutingCode__c if they aren't already set.

#### Signature

`global void setPayment(Payment__c paymentInstance)`



#### Parameters

**_paymentInstance_:** Type: Payment__c

#### Return Value

Type: void

### getPayment()

Gets Payment.

#### Signature

`global Payment__c getPayment()`



#### Return Value

Type: Payment__c

### getMerchantId()

Gets merchantRefId.

#### Signature

`global String getMerchantId()`



#### Return Value

Type: String

### setMerchantId()

Sets MerchantId.

#### Signature

`global String setMerchantId()`



#### Return Value

Type: String

### getGatewayId()

Gets Gateway ID.

#### Signature

`global String getGatewayId()`



#### Return Value

Type: String

### getResponseValueByKey()

Gets ResponseValueByKey

#### Signature

`global Map<String, String> getResponseValueByKey()`



#### Return Value

Type: Map\<String, String>

### setGateway(gateway)

Sets Gateway ID.

#### Signature

`global void setGateway(PaymentGateway__c gateway)`



#### Parameters

**_gateway_:** Type: PaymentGateway__c

#### Return Value

Type: void

### setPaymentMethod(paymentMethod)

Sets PaymentMethod.

#### Signature

`global void setPaymentMethod(PaymentMethod__c paymentMethod)`



#### Parameters

**_paymentMethod_:** Type: PaymentMethod__c

#### Return Value

Type: void

### getPaymentMethod()

Gets PaymentMethod.

#### Signature

`global PaymentMethod__c getPaymentMethod()`



#### Return Value

Type: PaymentMethod__c

### setInvoice(invoice)

Sets invoice.

#### Signature

`global void setInvoice(Invoice__c invoice)`



#### Parameters

**_invoice_:** Type: Invoice__c

#### Return Value

Type: void

### getInvoice()

Gets Invoice.

#### Signature

`global Invoice__c getInvoice()`



#### Return Value

Type: Invoice__c

### setInputParameter(inputParameter)

Sets the input parameters for a payment capture transaction.

#### Signature

`global void setInputParameter(InputParameter inputParameter)`



#### Parameters

**_inputParameter_:** Type: InputParameter

#### Return Value

Type: void

### getInputParameter()

Returns the input parameters sent from the `inputParameter` class.

#### Signature

`global InputParameter getInputParameter()`



#### Return Value

Type: InputParameter

### setInvoiceLine(line)

Sets listOfInvoiceLine.

#### Signature

`global void setInvoiceLine(InvoiceLine__c line)`



#### Parameters

**_line_:** Type: InvoiceLine__c

#### Return Value

Type: void

### getInvoiceLine()

Gets listOfInvoiceLine.

#### Signature

`global List<InvoiceLine__c> getInvoiceLine()`



#### Return Value

Type: List\<InvoiceLine__c>

### setTransaction(transactionInstance)

Sets transaction instance and details like merchantRefId, RequestCreditCardNumber, ResponseCode, and GatewayID.

#### Signature

`global void setTransaction(PaymentTransaction__c transactionInstance)`



#### Parameters

**_transactionInstance_:** Type: PaymentTransaction__c

#### Return Value

Type: void

### getTransaction()

Gets Transaction.

#### Signature

`global PaymentTransaction__c getTransaction()`



#### Return Value

Type: PaymentTransaction__c

### setAccount(accountInstance)

Sets Account.

#### Signature

`global void setAccount(Account accountInstance)`



#### Parameters

**_accountInstance_:** Type: Account

#### Return Value

Type: void

### getAccount()

Gets Account.

#### Signature

`global Account getAccount()`



#### Return Value

Type: Account

### setRequestBody(requestBody)

Sets RequestBody.

#### Signature

`global void setRequestBody(String requestBody)`



#### Parameters

**_requestBody_:** Type: String

#### Return Value

Type: void

### getRequestBody()

Gets RequestBody.

#### Signature

`global String getRequestBody()`



#### Return Value

Type: String

### setFirstName(firstName)

Sets FirstName.

#### Signature

`global void setFirstName(String firstName)`



#### Parameters

**_firstName_:** Type: String

#### Return Value

Type: void

### getFirstName()

Gets FirstName.

#### Signature

`global String getFirstName()`



#### Return Value

Type: String

### setLastName(lastName)

Sets LastName.

#### Signature

`global void setLastName(String lastName)`



#### Parameters

**_lastName_:** Type: String

#### Return Value

Type: void

### getLastName()

Gets LastName.

#### Signature

`global String getLastName()`



#### Return Value

Type: String

### setEmailId(emailId)

Sets EmailId.

#### Signature

`global void setEmailId(String emailId)`



#### Parameters

**_emailId_:** Type: String

#### Return Value

Type: void

### getEmailId()

Gets EmailId.

#### Signature

`global String getEmailId()`



#### Return Value

Type: String

### setStreet(street)

Sets street.

#### Signature

`global void setStreet(String street)`



#### Parameters

**_street_:** Type: String

#### Return Value

Type: void

### getStreet()

Gets Street.

#### Signature

`global String getStreet()`



#### Return Value

Type: String

### setCity(city)

Sets City.

#### Signature

`global void setCity(String city)`



#### Parameters

**_city_:** Type: String

#### Return Value

Type: void

### getCity()

Gets City.

#### Signature

`global String getCity()`



#### Return Value

Type: String

### setState(state)

Sets state.

#### Signature

`global void setState(String state)`



#### Parameters

**_state_:** Type: String

#### Return Value

Type: void

### getState()

Gets State.

#### Signature

`global String getState()`



#### Return Value

Type: String

### setZipCode(zipCode)

Sets zip code.

#### Signature

`global void setZipCode(String zipCode)`



#### Parameters

**_zipCode_:** Type: String

#### Return Value

Type: void

### getZipCode()

Gets ZipCode.

#### Signature

`global String getZipCode()`



#### Return Value

Type: String

### setCountry(country)

Sets Country.

#### Signature

`global void setCountry(String country)`



#### Parameters

**_country_:** Type: String

#### Return Value

Type: void

### getCountry()

Gets Country.

#### Signature

`global String getCountry()`



#### Return Value

Type: String

### setPhone(phone)

Sets phone.

#### Signature

`global void setPhone(String phone)`



#### Parameters

**_phone_:** Type: String

#### Return Value

Type: void

### getPhone()

Gets Phone.

#### Signature

`global String getPhone()`



#### Return Value

Type: String

### setCurrencyId(currencyId)

Sets Currency Id.

#### Signature

`global void setCurrencyId(String currencyId)`



#### Parameters

**_currencyId_:** Type: String

#### Return Value

Type: void

### getCurrencyId()

Gets Currency Id.

#### Signature

`global String getCurrencyId()`



#### Return Value

Type: String

### setAmount(amount)

Sets amount.

#### Signature

`global void setAmount(String amount)`



#### Parameters

**_amount_:** Type: String

#### Return Value

Type: void

### getAmount()

Gets Amount.

#### Signature

`global String getAmount()`



#### Return Value

Type: String

