---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b260a7e333bbb45a6f5c1ad72f753a3f750676c6e16fb80466aaaf19c9b1079d
title: Configuration Item Impact Associations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/agentforce-it-service/references/generated-api-specs/ci-impactasso-api.md
canonical_url: https://developer.salesforce.com/docs/service/agentforce-it-service/references/ci-impactasso-api
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e52b507ef5695c300f41f59de7fb9a8318b38be17563849590933466a33e24f
products:
  - Agentforce IT Service
---
Configuration Item Impact Associations

# Configuration Item Impact Associations

Retrieve, create, and delete Configuration Item (CI) impact associations for objects, including IncidentConfigurationItem, ProblemConfigurationItem, and ChangeRequestCnfgItem.

**Version:** v69.0

## Servers

*   `https://{MyDomainName}.my.salesforce.com/services/data/{version}` API server for your Salesforce org.
    *   ``MyDomainName (default None) Your org's My Domain name, which is used as a subdomain for the URLs that Salesforce uses to serve your org. For example, if your Lightning URL is `https://yourcompanyname.lightning.force.com`, then your My Domain name is `yourcompanyname`. Find your My Domain name and login URL on the My Domain page in Setup, or use the `getMyDomainName()` method in the Apex Domain class.``
    *   ``version (default v69.0) A Salesforce API version in the format `vXX.X`. To get a list of available versions, make a request to `/services/data`.``

## Operations

### GET getCIImpactAssociations

`GET /connect/cmdb/ciImpactAssociations`

Display name: CI Impact Group. Operation ID: `getCIImpactAssociations`. Tags: Configuration Item Impact Associations.

Retrieve, create, and delete Configuration Item (CI) impact associations for objects, including IncidentConfigurationItem, ProblemConfigurationItem, and ChangeRequestCnfgItem.

Retrieve the Configuration Item (CI) impact associations for an object. The response lists each associated Configuration Item and its impact relationship type.

#### Parameters

*   `entityType` (query, string) Type of object.  
    Allowed values: `Incident`, `Problem`, `ChangeRequest`.
    
    _Example_
    
    ```
    Incident
    ```
    
*   `entityId` (query, string, required) Salesforce ID of the object.
    
    _Example_
    
    ```
    0Zxxx0000000001AAA
    ```
    

#### Responses

*   **200** Successfully retrieved Configuration Itemimpact associations.
    
    Media type: `application/json`. Schema: `CIImpactAssociationListOutputRepresentation`.
    
    _Example: getCiImpactAssociationsResponse_ Example response
    
    ```
    {
      "ciImpactAssociations": [
        {
          "configurationItem": "ci-0001-web-server-01",
          "junctionEntityId": "0Zyxx0000000001AAA",
          "relationshipType": "Affected"
        }
      ],
      "entityId": "0Zxxx0000000001AAA",
      "entityType": "Incident"
    }
    ```
    
*   **404** Object not found.
    
    Media type: `application/json`. Schema: `ErrorRepresentation`.
    

### POST addCIImpactAssociation

`POST /connect/cmdb/ciImpactAssociations`

Display name: CI Impact Group. Operation ID: `addCIImpactAssociation`. Tags: Configuration Item Impact Associations.

Retrieve, create, and delete Configuration Item (CI) impact associations for objects, including IncidentConfigurationItem, ProblemConfigurationItem, and ChangeRequestCnfgItem.

Associate a Configuration Item (CI) with an object and specify whether the Configuration Item is affected or impacted. The response contains the ID of the new association.

#### Parameters

*   `entityType` (query, string) Type of object.  
    Allowed values: `Incident`, `Problem`, `ChangeRequest`.
    
    _Example_
    
    ```
    Incident
    ```
    
*   `entityId` (query, string, required) Salesforce ID of the object.
    
    _Example_
    
    ```
    0Zxxx0000000001AAA
    ```
    

#### Request body (required)

Media type: `application/json`. Schema: `CIImpactAssociationInputRepresentation`.

_Example: createCiImpactAssociationRequest_ Example request

```
{
  "ciId": "ci-0001-web-server-01",
  "entityId": "0Zxxx0000000001AAA",
  "entityType": "Incident",
  "impactType": "Affected"
}
```

#### Responses

*   **200** Successfully added the Configuration Item impact association.
    
    Media type: `application/json`. Schema: `CIImpactAssociationActionOutputRepresentation`.
    
    _Example: createCiImpactAssociationResponse_ Example response
    
    ```
    {
      "junctionEntityId": "0Zyxx0000000001AAA",
      "message": "Configuration Item Impact Association added/deleted successfully.",
      "success": true
    }
    ```
    
