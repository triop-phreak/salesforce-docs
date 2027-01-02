---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2cd8f4e7363341f4597d0e06f4a76f8c7a17be6453d434f0a0b2c8ab43d9aa9
title: Sfdc Login Event Log DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-sfdclogineventlogdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-sfdclogineventlogdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 04f81f900a17d948aa93cb63d14f53545279680e32c77d8958772115865cda72
products:
  - Data 360
---
# Sfdc Login Event Log DMO

Login Event Data Model Object

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `SfdcLoginEventLog_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** RequestIdentifier  

## Fields

- [ApiType](#apitype)
- [ApiVersion](#apiversion)
- [AuthenticatedMethodReference](#authenticatedmethodreference)
- [AuthenticationServiceIdentifier](#authenticationserviceidentifier)
- [BrowserType](#browsertype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CipherSuite](#ciphersuite)
- [ClientIp](#clientip)
- [CountryCode](#countrycode)
- [CpuTime](#cputime)
- [DatabaseTotalTime](#databasetotaltime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ForwardedForIp](#forwardedforip)
- [HttpReferer](#httpreferer)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_RequestIdentifier](#kq_requestidentifier)
- [LoginKey](#loginkey)
- [LoginStatus](#loginstatus)
- [LoginSubType](#loginsubtype)
- [LoginType](#logintype)
- [RequestIdentifier](#requestidentifier)
- [RequestStatus](#requeststatus)
- [RunTime](#runtime)
- [SessionKey](#sessionkey)
- [SourceIp](#sourceip)
- [Timestamp](#timestamp)
- [TransportLayerSecurityProtocol](#transportlayersecurityprotocol)
- [Uri](#uri)
- [UseApiToken](#useapitoken)
- [UserIdentifier](#useridentifier)
- [Username](#username)
- [UserType](#usertype)

### ApiType

- **Field API Name:** `ApiType__c`
- **Data Type:** TEXT
- **Description:** The type of API request.

### ApiVersion

- **Field API Name:** `ApiVersion__c`
- **Data Type:** DOUBLE
- **Description:** The version of the API that's being used.

### AuthenticatedMethodReference

- **Field API Name:** `AuthenticatedMethodReference__c`
- **Data Type:** TEXT
- **Description:** The authentication method used by a third-party identification provider for an OpenID Connect single sign-on protocol.

### AuthenticationServiceIdentifier

- **Field API Name:** `AuthenticationServiceIdentifier__c`
- **Data Type:** TEXT
- **Description:** The 18-character ID for an authentication service for a login event.

### BrowserType

- **Field API Name:** `BrowserType__c`
- **Data Type:** TEXT
- **Description:** The identifier string returned by the browser used at login.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CipherSuite

- **Field API Name:** `CipherSuite__c`
- **Data Type:** TEXT
- **Description:** The TLS cipher suite used for the login. Values are OpenSSL-style cipher suite names, with hyphen delimiters.

### ClientIp

- **Field API Name:** `ClientIp__c`
- **Data Type:** TEXT
- **Description:** IP address of the client employing salesforce.com services

### CountryCode

- **Field API Name:** `CountryCode__c`
- **Data Type:** TEXT
- **Description:** The country where the user's IP address is physically located. This value isn't localized. This field is available in API version 47.0 and later.

### CpuTime

- **Field API Name:** `CpuTime__c`
- **Data Type:** DOUBLE
- **Description:** Amount of cpu cycles used by the request

### DatabaseTotalTime

- **Field API Name:** `DatabaseTotalTime__c`
- **Data Type:** DOUBLE
- **Description:** Total time spent in OracleJdbc calls; counts Jdbc driver + Network + Oracle time for execs, fetches and get-connection.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ForwardedForIp

- **Field API Name:** `ForwardedForIp__c`
- **Data Type:** TEXT
- **Description:** The value in the X-Forwarded-For header of HTTP requests sent by the client.

### HttpReferer

- **Field API Name:** `HttpReferer__c`
- **Data Type:** TEXT
- **Description:** The referring URI of the page that's receiving the request.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_RequestIdentifier

- **Field API Name:** `KQ_RequestIdentifier__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RequestIdentifier

### LoginKey

- **Field API Name:** `LoginKey__c`
- **Data Type:** TEXT
- **Description:** The hash of the login id to allow click tracking across multiple transactions from login to action

### LoginStatus

- **Field API Name:** `LoginStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the login attempt.

### LoginSubType

- **Field API Name:** `LoginSubType__c`
- **Data Type:** TEXT
- **Description:** The type of login flow used. See the LoginSubType field of LoginHistory in the Object Reference guide for the list of possible values.

### LoginType

- **Field API Name:** `LoginType__c`
- **Data Type:** TEXT
- **Description:** The type of login used to access the session. See the LoginType field of LoginHistory in the Object Reference guide for the list of possible values.

### RequestIdentifier

- **Field API Name:** `RequestIdentifier__c`
- **Data Type:** TEXT
- **Description:** Globally unique id for a given request

### RequestStatus

- **Field API Name:** `RequestStatus__c`
- **Data Type:** TEXT
- **Description:** Status of the request for a page view or user interface action. Success - S, Failure - F, Uninitialized - U The code hasn't been updated

### RunTime

- **Field API Name:** `RunTime__c`
- **Data Type:** DOUBLE
- **Description:** Amount of time the request took, as measured by SFDC code

### SessionKey

- **Field API Name:** `SessionKey__c`
- **Data Type:** TEXT
- **Description:** The hash of the sid to allow click tracking across multiple transactions after login to action.

### SourceIp

- **Field API Name:** `SourceIp__c`
- **Data Type:** TEXT
- **Description:** The source IP of the login request.

### Timestamp

- **Field API Name:** `Timestamp__c`
- **Data Type:** DATETIME
- **Description:** Timestamp at which the log event was generated.

### TransportLayerSecurityProtocol

- **Field API Name:** `TransportLayerSecurityProtocol__c`
- **Data Type:** TEXT
- **Description:** The TLS protocol used for the login.

### Uri

- **Field API Name:** `Uri__c`
- **Data Type:** TEXT
- **Description:** URI of the page receiving the request

### UseApiToken

- **Field API Name:** `UseApiToken__c`
- **Data Type:** TEXT
- **Description:** Login with API Token - T token, or P password.

### UserIdentifier

- **Field API Name:** `UserIdentifier__c`
- **Data Type:** TEXT
- **Description:** ID of the user employing salesforce.com services, whether through the user interface or API

### Username

- **Field API Name:** `Username__c`
- **Data Type:** TEXT
- **Description:** The username that's used for login.

### UserType

- **Field API Name:** `UserType__c`
- **Data Type:** TEXT
- **Description:** Type of the user employing salesforce.com services, whether through the user interface or API
