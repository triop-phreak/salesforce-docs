---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 440d3b6043eb0114b2d6a7437a135774e224705f3a995b09f2ce0201a3e03ec4
title: Compile Multiple Types of Consent Settings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/resources-multiaction-consent.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/resources-multiaction-consent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f5dcbb1178e03a7dac0bd26315815c6704f83e3a3b16a2ea1b79a66ecd6ea00
products:
  - Salesforce Platform
---

# Compile Multiple Types of Consent Settings

Gets consent details based on multiple actions, like email and track, across specific consent management objects when the records have a lookup relationship. Available in API version 45.0 and later.

To call Consent API, you must have either the View All Data or the Allow User Access to Privacy Data user permission. Requiring a perm ensures that the System Administrator gives explicit permission. This API accesses org-wide consent data, such as links between records and the value of consent flags, not just records to which the user ordinarily has access.

Consent API gets consent details across the Contact, Contact Point Type Consent, Data Use Purpose, Individual, Lead, Person Account, and User objects when the records have a lookup relationship.

The following table shows how the API responses are determined. If the consulted fields find conflicting consent preferences, the response returns the least permissive preference. For example, if Contact.HasOptedOutOfEmail is `false`, but Lead.HasOptedOutOfEmail is `true`, the response indicates that you can’t proceed with emailing the user.

When you select *email* as the action, the API only aggregates consent for records that contain the same email address. If the record ID specified in the URI is associated with a record that contains a different email address, the consent settings of the associated record aren’t included in the API response.

**note:** When the API compares consent settings across records, it doesn’t incorporate settings from converted leads.

|||||
|-|-|-|-|
|**Action**|**Fields Consulted**|**API Response**|**Response Schema**|
|email|<ul><li>Contact.HasOptedOutOfEmail</li><li>ContactPointTypeConsent.ContactPointType</li><li>ContactPointTypeConsent.EffectiveFrom</li><li>ContactPointTypeConsent.EffectiveTo</li><li>ContactPointTypeConsent.PrivacyConsentStatus</li><li>DataUsePurpose.Name</li><li>Lead.HasOptedOutOfEmail</li><li>PersonAccount.HasOptedOutOfEmail</li></ul>|Within the time range if specified in ContactPointTypeConsent: Returns TRUE if all consulted field values are 0. Returns FALSE if any consulted field value is 1 or if no related Contact, Contact Point Type Consent, Lead, or Person Account object exists.|See example response schema for `email` after this table.|
|fax|<ul><li>Contact.HasOptedOutOfFax</li><li>DataUsePurpose.Name</li><li>Lead.HasOptedOutOfFax</li><li>PersonAccount.HasOptedOutOfFax</li></ul>|Returns TRUE if all consulted field values are 0. Returns FALSE if any consulted field value is 1 or if no related Contact, Lead, or Person Account object exists.|See example response schema for `fax` after this table.|
|geotrack|<ul><li>DataUsePurpose.Name</li><li>Individual.HasOptedOutGeoTracking</li></ul>|Returns TRUE if the consulted field value is 0. Returns FALSE if the consulted field value is 1 or if no related Individual object exists.|See example response schema for `geotrack` after this table.|
|mail|<ul><li>ContactPointTypeConsent.ContactPointType</li><li>ContactPointTypeConsent.EffectiveFrom</li><li>ContactPointTypeConsent.EffectiveTo</li><li>ContactPointTypeConsent.PrivacyConsentStatus</li><li>DataUsePurpose.Name</li></ul>|Within the time range if specified in ContactPointTypeConsent: Returns TRUE if all consulted field values are 0. Returns FALSE if any consulted field value is 1 or if no related Contact, Contact Point Type Consent, Lead, or Person Account object exists.|See example response schema for `mail` after this table.|
|phone|<ul><li>Contact.DoNotCall</li><li>ContactPointTypeConsent.ContactPointType</li><li>ContactPointTypeConsent.EffectiveFrom</li><li>ContactPointTypeConsent.EffectiveTo</li><li>ContactPointTypeConsent.PrivacyConsentStatus</li><li>DataUsePurpose.Name</li><li>Lead.DoNotCall</li><li>PersonAccount.DoNotCall</li></ul>|Within the time range if specified in ContactPointTypeConsent: Returns TRUE if all consulted field values are 0. Returns FALSE if any consulted field value is 1 or if no related Contact, Contact Point Type Consent, Lead, or Person Account object exists.|See example response schema for `phone` after this table.|
|portability|<ul><li>DataUsePurpose.Name</li><li>Individual.SendIndividualData</li></ul>|Returns TRUE if the consulted field value is 1. Returns FALSE if the consulted field value is 0 or if no related Individual object exists.|See example response schema for `portability` after this table.|
|process|<ul><li>DataUsePurpose.Name</li><li>Individual.HasOptedOutProcessing</li></ul>|Returns TRUE if the consulted field value is 0. Returns FALSE if the consulted field value is 1 or if no related Individual object exists.|See example response schema for `process` after this table.|
|profile|<ul><li>DataUsePurpose.Name</li><li>Individual.HasOptedOutProfiling</li></ul>|Returns TRUE if the consulted field value is 0. Returns FALSE if the consulted field value is 1 or if no related Individual object exists.|See example response schema for `profile` after this table.|
|shouldforget|<ul><li>DataUsePurpose.Name</li><li>Individual.ShouldForget</li></ul>|Returns TRUE if the consulted field value is 1. Returns FALSE if the consulted field value is 0 or if no related Individual object exists.|See example response schema for `shouldforget` after this table.|
|social|<ul><li>ContactPointTypeConsent.ContactPointType</li><li>ContactPointTypeConsent.EffectiveFrom</li><li>ContactPointTypeConsent.EffectiveTo</li><li>ContactPointTypeConsent.PrivacyConsentStatus</li><li>DataUsePurpose.Name</li></ul>|Within the time range if specified in ContactPointTypeConsent: Returns TRUE if all consulted field values are 0. Returns FALSE if any consulted field value is 1 or if no related Contact, Contact Point Type Consent, Lead, or Person Account object exists.|See example response schema for `social` after this table.|
|solicit|<ul><li>DataUsePurpose.Name</li><li>Individual.HasOptedOutSolicit</li></ul>|Returns TRUE if the consulted field value is 0. Returns FALSE if the consulted field value is 1 or if no related Individual object exists.|See example response schema for `solicit` after this table.|
|storepiielsewhere|<ul><li>DataUsePurpose.Name</li><li>Individual.CanStorePiiElsewhere</li></ul>|Returns TRUE if the consulted field value is 1. Returns FALSE if the consulted field value is 0 or if no related Individual object exists.|See example response schema for `storepiielsewhere` after this table.|
|track|<ul><li>DataUsePurpose.Name</li><li>Individual.HasOptedOutTracking</li></ul>|Returns TRUE if the consulted field value is 0. Returns FALSE if the consulted field value is 1 or if no related Individual object exists.|See example response schema for `track` after this table.|
|web|<ul><li>ContactPointTypeConsent.ContactPointType</li><li>ContactPointTypeConsent.EffectiveFrom</li><li>ContactPointTypeConsent.EffectiveTo</li><li>ContactPointTypeConsent.PrivacyConsentStatus</li><li>DataUsePurpose.Name</li></ul>|Within the time range if specified in ContactPointTypeConsent: Returns TRUE if all consulted field values are 0. Returns FALSE if any consulted field value is 1 or if no related Contact, Contact Point Type Consent, Lead, or Person Account object exists.|See example response schema for `web` after this table.|

