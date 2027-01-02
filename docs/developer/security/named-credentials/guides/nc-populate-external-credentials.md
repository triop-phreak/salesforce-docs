---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bfa59aca64fc6f067365c8310d4ed0a69a101628be39dc1591f9ac97087242a6
title: Populate External Credential Principals
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/named-credentials/guides/nc-populate-external-credentials.md
canonical_url: https://developer.salesforce.com/docs/platform/named-credentials/guide/nc-populate-external-credentials.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5eac390eac3af658bb971a7ff158df5e5cd84687beee3bc48dcb8d64e7723b45
products:
  - Security
---
# Populate External Credential Principals

Though named and external credentials are represented by metadata, the standard Metadata API can’t fully expose the definition of a credential and render sensitive information like tokens in plain text. This means that packaged credentials don’t include the access tokens or certificates that are needed for users to perform authenticated callouts.

After you install the managed package, you can use the UI or the Connect REST API to populate tokens or certificates in the external credential or its principals. These sections include the access details that you must populate based on your authentication protocol, as well as Connect REST API code samples. For more information about using the Connect REST API for named credentials, see [Named Credentials Resources](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_named_credentials_resources.htm) in the Connect REST API Developer Guide.

## OAuth 2.0

After you install a package with a credential that uses an OAuth 2.0 authentication protocol, the steps that you must take depend on the OAuth 2.0 variant.

### Browser Flow

External credentials that use the OAuth 2.0 authentication protocol with the Browser Flow variant reference an external auth identity provider.

After you install the package, you must create an authentication provider in the subscriber org. Then, use the Connect API or UI to assign the authentication provider to the installed external credential.

This code example uses a PUT request to add an authentication provider to the external credential.

```
curl -X PUT https://MyDomainName.my.salesforce.com/services/data/v60.0/named-credentials/external-credentials/OAuthBrowserFlowExternalCredential -H "Authorization: Bearer token" -H "Content-Type: application/json" -d "@ec.json"
```

```json
{
    "developerName": "OAuthBrowserFlowExternalCredential",
    "masterLabel": "OAuthBrowserFlowExternalCredential",
    "authenticationProtocol": "OAuth",
    "parameters": [
        {
            "parameterName": "ExternalAuthIdentityProvider",
            "parameterType": "ExternalAuthIdentityProvider",
            "parameterValue": "externalIdp"
        },
        {
            "parameterName": "Scope",
            "parameterType": "AuthParameter",
            "parameterValue": "some_access"
        }
    ],
    "principals": [
        {
            "principalName": "NamedPrincipal",
            "principalType": "NamedPrincipal",
            "sequenceNumber": 1
        },
        {
            "principalName": "PerUserPrincipal",
            "principalType": "PerUserPrincipal",
            "sequenceNumber": 2
        }
    ]
}
```

### JWT Bearer Flow

External credentials that use the OAuth 2.0 authentication protocol with the JWT Bearer Flow variant reference a signing certificate created in the subscriber org. After you install the package, you must create a signing certificate in the subscriber org. Then, use the Connect API or UI to assign the signing certificate to the installed external credential.

This code example uses a PUT request to add a signing certificate to the external credential.

```
curl -X PUT https://MyDomainName.my.salesforce.com/services/data/v60.0/named-credentials/external-credentials/OAuthJwtBearerExternalCredential -H "Authorization: Bearer token" -H "Content-Type: application/json" -d "@ec.json"
```

