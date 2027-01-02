---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c7bc3c1c21f45eb8fcf49641dfa0a023d54e82805817f6e8ff0bf9f5f2056f32
title: ArchiverAccessor Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-sf-archive/archiveraccessor/apex-class-sf-archive-archiveraccessor.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-sf-archive-archiveraccessor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b10e8a734974d518491f5bd08289cba4c06d1a543895e658ba22a18efdb0164a
products:
  - Salesforce Platform
---

# ArchiverAccessor Class

Provides access to Archive Apex. In tests, use `setMock()` to return a simulated response instead of making a live archive callout.

## Namespace

[SF_Archive](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-sf-archive.md)

## Usage

In an Apex test, call `setMock()` to register a mock response so your test doesn't make a live callout to archived data.

- **[ArchiverAccessor Methods](#archiveraccessor-methods)**

## ArchiverAccessor Methods

The following are methods for `ArchiverAccessor`.

- **[getMaskingStatus(requestId)](#getmaskingstatusrequestid)**

  Retrieves the status of a previously submitted masking request.

- **[maskArchivedRecords(inputFilters)](#maskarchivedrecordsinputfilters)**

  Submits an asynchronous request to mask archived records matching the supplied criteria.

- **[setMock(mock)](#setmockmock)**

  Instructs the Apex runtime to send a mock response whenever Archive Apex makes a callout, so you can test your Apex without accessing archived data.

### `getMaskingStatus(requestId)`

Retrieves the status of a previously submitted masking request.

#### Signature

`public static SF_Archive.ArchiverAccessorResponse getMaskingStatus(String requestId)`


#### Parameters

- **_requestId_**:

  Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

  The `request_id` returned in the `maskArchivedRecords` response body.

#### Return Value

Type: [SF_Archive.ArchiverAccessorResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/archiveraccessorresponse/apex-class-sf-archive-archiveraccessorresponse.md#archiveraccessorresponse-class)

Represents the response returned by Archive Apex methods.

### `maskArchivedRecords(inputFilters)`

Submits an asynchronous request to mask archived records matching the supplied criteria.

#### Signature

`public static SF_Archive.ArchiverAccessorResponse maskArchivedRecords(List<SF_Archive.Criteria> inputFilters)`


#### Parameters

- **_inputFilters_**:

  Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<SF_Archive.Criteria>

  A list of 1–10 criteria identifying the records to mask. Each criterion specifies an sObject API name, a field to match, and a matching value.

#### Return Value

Type: [SF_Archive.ArchiverAccessorResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/archiveraccessorresponse/apex-class-sf-archive-archiveraccessorresponse.md#archiveraccessorresponse-class)

Represents the response returned by Archive Apex methods.

### `setMock(mock)`

Instructs the Apex runtime to send a mock response whenever Archive Apex makes a callout, so you can test your Apex without accessing archived data.

#### Signature

`public static void setMock(System.HttpCalloutMock mock)`


#### Parameters

- _mock_

  - : Type: [System.HttpCalloutMock](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/httpcalloutmock/apex-interface-httpcalloutmock.md#httpcalloutmock-interface)

    The mock implementation that returns your simulated response.

#### Return Value

Type: Void

#### Example

This example tests global search against archived data. `MockHttpResponseGenerator` implements `HttpCalloutMock` and returns a simulated response, so the test runs without a live archive callout.



```apex
// MockHttpResponseGenerator.cls
@IsTest
public class MockHttpResponseGenerator implements HttpCalloutMock {
    public String fakeResponseJson;
    public Integer statusCode;
    String redirectHeader;

    public MockHttpResponseGenerator(String fakeResponseJson, Integer statusCode) {
        this.statusCode = statusCode;
        this.fakeResponseJson = fakeResponseJson;
        this.redirectHeader = '/example/test';
    }

    public HttpResponse respond(HttpRequest req) {
        HttpResponse res = new HttpResponse();
        res.setBody(this.fakeResponseJson);
        res.setStatusCode(this.statusCode);
        res.setHeader('Location', this.redirectHeader);
        return res;
    }
}
// SearchSdkTest.cls
@IsTest
public with sharing class SearchSdkTest {
    @IsTest
    private static void searchSdk() {
        String jsonBody = '{"records":[{"CaseNumber":"01916767","Id":"500Xx000000XXXXXX"}],"total_result_count":1,"scroll_id":"-1"}';

        SF_Archive.ArchiverAccessor.setMock(new MockHttpResponseGenerator(
            jsonBody, SF_Archive.ArchiverAccessorResponse.HTTP_200_OK));

        List<SF_Archive.SearchFilter> filters = new List<SF_Archive.SearchFilter>{
            new SF_Archive.SearchFilter('Name', 'test')
        };

        Test.startTest();
        SF_Archive.ArchiverAccessorResponse res =
            SF_Archive.ArchiverAccessor.performArchiverGlobalSearch('Account', filters);
        Test.stopTest();

        Assert.areEqual(SF_Archive.ArchiverAccessorResponse.HTTP_200_OK, res.getStatusCode());
        Assert.areEqual(jsonBody, res.getBody());
    }
}
```
