---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e20969a06ef44ecec8337b4b45881ed5efb6b015dc8e2d1131308c754c83a718
title: Care Services Review Resources
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/resources/auth-requests/hc-resource-care-services-review.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/hc-resource-care-services-review.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 54d17d3716f003846cb107b0286598504c727917a1f41caedb8cac1e259c5edf
products:
  - Life Sciences
---

# Care Services Review Resources

Use these resources to create or update care services review requests, or get information about the status of existing requests.

Available resources:

|Resource|Description|
|--------|-----------|
|[`/services/data/vXX.X/connect/health/care-services`](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_resource_care_services_review.htm#connect_resources_create_care_services_review)|Create care services review requests.|
|[`/services/data/vXX.X/connect/health/care-services`](#care-services-review-requests-patch)|Update existing care services review requests.|
|[`/services/data/vXX.X/connect/health/care-services/{ids}`](#care-services-review-requests-get)|Get details of existing care services review requests. Replace `{ids}` with a semicolon-separated list of IDs.|

## Care Services Review Requests (GET)

Get details of existing care services review requests.

### Resource

`/services/data/vXX.X/connect/health/care-services/{ids}`

Replace `{ids}` with a semicolon-separated list of IDs. The items in this list can be Salesforce ID, or a `SourceSystemIdentifier`. Use `idName` query parameter to specify the type of `{ids}` provided in the URI.

URI Example to retrieve care requests using Salesforce IDs:


```nolang
/connect/health/care-services/0Uk7859783498540;0Uk6712899900;0Um4367564378788?idName=Id&sectionNames=Subscriber;CareRequest
```

**important:** Ensure that semicolon character is not a part of any `id`, if using `SourceSystemIdentifier` to retrieve care requests.

### Available version

46.0

### Authentication

Use OAuth to connect to Salesforce and get an access token. Pass the access token in your requests. For more information, see [Connect to Connect REST API Using OAuth](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/quickstart_connecting.htm).

### HTTP methods

GET

### Query parameters

|Parameter Name|Type|Description|Required|Available Version|
|--------------|----|-----------|--------|-----------------|
|`idName`|String|Indicates the type of identifiers used in the path parameter `ids`. The valid values are:<ul><li>`id`: Salesforce object ID.</li><li>`SourceSystemIdentifier`: ID of the external system.</li></ul>|Yes|46.0|
|`sectionNames`|String|Semicolon separated list of section names for which data is requested. For example, `Subscriber, Patient, CareDiagnoses, CareRequestItems, CareRequestDrugs, TransportLocations, CareRequest`, or `CareRequestCase`.|No|46.0|

### Response body for GET

[Care Authorization Request Get Result](https://developer.salesforce.com/docs/industries/responses/connect-responses-care-authorization-request-get-result.md)

## Care Services Review Requests (POST)

Create care services review requests or update existing requests.

-   You must have Person Accounts enabled to use these APIs.
-   After enabling person accounts, enable name suffixes.

    1.  Navigate to **Setup** | **Customize** | **User Interface**.
    2.  In **Name Settings**, select **Enable Name Suffixes for Person Names** and save.
-   You can create or update up to 25 care services requests.

### Resource

`/services/data/vXX.X/connect/health/care-services`

### Available version

46.0

### Authentication

Use OAuth to connect to Salesforce and get an access token. Pass the access token in your requests.

### HTTP methods

POST

### Request body for POST

**Properties**

|Name|Type|Description|Required|Available Version|
|----|----|-----------|--------|-----------------|
|`careRequestsList`|[Care Authorization Request Input](https://developer.salesforce.com/docs/industries/requests/connect-requests-care-authorization-request-input.md)[]|List of Care Requests to be created or updated. (Up to 25 items.)|Yes|46.0|

**JSON Schema**


```nolang

{
  "careRequestsList": [
    {
      "careRequestCase": {
        "caseOrigin": "Web"
      },
      "careRequest": {
        "recordType": "Admission",
        "authorizationRefIdentifier": "1234",
        "name": "Headache",
        "member": "001RM000005XHdbYAG",
        "memberPrimaryPlan": "0SqRM00000000Fp0AI",
        "caseSubStatus": "active",
        "servicingFacility": {
          "npi": "742963",
          "servicingFacilityId": "0klRM0000004CBnYAM"
        },
        "requestingPractitioner": {
          "npi": "11111",
          "healthCareProviderId": "0cmRM0000000tldYAA"
        }
      },
      "careRequestItems": [
        {
          "authApprovalIdentifier": "123",
          "authorizationRefIdentifier": "123",
          "name": "CRI Connect-1.0",
          "procedureCodeSet": "0hxxG0000008hKxxAI",
          "requestType": "Order",
          "priority": "Stat",
          "healthcareProcedureCode": "0XSxx000000SXxxA2",
          "reasonCode": "0hsRM00000003ytYAA",
          "servicingFacility": {
            "npi": "742963",
            "servicingFacilityId": "0klRM0000004CBnYAM"
          },
          "servicingProvider": {
            "npi": "11111",
            "healthCareProviderId": "0cmRM0000000tldYAA"
          },
          "clinicalServiceRequestId": "0jyRM0000004CAGYA2"
        }
      ],
      "careDiagnoses": [
        {
          "name": "CD Connect 1.0",
          "presentOnAdmission": "Yes",
          "diagnosisCodeSet": "0hsSG0000008hKjYAI",
          "healthcareDiagnosisCode": "0XNSG0000000PjB4AU",
          "healthConditionId": "0j4RM0000004Mk9YAE"
        }
      ],
      "careRequestDrugs": [
        {
          "name": "CRD Connect 1.0",
          "status": "Active",
          "statusReason": "Insufficient Information",
          "requestType": "Filler Order",
          "drugAdministrationSetting": "Inpatient",
          "priority": "Routine",
          "medicationRefObjectId": "0kmRM0000004CSeYAM",
          "authApprovalIdentifier": "123",
          "authorizationRefIdentifier": "123",
          "servicingFacility": {
            "npi": "742963",
            "servicingFacilityId": "0klRM0000004CBnYAM"
          },
          "servicingProvider": {
            "npi": "11111",
            "healthCareProviderId": "0cmRM0000000tldYAA"
          }
        }
      ],
      "assessmentLinks": [
          {
            "id": "0U3SG00000068Cb0AI"     
          },
      "patient": {
        "memberId": "001RM000005XHdbYAG",
        "lastName": "Green",
        "firstName": "Charles",
        "birthDate": "2001-10-26T21:32:52"
      }
    }
  ]
}

```

**Root XML tag:** `<careRequestsList>`

### Response body for POST

[Care Authorization Request Result](https://developer.salesforce.com/docs/industries/responses/connect-responses-care-authorization-request-result.md)

## Care Services Review Requests (PATCH)

Update care services review requests or update existing requests.

-   You must have Person Accounts enabled to use these APIs.
-   After enabling person accounts, enable name suffixes.

    1.  Navigate to **Setup** | **Customize** | **User Interface**.
    2.  In **Name Settings**, select **Enable Name Suffixes for Person Names** and save.
-   For PATCH, if the request body contains IDs for `CareRequestitem`, `CareRequestDrug`, or `CareDiagnosis`, then the corresponding records are updated, else the new child records are created.

### Resource

`/services/data/vXX.X/connect/health/care-services`

### Available version

46.0

### Authentication

Use OAuth to connect to Salesforce and get an access token. Pass the access token in your requests.

### HTTP methods

PATCH

### Request body for PATCH

[Care Requests Update List Input](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/connect_requests_care_request_list_update_input.htm)

### Response body for PATCH

[Care Authorization Request Result](https://developer.salesforce.com/docs/industries/responses/connect-responses-care-authorization-request-result.md)

**See Also**  


-   [*Salesforce Help*: Enable Person Accounts](https://help.salesforce.com/articleView?id=account_person_enable.htm)
-   [Connect to Connect REST API Using OAuth](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/quickstart_connecting.htm)