```json
{
    "developerName": "OAuthJwtBearerExternalCredential",
    "masterLabel": "OAuthJwtBearerExternalCredential",
    "authenticationProtocol": "OAuth",
    "authenticationProtocolVariant": "JwtBearer",
    "parameters": [
        {
            "parameterName": "SigningCertificate",
            "parameterType": "SigningCertificate",
            "parameterValue": "yourCert"
        },
        {
            "parameterName": "iss",
            "parameterType": "JwtBodyClaim",
            "parameterValue": "iss"
        },
        {
            "parameterName": "sub",
            "parameterType": "JwtBodyClaim",
            "parameterValue": "sub"
        },
        {
            "parameterName": "aud",
            "parameterType": "JwtBodyClaim",
            "parameterValue": "aud"
        },
        {
            "parameterName": "Scope",
            "parameterType": "AuthParameter",
            "parameterValue": "some_access"
        },
        {
            "parameterName": "Identity Provider URL",
            "parameterType": "AuthProviderUrl",
            "parameterValue": "https://example.com/oauth/idp"
        }
    ],
    "principals": [
        {
            "principalName": "NamedPrincipal",
            "principalType": "NamedPrincipal",
            "sequenceNumber": 1
        },
        {
            "principalName": "PerUserPrincipal",
            "principalType": "PerUserPrincipal",
            "sequenceNumber": 2
        }
    ]
}
```

### Client Credentials with JWT Assertion

External credentials that use the OAuth 2.0 authentication protocol with the Client Credentials with JWT Assertion variant reference a client identifier as well as a signing certificate created in the subscriber org. After you install the package, you must assign a signing certificate to the external credential and populate the client ID.

This code example uses two Connect API requests: A PUT request to add a signing certificate to the external credential, and a POST request to populate the client ID.

First, add the signing certificate to the credential.

```
curl -X PUT https://MyDomainName.my.salesforce.com/services/data/v60.0/named-credentials/external-credentials/OAuthClientCredentialsJwtAssertionExternalCredential -H "Authorization: Bearer token" -H "Content-Type: application/json" -d "@ec.json"
```

```json
{
"developerName": "OAuthClientCredentialsJwtAssertionExternalCredential",
    "masterLabel": "OAuthClientCredentialsJwtAssertionExternalCredential",
    "authenticationProtocol": "OAuth",
    "authenticationProtocolVariant": "ClientCredentialsJwtAssertion",
    "parameters": [
        {
            "parameterName": "Scope",
            "parameterType": "AuthParameter",
            "parameterValue": "some_access"
        },
        {
            "parameterName": "Identity Provider URL",
            "parameterType": "AuthProviderUrl",
            "parameterValue": "https://example.com/oauth/client-credentials"
        },
        {
            "parameterName": "SigningCertificate",
            "parameterType": "SigningCertificate",
            "parameterValue": "yourCert"
        },
        {
            "parameterName": "iss",
            "parameterType": "JwtBodyClaim",
            "parameterValue": "iss"
        },
        {
            "parameterName": "sub",
            "parameterType": "JwtBodyClaim",
            "parameterValue": "sub"
        },
        {
            "parameterName": "aud",
            "parameterType": "JwtBodyClaim",
            "parameterValue": "aud"
        }
    ],
    "principals": [
        {
            "principalName": "NamedPrincipal",
            "principalType": "NamedPrincipal",
            "sequenceNumber": 1
        }
    ]
}
```

Next, populate the client ID.

```
curl -X POST https://MyDomainName.my.salesforce.com/services/data/v60.0/named-credentials/credential/ -H "Authorization: Bearer token" -H "Content-Type: application/json" -d "@credentials.json"
```

```json
{
    "externalCredential": "OAuthClientCredentialsJwtAssertionExternalCredential",
    "principalName": "NamedPrincipal",
    "principalType": "NamedPrincipal",
    "credentials": {
        "clientId": {
            "value": "your-client-id",
            "encrypted": false
        }
    }
}
```

### Client Credentials with Client Secret Flow

External credentials that use the OAuth 2.0 authentication protocol with the Client Credentials with Client Secret Flow variant include a client identifier and client secret. After you install the package, you must populate the client ID and client secret.

This code example uses a POST request to populate the client ID and client secret.

```
curl -X POST https://MyDomainName.my.salesforce.com/services/data/v60.0/named-credentials/credential/ -H "Authorization: Bearer token" -H "Content-Type: application/json" -d "@credentials.json"
```

