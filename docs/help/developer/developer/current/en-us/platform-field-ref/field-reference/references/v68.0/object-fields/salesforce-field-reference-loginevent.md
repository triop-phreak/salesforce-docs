---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f42c7343a065f8ce25d57c0aaa16f3d56f44af447f8ad7648ac916951e34f5ad
title: LoginEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-loginevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-loginevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4719cdfc66ad09aabe69dc6ccb30f68f7a082fccf7b67eac73e907c604a99c3f
products:
  - Salesforce Platform
---

# LoginEvent

An event related to the LoginEvent object.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [LoginEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_loginevent.htm) in the *Object Reference for the Salesforce Platform* and *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdditionalInfo`|Additional Information|string| |10000| | |
|`ApiType`|API Type|string| |64| | |
|`ApiVersion`|API Version|string| |32| | |
|`Application`|Application|string| |255| | |
|`AuthContextClassRef`|Authentication Context Class Reference|string| |500| | |
|`AuthMethodReference`|Authentication Method Reference|string| |128| | |
|`AuthServiceId`|Authentication Service ID|reference| |18| | |
|`Browser`|Browser|string| |64| | |
|`CipherSuite`|TLS Cipher Suite|picklist| |255| | |
|`City`|City|string| |200| | |
|`ClientVersion`|Client Version|string| |64| | |
|`Country`|Country|string| |200| | |
|`CountryIso`|Country Code|string| |3| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EvaluationTime`|Evaluation Time|double| | |18|0|
|`EventDate`|Event Date|datetime| | | | |
|`EventIdentifier`|Event Identifier|string| |80| | |
|`ForwardedForIp`|Forwarded For IP|string| |256| | |
|`HttpMethod`|HTTP Method|picklist| |255| | |
|`Id`|Login Event ID|id| |18| | |
|`LoginGeoId`|Login Geo Data ID|reference| |18| | |
|`LoginHistoryId`|Login History ID|reference| |18| | |
|`LoginKey`|Login Key|string| |24| | |
|`LoginLatitude`|Latitude|double| | |9|6|
|`LoginLongitude`|Longitude|double| | |9|6|
|`LoginSubType`|Login Subtype|picklist| |255| | |
|`LoginType`|Login Type|picklist| |255| | |
|`LoginUrl`|Login URL|string| |1000| | |
|`Platform`|Platform|string| |255| | |
|`PolicyId`|Transaction Security Policy ID|reference| |18| | |
|`PolicyOutcome`|Policy Outcome|picklist| |255| | |
|`PostalCode`|Postal Code|string| |20| | |
|`ProfileId`|Profile ID|reference| |18| | |
|`RelatedEventIdentifier`|Related Event Identifier|string| |80| | |
|`RoleId`|Role ID|reference| |18| | |
|`SessionKey`|Session Key|string| |24| | |
|`SessionLevel`|Session Level|picklist| |255| | |
|`SourceIp`|Source IP|string| |80| | |
|`Status`|Status|string| |128| | |
|`Subdivision`|Subdivision|string| |200| | |
|`TlsProtocol`|TLS Protocol|picklist| |255| | |
|`UserId`|User ID|reference| |18| | |
|`UserType`|User Type|picklist| |255| | |
|`Username`|Username|string| |80| | |