Example response schema for `email`:

```nolang
{
"<ID/Email>" :
{
"result" : "<Success/errormessage>",
"proceed" : { "emailResult" : "<Success/errormessage>", email : “<true/false>” }
}
}
```

Example response schema for `fax`:

```nolang
{
"<ID/Email>" :
{
"result" : "<Success/errormessage>",
"proceed" : { "faxResult" : "<Success/errormessage>", fax : "<true/false>" }
}
}
```

Example response schema for `geotrack`:

```nolang
{
"<ID/Email>" :
{
"result" : "<Success/errormessage>",
"proceed" : { "geotrackResult" : "<Success/errormessage>", "geotrack" : "<true/false>" }
}
}
```

Example response schema for `mail`:

```nolang
{
"<ID/Email>" :
{
"result" : "<Success/errormessage>",
"proceed" : { "mailingResult" : "<Success/errormessage>", "mail" : "<true/false>" }
}
}
```

Example response schema for `phone`:

```nolang
{
"<ID/Email>" :
{
"result" : "<Success/errormessage>",
"proceed" : { "phoneResult" : "<Success/errormessage>", "phone" : "<true/false>" }
}
}
```

Example response schema for `portability`:

```nolang
{
"<ID/Email>" :
{
"result" : "<Success/errormessage>",
"proceed" : { "portabilityResult" : "<Success/errormessage>", "portability" : "<true/false>" }
}
}
```

Example response schema for `process`:

```nolang
{
"<ID/Email>" :
{
"result" : "<Success/errormessage>",
"proceed" : { "processResult" : "<Success/errormessage>", "process" : "<true/false>" }
}
}
```

Example response schema for `profile`:

```nolang
{
"<ID/Email>" :
{
"result" : "<Success/errormessage>",
"proceed" : { "profileResult" : "<Success/errormessage>", "profile" : "<true/false>" }
}
}
```

Example response schema for `shouldforget`:

```nolang
{
"<ID/Email>" :
{
"result" : "<Success/errormessage>",
"proceed" : { "shouldForgetResult" : "<Success/errormessage>", "shouldforget" : "<true/false>" }
}
}
```