```json
{
    "externalCredential": "OAuthClientCredentialsClientSecretExternalCredential",
    "principalName": "NamedPrincipal",
    "principalType": "NamedPrincipal",
    "credentials": {
        "clientId": {
            "value": "your-client-id",
            "encrypted": false
        },
        "clientSecret": {
            "value": "your-client-secret",
            "encrypted": true
        }
    }
}
```

## AWS Signature v4

After you install a package with a credential that uses an AWS Signature v4 authentication protocol, the steps that you must take depend on the protocol’s variant.

### Standard AWS Signature v4

External credentials that use the standard AWS Signature v4 variant use an access key and secret to authenticate. After you install the package, you must populate the access key and secret.

This code example uses a POST request to populate the access key and secret.

```
curl -X POST https://MyDomainName.my.salesforce.com/services/data/v60.0/named-credentials/credential/ -H "Authorization: Bearer token" -H "Content-Type: application/json" -d "@credentials.json"
```

```json
{
    "externalCredential": "AwsSv4ExternalCredential",
    "principalName": "NamedPrincipal",
    "principalType": "NamedPrincipal",
    "credentials": {
        "awsAccessKeyId": {
            "value": "accessKey",
            "encrypted": false
        },
        "awsSecretAccessKey": {
            "value": "accessSecret",
            "encrypted": true
        }
    }
}
```

### AWS Signature v4 with STS Principal

External credentials that use the AWS STS variant with the STS principal type use a long-term access key and secret to authenticate. After you install the package, you must populate the access key and secret.

This code example uses a POST request to populate the access key and secret.

```
curl -X POST https://MyDomainName.my.salesforce.com/services/data/v60.0/named-credentials/credential/ -H "Authorization: Bearer token" -H "Content-Type: application/json" -d "@credentials.json"
```

```json
{
    "externalCredential": "AwsSv4StsExternalCredential",
    "principalName": "AwsStsPrincipal",
    "principalType": "AwsStsPrincipal",
    "credentials": {
        "awsAccessKeyId": {
            "value": "accessKey",
            "encrypted": false
        },
        "awsSecretAccessKey": {
            "value": "accessSecret",
            "encrypted": true
        }
    }
}
```

### AWS Signature v4 with STS Named Principal

External credentials that use the AWS STS variant with the named principal type use a Role Amazon Resource Name (ARN) certificate to authenticate. After you install the package, you must populate the role ARN certificate.

This code example uses a POST request to populate the role ARN certificate.

```
curl -X POST https://MyDomainName.my.salesforce.com/services/data/v60.0/named-credentials/credential/ -H "Authorization: Bearer token" -H "Content-Type: application/json" -d "@credentials.json"
```

```json
{
    "externalCredential": "AwsSv4StsExternalCredential",
    "principalName": "NamedPrincipal",
    "principalType": "NamedPrincipal",
    "credentials": {
        "awsRoleArn": {
            "value": "arn:aws:iam::1234567890:yourRole/",
            "encrypted": false
        }
    }
}
```

### AWS STS Roles Anywhere

External credentials that use the AWS STS Roles Anywhere variant use a certificate to request temporary, limited-privilege credentials controlled via IAM policies and roles. After you install the package, you must populate the role ARN certificate.

This code example uses a POST request to populate the role ARN certificate.

```
curl -X POST https://MyDomainName.my.salesforce.com/services/data/v60.0/named-credentials/credential/ -H "Authorization: Bearer token" -H "Content-Type: application/json" -d "@credentials.json"
```

```json
{
    "externalCredential": "AwsSv4StsRolesAnywhereExternalCredential",
    "principalName": "NamedPrincipal",
    "principalType": "NamedPrincipal",
    "credentials": {
        "awsRoleArn": {
            "value": "arn:aws:iam::1234567890:yourRole/",
            "encrypted": false
        }
    }
}
```

## Custom

