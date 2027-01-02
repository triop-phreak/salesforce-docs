---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 264ebb0068c318d35f53634d7e0e451fb7335a4074b6c7473ea039f666db6de7
title: Encode a JWT Using a Customer Key
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-app-development/encode-custom-activities-using-jwt-customer-key.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/encode-custom-activities-using-jwt-customer-key.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de270fe18d0c3fcd8fe461658500f334da61ede37b900e2f4b63ca4a830ca672
products:
  - Marketing Cloud Engagement
---
# Encode a JWT Using a Customer Key

You can create a customer key, and then use it to encode custom journey requests as JSON Web Tokens (JWTs). By encoding requests as JWTs, your external application can validate that requests issued by custom journeys originate from Marketing Cloud Engagement.

## Prerequisites

To encode a JWT, you must provide a cryptographic salt. Marketing Cloud Engagement uses this salt to increase the encrypted key’s security.

The salt must be encoded in hexadecimal. You can use command-line programs to convert your salt to hexadecimal. The procedure for converting your salt to hexadecimal depends on your operating system.

- In Windows PowerShell, enter this command: `'<mySalt>' | Format-Hex`
- In macOS, Linux, or Unix terminals, enter this command: `echo -n '<mySalt>' | xxd -p`

In these commands, replace `<mySalt>` with your salt string. Both commands return a hexadecimal-encoded string. Add the `0x` prefix to the beginning of the hexadecimal string to get a salt value.



For example, the string `E9!wU3@0P02l` is equivalent to the hexadecimal string `45392177553340305030326c`. The complete hexadecimal salt string becomes `0x45392177553340305030326c`.

## Create the External Key

Complete these steps to create a security key to use in Journey Builder.

1. In Marketing Cloud Engagement Setup, under Data Management, click **Key Management**.
2. Click **Create**.
3. For **Key Type**, choose **Salt**
4. For **Name**, enter a name for the key.
5. For **External Key**, enter your external key. The value that you enter can only contain ASCII characters.
6. For **Salt**, enter the hexadecimal-encoded salt.
7. Save the key.

## Configure a Journey Builder Custom Activity

When you use the API to create a custom REST activity in a journey, you can require the activity to use the provided salt to encode requests as JWTs.

1. In the arguments of the custom activity, specify the parameter `"useJwt": true`.
2. Set the value of `customerKey` to equal the external key.

   **note:** If your application is only registered for a single stack, you can omit the `customerKey` parameter. If you do, Marketing Cloud Engagement uses your application’s signature as the signing key.

## Decode a JWT

To decode a JWT, use an HS256 JWT validation library such as `jose`, `JWT.NET`, or `java-jwt`. For Salt keys, pass to the library the JWT and the unencoded salt string, which is the string before conversion to hexadecimal.

## Journey Payload Example

This sample journey request body includes a custom REST activity. The custom activity uses a JWT to securely interact with an external application.

```json
{
  "key": "<journeyKey>",
  "name": "<journeyName>",
  "version": 1,
  "workflowApiVersion": 1,
  "activities": [
    {
      "key": "REST-1",
      "name": "Custom REST Activity",
      "type": "REST",
      "outcomes": [
        {
          "next": null
        }
      ],
      "arguments": {
        "execute": {
          "inArguments": [
            {
              "message": "<message>"
            }
          ],
          "outArguments": [],
          "url": "https://example.com/post.php?dir=et_rest_activity_execute",
          "body": "<emailBody>",
          "header": "",
          "useJwt": true,
          "customerKey": "<customerKey>",
          "timeout": 10000
        }
      },
      "configurationArguments": {
        "save": {
          "url": "https://example.com/post.php?dir=et_rest_activity_save",
          "body": "",
          "header": "",
          "useJwt": true,
          "customerKey": "<customerKey>"
        },
        "validate": {
          "url": "https://example.com/post.php?dir=et_rest_activity_validate",
          "body": "",
          "header": "",
          "useJwt": true,
          "customerKey": "<customerKey>"
        },
        "publish": {
          "url": "https://example.com/post.php?dir=et_rest_activity_publish",
          "body": "",
          "header": "",
          "useJwt": true,
          "customerKey": "<customerKey>"
        }
      },
      "metaData": {
        "isConfigured": true
      }
    }
  ],
  "triggers": [],
  "goals": [],
  "entryMode": "SingleEntryAcrossAllVersions",
  "executionMode": "Production",
  "status": "Draft"
}
```

## Related Items

- [Create an Encryption Key](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_create_a_key.htm)
- [Encode with JWT Signing Secret](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/encode-custom-activities-using-jwt-app-signature.md)