*   **400** Bad request.
    
    Media type: `application/json`. Schema: `ErrorRepresentation`.
    
*   **404** Object or Configuration Item not found.
    
    Media type: `application/json`. Schema: `ErrorRepresentation`.
    
*   **500** Internal server error.
    
    Media type: `application/json`. Schema: `ErrorRepresentation`.
    

### DELETE removeCIImpactAssociation

`DELETE /connect/cmdb/ciImpactAssociations`

Display name: CI Impact Group. Operation ID: `removeCIImpactAssociation`. Tags: Configuration Item Impact Associations.

Retrieve, create, and delete Configuration Item (CI) impact associations for objects, including IncidentConfigurationItem, ProblemConfigurationItem, and ChangeRequestCnfgItem.

Delete an association between a Configuration Item (CI) and an object. The response indicates whether the deletion succeeded.

#### Parameters

*   `entityType` (query, string) Type of object.  
    Allowed values: `Incident`, `Problem`, `ChangeRequest`.
    
    _Example_
    
    ```
    Incident
    ```
    
*   `entityId` (query, string, required) Salesforce ID of the object.
    
    _Example_
    
    ```
    0Zxxx0000000001AAA
    ```
    
*   `linkId` (query, string, required) ID of the association between the Configuration Item and the object to delete.

#### Responses

*   **200** Successfully removed the Configuration Item impact association.
    
    Media type: `application/json`. Schema: `CIImpactAssociationActionOutputRepresentation`.
    
    _Example: deleteCiImpactAssociationResponse_ Example response
    
    ```
    {
      "junctionEntityId": "0Zyxx0000000001AAA",
      "message": "Configuration ItemImpact Association added/deleted successfully.",
      "success": true
    }
    ```
    
*   **400** Bad request.
    
    Media type: `application/json`. Schema: `ErrorRepresentation`.
    
*   **404** Object or Configuration Item not found.
    
    Media type: `application/json`. Schema: `ErrorRepresentation`.
    
*   **500** Internal server error.
    
    Media type: `application/json`. Schema: `ErrorRepresentation`.
    

## Schemas

### CIImpactAssociationListOutputRepresentation

Output representation for retrieving Configuration Item impact associations.

*   `ciImpactAssociations` (_array of CIImpactAssociationItemRepresentation_, required) A list of Configuration Item impact associations and their relationship types.
*   `entityType` (_string_) Type of object whose associations to retrieve, such as IncidentConfigurationItem, ProblemConfigurationItem, or ChangeRequestCnfgItem.  
    Example: `Incident`.
*   `entityId` (_string_) Salesforce ID of the object.  
    Example: `0Zxxx0000000001AAA`.

### ErrorRepresentation

Standard error response schema.

*   `errorCode` (_string_, required) Error code returned when the request fails.
*   `message` (_string_, required) Error message describing the reason for the failure.
*   `details` (_string_) Additional details describing the error.

### CIImpactAssociationInputRepresentation

Input representation for adding a Configuration Item impact association.

*   `entityType` (_string_, required) Type of object whose associations to retrieve, such as IncidentConfigurationItem, ProblemConfigurationItem, or ChangeRequestCnfgItem.  
    Allowed values: `Incident`, `Problem`, `ChangeRequest`. Example: `Incident`.
*   `entityId` (_string_, required) Salesforce ID of the object to associate with the Configuration Item.  
    Example: `0Zxxx0000000001AAA`.
*   `ciId` (_string_, required) ID of the Configuration Item.  
    Example: `ci-0001-web-server-01`.
*   `impactType` (_string_, required) Type of impact relationship.  
    Allowed values: `Affected`, `Impacted`. Example: `Affected`.

### CIImpactAssociationActionOutputRepresentation

Output representation for adding or removing Configuration Item impact associations.

*   `junctionEntityId` (_string_) The ID of the created association. This field applies to POST requests.  
    Example: `0Zyxx0000000001AAA`.
*   `success` (_boolean_, required) Indicates whether the operation was successful (`true`) or not (`false`).  
    Example: `true`.
*   `message` (_string_) Message providing additional details about the operation result.  
    Example: `Configuration Item Impact Association added/deleted successfully.`.

### CIImpactAssociationItemRepresentation

Output representation of a Configuration Item impact association with its relationship type.

*   `junctionEntityId` (_string_, required) ID of the association record linking the entity to the Configuration Item.  
    Example: `0Zyxx0000000001AAA`.
*   `configurationItem` (_string_, required) External identifier of the Configuration Item.  
    Example: `ci-0001-web-server-01`.
*   `relationshipType` (_string_, required) Type of impact relationship, such as `Affected` or `Impacted`.  
    Example: `Affected`.