Example response schema for `social`:

```nolang
{
"<ID/Email>" :
{
"result" : "<Success/errormessage>",
"proceed" : { "socialResult" : "<Success/errormessage>", "social" : "<true/false>" }
}
}
```

Example response schema for `solicit`:

```nolang
{
"<ID/Email>" :
{
"result" : "<Success/errormessage>",
"proceed" : { "solicitResult" : "<Success/errormessage>", "solicit" : "<true/false>" }
}
}
```

Example response schema for `storepiielsewhere`:

```nolang
{
"<ID/Email>" :
{
"result" : "<Success/errormessage>",
"proceed" : { "storePIIElsewhereResult" : "<Success/errormessage>", "storepiielsewhere" : "<true/false>" }
}
}
```

Example response schema for `track`:

```nolang
{
"<ID/Email>" :
{
"result" : "<Success/errormessage>",
"proceed" : { "trackResult" : "<Success/errormessage>", "track" : "<true/false>" }
}
}
```

Example response schema for `web`:

```nolang
{
"<ID/Email>" :
{
"result" : "<Success/errormessage>",
"proceed" : { "webResult" : "<Success/errormessage>", "web" : "<true/false>" }
}
}
```

## Syntax

**URI:** `/services/data/vXX.X/consent/multiaction?actions=listOfActions&ids=listOfIds`

**Formats:** JSON

**HTTP methods:** GET

**Authentication:** `Authorization: Bearer token`

**Request body:** `None`

**Request parameters**

|Parameter|Description|
|---------|-----------|
|`actions`|Required. Comma-separated list of proposed actions. If this parameter is used, `action` can't be used.|
|`aggregatedConsent`|Optional: true or false. `aggregatedConsent` is the same as `aggregatedConsent=true`. If true, one result is returned indicating whether to proceed or not, rather than a result for each ID. If any ID in the list returns false, the aggregated result is false.|
|`datetime`|Optional. The timestamp for which consent is determined. The value is converted to the UTC timezone and must be formatted as described in [Valid Date and DateTime Formats](https://developer.salesforce.com/docs/platform/api-rest/intro/intro-valid-date-formats.md). If not specified, defaults to the current date and time.|
|`ids`|Required. Comma-separated list of IDs. The ID can be the record ID or the email address listed on the record.|
|`policy`|Optional. Use `policy=requireExplicitConsent` to specify in the API response whether explicit consent was given for a contact point channel. The API returns an infoNotFound response when consent isn’t specified. This parameter is available in API version 49.0 and later.|
|`purpose`|Optional. The reason for contacting a customer.|
|`verbose`|Optional: true or false. `verbose` is the same as `verbose=true`. Verbose responses are slower than non-verbose responses. See the examples for a verbose response.|

## Example

**Request for Multiaction URI structure**

```nolang
curl https://MyDomainName.my.salesforce.com/services/data/v68.0/consent/multiaction?actions=track,geotrack,email&ids=003xx000008TiyY,00Qxx00000skwO,dek65@tf7h.com -H "Authorization: Bearer token"
```

**Request for email addresses as IDs, specified purpose and timespan, and a verbose response**

```nolang
curl https://MyDomainName.my.salesforce.com/services/data/v68.0/consent/action/email?ids=j0t5t5b2@tkbxp5ia.com,4quxlswo@23wj7pwh.com&datetime=2018-12-12T00:00:00Z&purpose=billing&verbose=true -H "Authorization: Bearer token"
```

**Response Body**

```nolang
{
  "j0t5t5b2@tkbxp5ia.com" : {
    "result" : "Success",
    "proceed" : {
       "email" : "false"
      "emailResult" : "Success"
      "track" : "false"
      "trackResult" : "Success"
      "solicit" : "false"
      "solicitResult" : "Success"
    },
    "explanation" : [ {
      "objectConsulted" : "ContactTypePointConsent",
      "status" : "opt_in",
      "purpose" : "billing",
      "recordId" : "003xx000004TxyY",
      "value" : "true"
    },{
      "objectConsulted" : "Individual",
      "field" : "HasOptedOutOfTracking",
      "recordId" : "0PKx000006JkyZ",
      "value" : "true"
    }]
  },
  "4quxlswo@23wj7pwh.com" : {
    "result" : "Success",
    "proceed" : {
       "email" : "false"
      "emailResult" : "Success"
      "track" : "false"
      "trackResult" : "Success"
      "solicit" : "true"
      "solicitResult" : "Success"
    },
    "explanation" : [ {
      "objectConsulted" : "Contact",
      "field" : "HasOptedOutOfEmail",
      "recordId" : "00Qxx00000skwO",
      "value" : "true"
    },{
      "objectConsulted" : "Individual",
      "field" : "HasOptedOutOfSolicit",
      "recordId" : "0PKx000003JcpK",
      "value" : "false"
    }]
  }
}
```

