---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 49c989183823f6172112b866a3153f27e64b398609f796720190db828b1482a9
title: Get Offers by Catalog API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-get-offers-by-catalog-api.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-get-offers-by-catalog-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9730fef745a8cb879d0ca3d09950e76ca3c6eeb10eef0bcdc1b637e24a1fcff1
products:
  - Industry Solutions
---
# Get Offers by Catalog API

The Get Offers by Catalog API provides the ability to retrieve products and promotions that are modeled within the Shared Catalog.

The specified catalog code identifies the catalog that contains offers (products and promotions). You can optionally specify a page size to limit the number of results returned. The sort order of the result is based on the sequence field or another specified field. You can search either by name or description.

The API also supports Get Filtered Products, where offers that contain specified child offers are returned. A response code of 200 indicates a successful call while 400 indicates a failed response.

This API supports both anonymous and logged-in users. You use the **isloggedin** flag to indicate whether the user is logged in or not.

For known users - that is, when isloggedIn=true and a context is specified - the Get Offers by Catalog API returns a qualification node for each offer. The qualification node indicates whether the qualification rules passed or failed for a given offer. qualificationType: Pass indicates that the offer passed qualification rules, whereas qualificationType: Fail indicates that the offer did not pass qualification rules.

For anonymous users, the API returns only qualified offers and the qualificationType node is not returned. Offers that are not qualified are not returned.

When executing the Get Offers API for anonymous users, Digital Commerce supports the following:

- Only qualified offers as part of the API response.

- Base adjustments and overrides.

When executing the Get Offers API for known users, Digital Commerce supports the following:

- Qualified and unqualified offers in the API response within the qualification node.

- Base prices, adjustments, and override prices are supported.

Pricing context eligibility rules are not supported for anonymous and known users for Get Offers.

## Rules Supported

- [Context Eligibility Rules with Digital Commerce](https://developer.salesforce.com/docs/industries/cme/guide/comms-t-context-eligibility-rules.md)

- Response contains Base Prices only (see [Product Pricing in EPC](https://help.salesforce.com/s/articleView?id=ind.comms_product_pricing_in_epc.htm))

- [Using Context Rules with Digital Commerce APIs](https://developer.salesforce.com/docs/industries/cme/guide/comms-t-defining-context-eligibility-rules.md)

- No advanced rules are supported.

## Prerequisites

- The Catalog should have the CatalogCode**c field populated. No spaces are permitted in CatalogCode**c.

- Products should have ProductCode populated. No spaces are permitted in ProductCode.

- Promotions should have Code**c populated and no space is allowed in Code**c.

- Catalog should be present with products and promotions attached to it as records under CatalogProductRelationship\_\_c object.

- Catalog should be attached to a default price list through DefaultPriceList**c field on Catalog**c object.

- Price list entries should exist for all the products attached to the catalog.

- All products present under associated promotions (for a catalog ), must also have a relationship with catalog. Products should be added to Catalog, before adding them to any promotion associated with the catalog.

- A record should be created under the Vlocity API Metadata object for getOffers API. This can be populated by running a batch job named as LOAD API METADATA which is present under CMT Administration > Cacheable API Jobs.

- (Optional) To cache records that are associated with the getOffers API you can optionally run the Populate API Cache batch job (located in CMT Administration > Cacheable API Jobs). After populating, context eligibility and pricing records, you can also run the batch job using the following statement: `database.executeBatch(new BatchCacheProcessor('getOffers'));`

- Product Eligibility and Availability interface implementations are not supported. The eligibility rules that are supported by the DC APIs are controlled by [context rules](https://help.salesforce.com/s/articleView?id=ind.comms_context_rules_framework.htm).

- [Enable Usage Pricing](https://help.salesforce.com/s/articleView?id=ind.comms_enable_usage_pricing_for_industries_cpq.htm)

## Parameters

For API parameter names and descriptions, see [Digital Commerce REST API](https://developer.salesforce.com/docs/industries/cme/references/dc-rest1?meta=Summary).

For information about returning Product2 or Promotion fields that are not returned by default, see [Retrieving Additional Product2 or Promotion Fields](https://developer.salesforce.com/docs/industries/cme/guide/comms-t-retrieving-additional-product2-or-promotion-fields.md).

**note:** Always pass an offset when using page size. Without an offset, large page sizes may exceed Salesforce-governed limits or cause issues like heap size errors.

## GetOffersByCatalog for an anonymous user

In the examples that follow, braces around items ( { } ) indicate replaceable parameters that you specify.

```nolang
GET /v3/catalogs/{catalog_code}/offers
```

Return a list of offers:

```nolang
Method: GET

API:
/services/apexrest/vlocity_cmt/v3/catalogs/{catalog_code}/offers

```

The GetOffersByCatalog API supports pagination. The response contains an action named nextOffersAction which contains a REST URL you can use to fetch the products on the next logical page.

Return a list of offers and specify a page size of 20:

```nolang
Method: GET

API:
/services/apexrest/vlocity_cmt/v3/catalogs/{catalog_code}/offers?offset=0&pageSize=20
```

Return a list of offers and specify a page size and offset:

```nolang
Method: GET

API:
/services/apexrest/vlocity_cmt/v3/catalogs/{catalog_code}/offers?offset=20&pageSize=20
```

Return a list of offers and specify a context:

```nolang
Method: GET

API:
/services/apexrest/vlocity_cmt/v3/catalogs/{catalog_code}/offers?context={"Status":"Active"}

```

Context parameters that specify which offers qualify for the end user can be passed to the API.

Return a list of offers and specify multiple contexts:

```nolang
Method: GET

API:
/services/apexrest/vlocity_cmt/v3/catalogs/{catalog_code}/offers?context={"SLA__c":"Silver","Status":"Inactive"}
```

Sorting is based on fields passed from the Catalog Product Relationship object. Because the offers list contains both products and promotions, the parameter on which to sort the offer list is added to the records of the Catalog Product Relationship object.

Return a list of offers sorted by sequence number:

```nolang
Method: GET

API:
/services/apexrest/vlocity_cmt/v3/catalogs/{catalog_code}/offers?sortby=vlocity_cmt__SequenceNumber__c_ASC
```

Return a list of offers sorted by Active status:

```nolang
Method: GET

API:
/services/apexrest/vlocity_cmt/v3/catalogs/{catalog_code}/offers?sortby=vlocity_cmt__SequenceNumber__c_ASC,Name_DESC&context={"Status":"Active"}
```

## GetOffersByCatalog for a logged-in user

Retrieves offers from the specified Catalog (identified by the Catalog Code). Offers can be a product or a promotion. The sortby parameter can sort featured offers first in the result set.

```nolang
GET /v3/catalogs/{catalog_code}/offers?context{"accountid":"account_ID"}&isloggedin=true
```

Here are some examples:

Return a list of offers for a logged-in user:

```nolang
Method: GET

API:
/services/apexrest/vlocity_cmt/v3/catalogs/{catalog_code}/offers?context={"accountId":"{account_number}"}&isloggedIn=true
```

Return a list of offers for a known user and specify a page size of 20:

```nolang
Method: GET

API:
/services/apexrest/vlocity_cmt/v3/catalogs/{catalog_code}/offers?offset=0&pageSize=20?context={"accountId":"{account_number}"}&isloggedIn=true
```

The rest of the examples are all in the same format as for anonymous users, except that a context is specified and the isloggedIn parameter is set to true.
