---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a44e742476afc6502d528484963d810b831322fac82b14d72c9e9ecde2269406
title: Datacloud Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-datacloud-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-datacloud-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6717b0fecfdf68716374df27966601096b7e1a23aedf285713127ce610663a04
products:
  - Salesforce Platform
---

# Datacloud Class

Purchase Data.com contact or company records, and retrieve purchase information.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

**note:** When your Data.com Prospector or Data.com Clean contract expires, Data.com features, objects, and fields will be removed from your org.

To support customers’ needs around compliance and to remain a leader in trust and privacy, Salesforce removed all contact data from the Data.com service on February 1, 2021.

For more information, see [Data.com Prospector and Clean Retirement](https://help.salesforce.com/articleView?id=000270376&language=en_US&type=1).

-   **[Datacloud Methods](#datacloud-methods)**  


    These methods are for `Datacloud`. All methods are static.


## Datacloud Methods

These methods are for `Datacloud`. All methods are static.

-   **[getCompaniesFromOrder(orderId, pageSize, page)](#getcompaniesfromorderorderid-pagesize-page)**  


    Get a list of purchased company records for an order.

-   **[getCompany(companyId)](#getcompanycompanyid)**  


    Get a company record.

-   **[getContact(contactId)](#getcontactcontactid)**  


    Get a contact.

-   **[getContactsFromOrder(orderId, page, pageSize)](#getcontactsfromorderorderid-page-pagesize)**  


    Get a list of purchased contacts for an order.

-   **[getOrder(orderId)](#getorderorderid)**  


    Get an order.

-   **[getUsage(userId)](#getusageuserid)**  


    Get purchase usage information for a user.

-   **[postOrder(orderInput)](#postorderorderinput)**  


    Purchase records that are listed in an input file.


### `getCompaniesFromOrder(orderId, pageSize, page)`

Get a list of purchased company records for an order.

#### API Version

32.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.DatacloudCompanies getCompaniesFromOrder(String orderId, String pageSize, String page)`



#### Parameters

- _orderId_

    - : Type: String

      ID of an order.

- _page_

    - : Type: Integer

      Number of the page that you want returned.

- _pageSize_

    - : Type: Integer

      Number of companies to show on a page. The default _pageSize_ is 25.

#### Return Value

Type: [`ConnectApi.DatacloudCompanies`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-datacloud-company-collection.md#connectapidatacloudcompanies)

### `getCompany(companyId)`

Get a company record.

#### API Version

32.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.DatacloudCompany getCompany(String companyId)`



#### Parameters

- _companyId_

    - : Type: String

      ID of a company in the Data.com database.

#### Return Value

Type: [`ConnectApi.DatacloudCompany`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-datacloud-company.md#connectapidatacloudcompany)



### `getContact(contactId)`

Get a contact.

#### API Version

32.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.DatacloudContact getContact(String contactId)`



#### Parameters

- _contactId_

    - : Type: String

      ID of a contact in the Data.com database.

#### Return Value

Type: [`ConnectApi.DatacloudContact`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-datacloud-contact.md#connectapidatacloudcontact)



### `getContactsFromOrder(orderId, page, pageSize)`

Get a list of purchased contacts for an order.

#### API Version

32.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.DatacloudContacts getContactsFromOrder(String orderId, String page, String pageSize)`



#### Parameters

- _orderId_

    - : Type: String

      ID of an order.

- _page_

    - : Type: Integer

      Number of the page that you want returned.

- _pageSize_

    - : Type: Integer

      Number of contacts to show on a page. The default _pageSize_ is 25.

#### Return Value

Type: [`ConnectApi.DatacloudContacts`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-datacloud-contact-collection.md#connectapidatacloudcontacts)

### `getOrder(orderId)`

Get an order.

#### API Version

32.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.DatacloudOrder getOrder(String orderId)`



#### Parameters

- _orderId_

    - : Type: String

      ID of an order.

#### Return Value

Type: [`ConnectApi.DatacloudOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-datacloud-order.md#connectapidatacloudorder)



### `getUsage(userId)`

Get purchase usage information for a user.

#### API Version

32.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.DatacloudPurchaseUsage getUsage(String userId)`



#### Parameters

- _userId_

    - : Type: String

      ID of a user.

#### Return Value

Type: [`ConnectApi.DatacloudPurchaseUsage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-datacloud-purchase-usage.md#connectapidatacloudpurchaseusage)



### `postOrder(orderInput)`

Purchase records that are listed in an input file.

#### API Version

32.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.DatacloudOrder postOrder(ConnectApi.DatacloudOrderInput orderInput)`



#### Parameters

- _orderInput_

    - : Type: [`ConnectApi.DatacloudOrderInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-datacloud-order.md#connectapidatacloudorderinput)

      A list that contains IDs for the contacts or companies that you want to see.

#### Return Value

Type: [`ConnectApi.DatacloudOrder`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-datacloud-order.md#connectapidatacloudorder)

#### Example


```apex
ConnectApi.DatacloudOrderInput inputOrder=new ConnectApi.DatacloudOrderInput();
List<String> ids=new List<String>();
ids.add('1234');
inputOrder.companyIds=ids;
ConnectApi.DatacloudOrder datacloudOrderRep = ConnectApi.Datacloud.postOrder(inputOrder);
```