With the Custom authentication protocol, each user implements custom credentials. Nothing is required after you install the package, but you can use a POST request to populate custom user-specified credentials.

This code example uses a POST request to populate an API key.

```
curl -X POST https://MyDomainName.my.salesforce.com/services/data/v60.0/named-credentials/credential/ -H "Authorization: Bearer token" -H "Content-Type: application/json" -d "@credentials.json"
```

```json
{
    "externalCredential": "CustomExternalCredential",
    "principalName": "NamedPrincipal",
    "principalType": "NamedPrincipal",
    "credentials": {
        "customCredentialName": {
            "value": "customCredentialValue",
            "encrypted": false
        },
        "yourApiKeyHeaderNameHere": {
            "value": "yourApiKeyValue",
            "encrypted": true
        }
    }
}
```

## JWT

External credentials that use the JWT authentication protocol reference a signing certificate created in the subscriber org. After you install the package, you must create a signing certificate in the subscriber org. Then, use the Connect API or UI to assign the signing certificate to the installed external credential.

This code example uses a PUT request to add a signing certificate to the external credential.

```
curl -X PUT https://MyDomainName.my.salesforce.com/services/data/v60.0/named-credentials/external-credentials/JwtExternalCredential -H "Authorization: Bearer token" -H "Content-Type: application/json" -d "@ec.json"
```

```json
{
    "developerName": "JwtExternalCredential",
    "masterLabel": "JwtExternalCredential",
    "authenticationProtocol": "Jwt",
    "parameters": [
        {
            "parameterName": "SigningCertificate",
            "parameterType": "SigningCertificate",
            "parameterValue": "yourCert"
        },
        {
            "parameterName": "iss",
            "parameterType": "JwtBodyClaim",
            "parameterValue": "iss"
        },
        {
            "parameterName": "sub",
            "parameterType": "JwtBodyClaim",
            "parameterValue": "sub"
        },
        {
            "parameterName": "aud",
            "parameterType": "JwtBodyClaim",
            "parameterValue": "echo"
        }
    ],
    "principals": [
        {
            "principalName": "NamedPrincipal",
            "principalType": "NamedPrincipal",
            "sequenceNumber": 1
        },
        {
            "principalName": "PerUserPrincipal",
            "principalType": "PerUserPrincipal",
            "sequenceNumber": 2
        }
    ]
}
```

## Basic

External credentials that use the Basic authentication protocol authenticate with a static username and password. Basic authentication supports two identity types:

- **Named Principal**: A Salesforce admin uses one username and password to authenticate into the external system on behalf of all users.
- **Per User Principal**: Each user accessing the external system manages their own username and password.

After you install a credential that uses Basic authentication, you must populate the username and password.

### Named Principal

This code example uses a POST request to populate a named principal username and password.

```
curl -X POST https://MyDomainName.my.salesforce.com/services/data/v60.0/named-credentials/credential/ -H "Authorization: Bearer token" -H "Content-Type: application/json" -d "@credentials.json"
```

```json
{
    "externalCredential": "BasicExternalCredential",
    "principalName": "NamedPrincipal",
    "principalType": "NamedPrincipal",
    "credentials": {
        "username": {
            "value": "you@example.com",
            "encrypted": false
        },
        "password": {
            "value": "test1234",
            "encrypted": true
        }
    }
}
```

### Per User Principal

This code example uses a POST request to populate a per-user principal username and password.

```
curl -X POST https://MyDomainName.my.salesforce.com/services/data/v60.0/named-credentials/credential/ -H "Authorization: Bearer token" -H "Content-Type: application/json" -d "@credentials.json"
```

```json
{
    "externalCredential": "BasicExternalCredential",
    "principalName": "PerUserPrincipal",
    "principalType": "PerUserPrincipal",
    "credentials": {
        "username": {
            "value": "you@example.com",
            "encrypted": false
        },
        "password": {
            "value": "test1234",
            "encrypted": true
        }
    }
}
```
