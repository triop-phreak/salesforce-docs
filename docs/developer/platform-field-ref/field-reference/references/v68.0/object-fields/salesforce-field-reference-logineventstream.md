---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b57d42bf98cdc5155239c3b787f0b3dd52c7e2df780514af528dea4fd7281e23
title: LoginEventStream
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-logineventstream.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-logineventstream.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9b6c8f24a62dbb932403c1887d66636b1d08192438802934d334fca7fe5a88b6
products:
  - Salesforce Platform
---

# LoginEventStream

LoginEventStream tracks login activity of users who log in to Salesforce. This object is available in API version 46.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see LoginEventStream in the *Platform Events Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdditionalInfo`|Additional Information|string| |10000| | |
|`ApiType`|API Type|string| |64| | |
|`ApiVersion`|API Version|string| |32| | |
|`Application`|Application|string| |255| | |
|`AuthContextClassRef`|Authentication Context Class Reference|string| |500| | |
|`AuthMethodReference`|Authentication Method Reference|string| |1024| | |
|`AuthServiceId`|Authentication Service ID|string| |18| | |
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
|`EventUuid`|Event UUID|string| |36| | |
|`ForwardedForIp`|Forwarded For IP|string| |256| | |
|`HttpMethod`|HTTP Method|picklist| |255| | |
|`LoginGeoId`|Login Geo Data ID|string| |18| | |
|`LoginHistoryId`|Login History ID|reference| |18| | |
|`LoginKey`|Login Key|string| |24| | |
|`LoginLatitude`|Latitude|double| | |9|6|
|`LoginLongitude`|Longitude|double| | |9|6|
|`LoginSubType`|Login Subtype|picklist| |255| | |
|`LoginType`|Login Type|picklist| |255| | |
|`LoginUrl`|Login URL|string| |1000| | |
|`NetworkId`|Network ID|string| |18| | |
|`Platform`|Platform|string| |255| | |
|`PolicyOutcome`|Policy Outcome|picklist| |255| | |
|`PostalCode`|Postal Code|string| |20| | |
|`ProfileId`|Profile ID|reference| |18| | |
|`RelatedEventIdentifier`|Related Event Identifier|string| |80| | |
|`ReplayId`|Replay ID|string| |1000| | |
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

