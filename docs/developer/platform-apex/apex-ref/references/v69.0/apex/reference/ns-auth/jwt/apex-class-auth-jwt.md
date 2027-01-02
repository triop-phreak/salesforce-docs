---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b336064dfe7c9de428b1d464fef4c9fb642daab81aa92c68b31db7885f58a40f
title: JWT Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-auth/jwt/apex-class-auth-jwt.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-auth-jwt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a1ff7188aca2023b2a285e3adf9480b6ba9eacba380d8001fa7ab03ddc642cc9
products:
  - Salesforce Platform
---

# JWT Class

Generates the JSON Claims Set in a JSON Web Token (JWT). The resulting Base64-encoded payload can be passed as an argument to create an instance of the `Auth.JWS` class.

## Namespace

[Auth](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-auth.md)

## Usage

Use the methods in this class to generate the payload in a JWT bearer token for the OAuth 2.0 JWT bearer token flow. For more information and a full code sample, see [JWTBearerTokenExchange Class](https://developer.salesforce.com/docs/platform/apex-ref/references/jwtbearertokenexchange/apex-class-auth-jwtbearertokenexchange.md).

-   **[JWT Methods](#jwt-methods)**  


## JWT Methods

The following are methods for `JWT`. All are instance methods.

-   **[clone()](#clone)**  


    Makes a duplicate copy of the JWT object.

-   **[getAdditionalClaims()](#getadditionalclaims)**  


    Returns a map of additional claims in the JWT, where the key string contains the name of the claim, and the value contains the value of the claim.

-   **[getAud()](#getaud)**  


    Returns the audience (`aud`) claim that identifies the intended recipients of the JWT.

-   **[getIss()](#getiss)**  


    Returns the issuer (`iss`) claim that identifies the issuer of the JWT.

-   **[getNbfClockSkew()](#getnbfclockskew)**  


    Returns the not before (`nbf`) claim that identifies the time before which the JWT must not be accepted for processing, while allowing some leeway for clock skew. This method returns a `NoAccess` exception for JWTs generated using methods in the `Auth.JWTUtil` class. To return the `nbf` claim for these JWTs, use the `getAdditionalClaims` method instead.

-   **[getSub()](#getsub)**  


    Returns the subject (`sub`) claim that identifies the current user of the JWT.

-   **[getValidityLength()](#getvaliditylength)**  


    Returns the length of time (in seconds) that the JWT is valid, which affects the expiration (`exp`) claim. This method returns a `NoAccess` exception for JWTs generated using methods in the `Auth.JWTUtil` class. To return the validity length for these JWTs, use the `getAdditionalClaims` method instead.

-   **[setAdditionalClaims(additionalClaims)](#setadditionalclaimsadditionalclaims)**  


    Sets the additional claims in the JWT. Returned by the `getAdditionalClaims` method.

-   **[setAud(aud)](#setaudaud)**  


    Sets the audience (`aud`) claim in the JWT. Returned by the `getAud` method.

-   **[setIss(iss)](#setississ)**  


    Sets the issuer (`iss`) claim in the JWT. Returned by the `getIss` method.

-   **[setNbfClockSkew(nbfClockSkew)](#setnbfclockskewnbfclockskew)**  


    Sets the not before (`nbf`) claim in the JWT. Returned by the `getNbfClockSkew` method. This method returns a `NoAccess` exception for JWTs generated using methods in the `Auth.JWTUtil` class. For these JWTs, the incoming JWT determines the `nbf` claim.

-   **[setSub(sub)](#setsubsub)**  


    Sets the subject (`sub`) claim in the JWT. Returned by the `getSub` method.

-   **[setValidityLength(validityLength)](#setvaliditylengthvaliditylength)**  


    Sets the length of time (in seconds) that the JWT is valid, which affects the expiration (`exp`) claim. Returned by the `getValidityLength` method. This method returns a `NoAccess` exception for JWTs generated using methods in the `Auth.JWTUtil` class. For these JWTs, the incoming JWT determines the validity length.

-   **[toJSONString()](#tojsonstring)**  


    Generates the JSON object representation of the Claims Set as an encoded JWT payload.


### clone()

Makes a duplicate copy of the JWT object.

#### Signature

`public Object clone()`



#### Return Value

Type: [JWT](#jwt-class)

### getAdditionalClaims()

Returns a map of additional claims in the JWT, where the key string contains the name of the claim, and the value contains the value of the claim.

#### Signature

`public Map<String,Object> getAdditionalClaims()`



#### Return Value

Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class),Object>

The claims returned depend on how the JWT was generated.

If the JWT was generated using other methods in the `Auth.JWT` class, this method returns the claims that were set using the `setAdditionalClaims` method.

For JWTs generated using methods in the [`Auth.JWTUtil`](https://developer.salesforce.com/docs/platform/apex-ref/references/jwtutil/apex-class-auth-jwtutil.md) class, the `getAdditionalClaims` method returns all claims except for these three.

-   `aud` (audience)—Use the `getAud` method instead.
-   `iss` (issuer)—Use the `getIss` method instead.
-   `sub` (subject)—Use the `getSub` method instead.

For these JWTs, when the incoming JWT has a claim that stores an inner JSON list, the claim value is returned as a string.

### getAud()

Returns the audience (`aud`) claim that identifies the intended recipients of the JWT.

#### Signature

`public String getAud()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getIss()

Returns the issuer (`iss`) claim that identifies the issuer of the JWT.

#### Signature

`public String getIss()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getNbfClockSkew()

Returns the not before (`nbf`) claim that identifies the time before which the JWT must not be accepted for processing, while allowing some leeway for clock skew. This method returns a `NoAccess` exception for JWTs generated using methods in the `Auth.JWTUtil` class. To return the `nbf` claim for these JWTs, use the `getAdditionalClaims` method instead.

#### Signature

`public Integer getNbfClockSkew()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### getSub()

Returns the subject (`sub`) claim that identifies the current user of the JWT.

#### Signature

`public String getSub()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getValidityLength()

Returns the length of time (in seconds) that the JWT is valid, which affects the expiration (`exp`) claim. This method returns a `NoAccess` exception for JWTs generated using methods in the `Auth.JWTUtil` class. To return the validity length for these JWTs, use the `getAdditionalClaims` method instead.

#### Signature

`public Integer getValidityLength()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### setAdditionalClaims(additionalClaims)

Sets the additional claims in the JWT. Returned by the `getAdditionalClaims` method.

#### Signature

`public void setAdditionalClaims(Map<String,Object> additionalClaims)`



#### Parameters

-   **_additionalClaims_**:

    Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class),Object\>


#### Return Value

Type: void

#### Usage

Additional claims must not include any standard claims.

### setAud(aud)

Sets the audience (`aud`) claim in the JWT. Returned by the `getAud` method.

#### Signature

`public void setAud(String aud)`



#### Parameters

-   **_aud_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: void

### setIss(iss)

Sets the issuer (`iss`) claim in the JWT. Returned by the `getIss` method.

#### Signature

`public void setIss(String iss)`



#### Parameters

-   **_iss_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: void

### setNbfClockSkew(nbfClockSkew)

Sets the not before (`nbf`) claim in the JWT. Returned by the `getNbfClockSkew` method. This method returns a `NoAccess` exception for JWTs generated using methods in the `Auth.JWTUtil` class. For these JWTs, the incoming JWT determines the `nbf` claim.

#### Signature

`public void setNbfClockSkew(Integer nbfClockSkew)`



#### Parameters

-   **_nbfClockSkew_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)


#### Return Value

Type: void

### setSub(sub)

Sets the subject (`sub`) claim in the JWT. Returned by the `getSub` method.

#### Signature

`public void setSub(String sub)`



#### Parameters

-   **_sub_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)


#### Return Value

Type: void

### setValidityLength(validityLength)

Sets the length of time (in seconds) that the JWT is valid, which affects the expiration (`exp`) claim. Returned by the `getValidityLength` method. This method returns a `NoAccess` exception for JWTs generated using methods in the `Auth.JWTUtil` class. For these JWTs, the incoming JWT determines the validity length.

#### Signature

`public void setValidityLength(Integer validityLength)`



#### Parameters

-   **_validityLength_**:

    Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)


#### Return Value

Type: void

### toJSONString()

Generates the JSON object representation of the Claims Set as an encoded JWT payload.

#### Signature

`public String toJSONString()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

