---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ee298e722f293ea7d523416d4bd945c0a6f943fb461f447c51ae959d4f13324
title: Class SOAPUtil
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.rpc.SOAPUtil.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.rpc.SOAPUtil.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e65bb7a2b6022e53f4223950f90d208e04f9dd3ad5b02d89a7c3f35107036c87
products:
  - B2C Commerce
---

# Class SOAPUtil

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.rpc.SOAPUtil](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.rpc.SOAPUtil.md)

Utility class for working with SOAP web services.  This class provides
methods for setting SOAP headers and a set of constants representing the
supported header names.

If you want to use ws-security features, such as signing and encryption,
with your RPC-style SOAP web service, use this class to construct a HashMap with
security constants and values.

**Note:** this method handles sensitive security-related data.
Pay special attention to PCI DSS v3. requirements 2, 4, and 12.
The following example configures the ws-security actions taken for the request and response to a web service.
 

```
importPackage( dw.system );
importPackage( dw.util );
importPackage( dw.rpc );


function execute( args : PipelineDictionary ) : Number
{
    var WSU_NS : String = "http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.0.xsd";

    try
    {

    // define a map with all the secrets
    var secretsMap   : Map = new HashMap();
    secretsMap.put("myclientkey", "ckpass");
    secretsMap.put("myservicekey", "ckpass");
    secretsMap.put("username", "password");

    var requestCfg   : Map = new HashMap();

    // define the ws actions to be performed
    requestCfg.put(SOAPUtil.WS_ACTION, SOAPUtil.WS_USERNAME_TOKEN + " " +
                                       SOAPUtil.WS_TIMESTAMP + " " +
                                       SOAPUtil.WS_SIGNATURE + " " +
                                       SOAPUtil.WS_ENCRYPT);
    requestCfg.put(SOAPUtil.WS_USER, "username");
    requestCfg.put(SOAPUtil.WS_PASSWORD_TYPE, SOAPUtil.WS_PW_DIGEST );
    requestCfg.put(SOAPUtil.WS_SIG_DIGEST_ALGO, "http://www.w3.org/2001/04/xmlenc#sha256" );

    // define signature properties
    // the keystore file has the basename of the WSDL file and the
    // file extension based on the keystore type (e.g. HelloWorld.jks).
    // The keystore file has to be placed beside the WSDL file.
    requestCfg.put(SOAPUtil.WS_SIG_PROP_KEYSTORE_TYPE, "jks");
    requestCfg.put(SOAPUtil.WS_SIG_PROP_KEYSTORE_PW, "cspass");
    requestCfg.put(SOAPUtil.WS_SIG_PROP_KEYSTORE_ALIAS, "myclientkey");

    requestCfg.put(SOAPUtil.WS_SIGNATURE_USER, "myclientkey");

    // define enrcryption properties
    requestCfg.put(SOAPUtil.WS_ENC_PROP_KEYSTORE_TYPE, "jks");
    requestCfg.put(SOAPUtil.WS_ENC_PROP_KEYSTORE_PW, "cspass");
    requestCfg.put(SOAPUtil.WS_ENC_PROP_KEYSTORE_ALIAS, "myservicekey");

    requestCfg.put(SOAPUtil.WS_ENCRYPTION_USER, "myservicekey");
    requestCfg.put(SOAPUtil.WS_SIGNATURE_PARTS, "{Element}{http://schemas.xmlsoap.org/soap/envelope/}Body");
    requestCfg.put(SOAPUtil.WS_ENCRYPTION_PARTS,"{Element}{" + WSU_NS + "}
     Timestamp;"+"{Content}{http://schemas.xmlsoap.org/soap/envelope/}Body");

    // set the secrets for the callback
    requestCfg.put(SOAPUtil.WS_SECRETS_MAP, secretsMap);

    var responseCfg : Map = new HashMap();

    // define the ws actions to be performed for the response
    responseCfg.put(SOAPUtil.WS_ACTION, SOAPUtil.WS_TIMESTAMP + " " +
                                        SOAPUtil.WS_SIGNATURE + " " +
                                        SOAPUtil.WS_ENCRYPT);

    // define signature properties
    responseCfg.put(SOAPUtil.WS_SIG_PROP_KEYSTORE_TYPE, "jks");
    responseCfg.put(SOAPUtil.WS_SIG_PROP_KEYSTORE_PW, "cspass");
    responseCfg.put(SOAPUtil.WS_SIG_PROP_KEYSTORE_ALIAS, "myservicekey");

    responseCfg.put(SOAPUtil.WS_SIGNATURE_USER, "myservicekey");

    // define decryption properties
    responseCfg.put(SOAPUtil.WS_ENC_PROP_KEYSTORE_TYPE, "jks");
    responseCfg.put(SOAPUtil.WS_ENC_PROP_KEYSTORE_PW, "cspass");
    responseCfg.put(SOAPUtil.WS_ENC_PROP_KEYSTORE_ALIAS, "myclientkey");

    responseCfg.put(SOAPUtil.WS_ENCRYPTION_USER, "myclientkey");

    // set the secrets for the callback
    responseCfg.put(SOAPUtil.WS_SECRETS_MAP, secretsMap);

    // get the service and stub
    var helloWorldService : WebReference = webreferences.HelloWorld;
    var stub : Stub = helloWorldService.defaultService;
    // set the security
    SOAPUtil.setWSSecurityConfig(stub, requestCfg, responseCfg);
        //var h : Hello = new helloWorldService.Hello();
        var h = new helloWorldService.com.support.ws.security.test.Hello2();

        h.setName('Send Text from client Axis ...');

        // call the web service
        var response  = stub.hello2(h);
        //var response = stub.hello(h);
        var result = response.getHello2Return();


    args.OutStr = result;
    Logger.error("Hello World We Are SIGNED old version Send Text from client ...", result);

    return PIPELET_NEXT;

    }
    catch (e)
    {
        Logger.error("Error in helloWorldRpc.ds is: " + e);
        return PIPELET_ERROR;
    }

}
```


**See Also:**
- [Stub](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.rpc.Stub.md)
- [WebReference](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.rpc.WebReference.md)

**Deprecated:**
**warning:** This class is deprecated, please use webreferences2 instead (see also [WSUtil](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.ws.WSUtil.md)).

## Constant Summary

| Constant | Description |
| --- | --- |
| ~~[WS_ACTION](#ws_action): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "action"~~ | WS-Security action property name. |
| ~~[WS_ENCRYPT](#ws_encrypt): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Encrypt"~~ | WS-Security action: encrypt the message. |
| ~~[WS_ENCRYPTION_PARTS](#ws_encryption_parts): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "encryptionParts"~~ | WS-Security encryption: defines which parts of the request are encrypted. |
| ~~[WS_ENCRYPTION_USER](#ws_encryption_user): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "encryptionUser"~~ | WS-Security encryption: the user's name for encryption. |
| ~~[WS_ENC_PROP_KEYSTORE_ALIAS](#ws_enc_prop_keystore_alias): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "__EncryptionPropKeystoreAlias"~~ | WS-Security encryption: the encryption/decryption keystore alias name |
| ~~[WS_ENC_PROP_KEYSTORE_PW](#ws_enc_prop_keystore_pw): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "__EncryptionPropKeystorePassword"~~ | WS-Security encryption: the encryption/decryption keystore password |
| ~~[WS_ENC_PROP_KEYSTORE_TYPE](#ws_enc_prop_keystore_type): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "__EncryptionPropKeystoreType"~~ | WS-Security encryption: the encryption/decryption keystore type ( jks or pkcs12 ),                          default is jks. |
| ~~[WS_NO_SECURITY](#ws_no_security): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "NoSecurity"~~ | WS-Security action: no security |
| ~~[WS_PASSWORD_TYPE](#ws_password_type): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "passwordType"~~ | WS-Security password type: parameter for UsernameToken action to define the encoding  of the password. |
| ~~[WS_PW_DIGEST](#ws_pw_digest): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "PasswordDigest"~~ | WS-Security password of type digest: use a password digest to send the password information. |
| ~~[WS_PW_TEXT](#ws_pw_text): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "PasswordText"~~ | WS-Security password of type text: send the password information in clear text. |
| ~~[WS_SECRETS_MAP](#ws_secrets_map): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "__SecretsMap"~~ | A secrets map with the username/password entries is needed to create the password  callback object. |
| ~~[WS_SIGNATURE](#ws_signature): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Signature"~~ | WS-Security action: sign the message. |
| ~~[WS_SIGNATURE_PARTS](#ws_signature_parts): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "signatureParts"~~ | WS-Security signature: defines which parts of the request are signed. |
| ~~[WS_SIGNATURE_USER](#ws_signature_user): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "signatureUser"~~ | WS-Security signature: the user's name for signature. |
| ~~[WS_SIG_DIGEST_ALGO](#ws_sig_digest_algo): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "signatureDigestAlgorithm"~~ | WS-Security signature: sets the signature digest algorithm to use. |
| ~~[WS_SIG_PROP_KEYSTORE_ALIAS](#ws_sig_prop_keystore_alias): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "__SignaturePropKeystoreAlias"~~ | WS-Security signature: the signature keystore alias name |
| ~~[WS_SIG_PROP_KEYSTORE_PW](#ws_sig_prop_keystore_pw): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "__SignaturePropKeystorePassword"~~ | WS-Security signature: the signature keystore password. |
| ~~[WS_SIG_PROP_KEYSTORE_TYPE](#ws_sig_prop_keystore_type): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "__SignaturePropKeystoreType"~~ | WS-Security: the signature keystore type ( jks or pkcs12 ). |
| ~~[WS_TIMESTAMP](#ws_timestamp): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Timestamp"~~ | WS-Security action: add a timestamp to the security header. |
| ~~[WS_USER](#ws_user): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "user"~~ | WS-Security user name. |
| ~~[WS_USERNAME_TOKEN](#ws_username_token): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "UsernameToken"~~ | WS-Security action: add a UsernameToken identification. |

## Constructor Summary

| Constructor | Description |
| --- | --- |
| [SOAPUtil](#soaputil)() |  |

## Method Summary

| Method | Description |
| --- | --- |
| ~~static [getHTTPRequestHeader](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.rpc.SOAPUtil.md#gethttprequestheaderobject-string)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))~~ | Returns an HTTP request header property value using the specified key. |
| ~~static [getHTTPResponseHeader](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.rpc.SOAPUtil.md#gethttpresponseheaderobject-string)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))~~ | Returns an HTTP response header property value using the specified key. |
| ~~static [setHTTPRequestHeader](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.rpc.SOAPUtil.md#sethttprequestheaderobject-string-string)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))~~ | Sets an HTTP request header property using the specified key and value. |
| ~~static [setHeader](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.rpc.SOAPUtil.md#setheaderobject-string)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))~~ | Sets a new SOAPHeaderElement in the SOAP request with the namespace of  the XML content. |
| ~~static [setHeader](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.rpc.SOAPUtil.md#setheaderobject-string-boolean)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md))~~ | Sets a new SOAPHeaderElement in the SOAP request  with the namespace of  the XML content. |
| ~~static [setHeader](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.rpc.SOAPUtil.md#setheaderobject-string-string-object)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md))~~ | Creates a new SOAPHeaderElement with the name and namespace and places  the given XML into it. |
| ~~static [setHeader](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.rpc.SOAPUtil.md#setheaderobject-string-string-object-boolean)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md))~~ | Creates a new SOAPHeaderElement with the name and namespace and places  the given XML into it. |
| ~~static [setHeader](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.rpc.SOAPUtil.md#setheaderobject-string-string-object-boolean-string)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))~~ | Creates a new SOAPHeaderElement with the name and namespace and places  the given XML into it. |
| ~~static [setHeader](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.rpc.SOAPUtil.md#setheaderobject-string-string-string)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))~~ | Creates a new SOAPHeaderElement with the name and namespace and places  the given XML into it. |
| ~~static [setHeader](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.rpc.SOAPUtil.md#setheaderobject-string-string-string-boolean)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md))~~ | Creates a new SOAPHeaderElement with the name and namespace and places  the given XML into it. |
| ~~static [setHeader](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.rpc.SOAPUtil.md#setheaderobject-string-string-string-boolean-string)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))~~ | Creates a new SOAPHeaderElement with the name and namespace and places  the given XML into it. |
| ~~static [setWSSecurityConfig](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.rpc.SOAPUtil.md#setwssecurityconfigobject-object-object)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md))~~ | Sets the WS-Security configuration for the request and response based on the  constants defined. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### WS_ACTION

- ~~WS_ACTION: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "action"~~
  - : WS-Security action property name.
      Allowed property values are WS\_NO\_SECURITY, WS\_TIMESTAMP, WS\_ENCRYPT, WS\_SIGNATURE, WS\_USERNAME\_TOKEN or
      a space separated String with multiple values.


    **Deprecated:**
**warning:** use webreferences2 instead

---

### WS_ENCRYPT

- ~~WS_ENCRYPT: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Encrypt"~~
  - : WS-Security action: encrypt the message.
      The encryption-specific parameters define how to encrypt, which keys
      to use, and other parameters.


    **Deprecated:**
**warning:** use webreferences2 instead

---

### WS_ENCRYPTION_PARTS

- ~~WS_ENCRYPTION_PARTS: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "encryptionParts"~~
  - : WS-Security encryption: defines which parts of the request are encrypted.

    **Deprecated:**
**warning:** use webreferences2 instead

---

### WS_ENCRYPTION_USER

- ~~WS_ENCRYPTION_USER: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "encryptionUser"~~
  - : WS-Security encryption: the user's name for encryption.

    **Deprecated:**
**warning:** use webreferences2 instead

---

### WS_ENC_PROP_KEYSTORE_ALIAS

- ~~WS_ENC_PROP_KEYSTORE_ALIAS: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "__EncryptionPropKeystoreAlias"~~
  - : WS-Security encryption: the encryption/decryption keystore alias name

    **Deprecated:**
**warning:** use webreferences2 instead

---

### WS_ENC_PROP_KEYSTORE_PW

- ~~WS_ENC_PROP_KEYSTORE_PW: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "__EncryptionPropKeystorePassword"~~
  - : WS-Security encryption: the encryption/decryption keystore password

    **Deprecated:**
**warning:** use webreferences2 instead

---

### WS_ENC_PROP_KEYSTORE_TYPE

- ~~WS_ENC_PROP_KEYSTORE_TYPE: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "__EncryptionPropKeystoreType"~~
  - : WS-Security encryption: the encryption/decryption keystore type ( jks or pkcs12 ),
                              default is jks.
      
      **Note:** the keystore file must have the basename of the WSDL file and the
      file extension based on the keystore type. For example: MyService.jks.
      The keystore file must be placed in the same cartridge directory
      as the WSDL file.


    **Deprecated:**
**warning:** use webreferences2 instead

---

### WS_NO_SECURITY

- ~~WS_NO_SECURITY: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "NoSecurity"~~
  - : WS-Security action: no security

    **Deprecated:**
**warning:** use webreferences2 instead

---

### WS_PASSWORD_TYPE

- ~~WS_PASSWORD_TYPE: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "passwordType"~~
  - : WS-Security password type: parameter for UsernameToken action to define the encoding
      of the password. Allowed values are PW\_DIGEST or PW\_TEXT.


    **Deprecated:**
**warning:** use webreferences2 instead

---

### WS_PW_DIGEST

- ~~WS_PW_DIGEST: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "PasswordDigest"~~
  - : WS-Security password of type digest: use a password digest to send the password information.

    **Deprecated:**
**warning:** use webreferences2 instead

---

### WS_PW_TEXT

- ~~WS_PW_TEXT: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "PasswordText"~~
  - : WS-Security password of type text: send the password information in clear text.

    **Deprecated:**
**warning:** use webreferences2 instead

---

### WS_SECRETS_MAP

- ~~WS_SECRETS_MAP: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "__SecretsMap"~~
  - : A secrets map with the username/password entries is needed to create the password
      callback object.


    **Deprecated:**
**warning:** use webreferences2 instead

---

### WS_SIGNATURE

- ~~WS_SIGNATURE: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Signature"~~
  - : WS-Security action: sign the message.
      The signature-specific parameters define how to sign, which keys
      to use, and other parameters.


    **Deprecated:**
**warning:** use webreferences2 instead

---

### WS_SIGNATURE_PARTS

- ~~WS_SIGNATURE_PARTS: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "signatureParts"~~
  - : WS-Security signature: defines which parts of the request are signed.

    **Deprecated:**
**warning:** use webreferences2 instead

---

### WS_SIGNATURE_USER

- ~~WS_SIGNATURE_USER: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "signatureUser"~~
  - : WS-Security signature: the user's name for signature.

    **Deprecated:**
**warning:** use webreferences2 instead

---

### WS_SIG_DIGEST_ALGO

- ~~WS_SIG_DIGEST_ALGO: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "signatureDigestAlgorithm"~~
  - : WS-Security signature: sets the signature digest algorithm to use.

    **Deprecated:**
**warning:** use webreferences2 instead

---

### WS_SIG_PROP_KEYSTORE_ALIAS

- ~~WS_SIG_PROP_KEYSTORE_ALIAS: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "__SignaturePropKeystoreAlias"~~
  - : WS-Security signature: the signature keystore alias name

    **Deprecated:**
**warning:** use webreferences2 instead

---

### WS_SIG_PROP_KEYSTORE_PW

- ~~WS_SIG_PROP_KEYSTORE_PW: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "__SignaturePropKeystorePassword"~~
  - : WS-Security signature: the signature keystore password.

    **Deprecated:**
**warning:** use webreferences2 instead

---

### WS_SIG_PROP_KEYSTORE_TYPE

- ~~WS_SIG_PROP_KEYSTORE_TYPE: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "__SignaturePropKeystoreType"~~
  - : WS-Security: the signature keystore type ( jks or pkcs12 ). The default is jks.
      
      **Note:** The keystore file must have the basename of the WSDL file and the
      file extension of the keystore type. For example: MyService.jks.
      The keystore file must be placed in the same cartridge directory
      as the WSDL file.


    **Deprecated:**
**warning:** use webreferences2 instead

---

### WS_TIMESTAMP

- ~~WS_TIMESTAMP: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "Timestamp"~~
  - : WS-Security action: add a timestamp to the security header.

    **Deprecated:**
**warning:** use webreferences2 instead

---

### WS_USER

- ~~WS_USER: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "user"~~
  - : WS-Security user name.

    **Deprecated:**
**warning:** use webreferences2 instead

---

### WS_USERNAME_TOKEN

- ~~WS_USERNAME_TOKEN: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "UsernameToken"~~
  - : WS-Security action: add a UsernameToken identification.

    **Deprecated:**
**warning:** use webreferences2 instead

---

## Constructor Details

### SOAPUtil()
- SOAPUtil()
  - : 


---

## Method Details

### getHTTPRequestHeader(Object, String)
- ~~static getHTTPRequestHeader(svc: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), key: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)~~
  - : Returns an HTTP request header property value using the specified key. Null is returned
      if the key does not represent an HTTP header property.


    **Parameters:**
    - svc - a service stub returned from getService().
    - key - the header property key.

    **Returns:**
    - an HTTP request header property value using the specified key or null.

    **Deprecated:**
**warning:** use webreferences2 instead

---

### getHTTPResponseHeader(Object, String)
- ~~static getHTTPResponseHeader(svc: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), key: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)~~
  - : Returns an HTTP response header property value using the specified key. Null is returned
      if the key does not represent an HTTP response header property.


    **Parameters:**
    - svc - a service stub returned from getService().
    - key - the header property key.

    **Returns:**
    - an HTTP response header property value using the specified key or null.

    **Deprecated:**
**warning:** use webreferences2 instead

---

### setHTTPRequestHeader(Object, String, String)
- ~~static setHTTPRequestHeader(svc: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), key: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), value: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void~~
  - : Sets an HTTP request header property using the specified key and value.

    **Parameters:**
    - svc - a service stub returned from getService().
    - key - the header property key.
    - value - the header property value. If the value is null, the property  identified by the key is removed from the HTTP request header.

    **Deprecated:**
**warning:** use webreferences2 instead

---

### setHeader(Object, String)
- ~~static setHeader(svc: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), xml: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void~~
  - : Sets a new SOAPHeaderElement in the SOAP request with the namespace of
      the XML content.


    **Parameters:**
    - svc - a service stub returned from getService()
    - xml - a string with arbitrary XML content

    **Deprecated:**
**warning:** use webreferences2 instead

---

### setHeader(Object, String, Boolean)
- ~~static setHeader(svc: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), xml: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), mustUnderstand: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)): void~~
  - : Sets a new SOAPHeaderElement in the SOAP request  with the namespace of
      the XML content.


    **Parameters:**
    - svc - a service stub returned from getService()
    - xml - a string with arbitrary XML content
    - mustUnderstand - sets the SOAP header attribute 'mustUnderstand'

    **Deprecated:**
**warning:** use webreferences2 instead

---

### setHeader(Object, String, String, Object)
- ~~static setHeader(svc: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), namespace: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), name: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), xml: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): void~~
  - : Creates a new SOAPHeaderElement with the name and namespace and places
      the given XML into it.


    **Parameters:**
    - svc - a service stub returned from getService()
    - namespace - the namespace of the header element
    - name - the element name for the header element
    - xml - a E4X XML object

    **Deprecated:**
**warning:** use webreferences2 instead

---

### setHeader(Object, String, String, Object, Boolean)
- ~~static setHeader(svc: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), namespace: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), name: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), xml: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), mustUnderstand: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)): void~~
  - : Creates a new SOAPHeaderElement with the name and namespace and places
      the given XML into it.


    **Parameters:**
    - svc - a service stub returned from getService()
    - namespace - the namespace of the header element
    - name - the element name for the header element
    - xml - a E4X XML object
    - mustUnderstand - sets the SOAP header attribute mustUnderstand

    **Deprecated:**
**warning:** use webreferences2 instead

---

### setHeader(Object, String, String, Object, Boolean, String)
- ~~static setHeader(svc: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), namespace: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), name: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), xml: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), mustUnderstand: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md), actor: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void~~
  - : Creates a new SOAPHeaderElement with the name and namespace and places
      the given XML into it.
      
      
      ```
      var usernameToken : XML =
        <wsse:UsernameToken xmlns:wsse="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.0.xsd">
            <wsse:Username>{merchantID}</wsse:Username>
            <wsse:Password Type="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-username-token-profile-1.0#PasswordText">
                {merchantPassword}
            </wsse:Password>
        </wsse:UsernameToken>
      SOAPUtil.setHeader( service, "http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.0.xsd",
       "Security", usernameToken, true, null
      ```


    **Parameters:**
    - svc - a service stub returned from getService()
    - namespace - the namespace of the header element
    - name - the element name for the header element
    - xml - a E4X XML object
    - mustUnderstand - sets the SOAP header attribute 'mustUnderstand'
    - actor - the SOAP actor, which should be set for this header element. null removes any actor.

    **Deprecated:**
**warning:** use webreferences2 instead

---

### setHeader(Object, String, String, String)
- ~~static setHeader(svc: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), namespace: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), name: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), xml: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void~~
  - : Creates a new SOAPHeaderElement with the name and namespace and places
      the given XML into it.


    **Parameters:**
    - svc - a service stub returned from getService()
    - namespace - the namespace of the header element
    - name - the element name for the header element
    - xml - a string with arbitrary XML content

    **Deprecated:**
**warning:** use webreferences2 instead

---

### setHeader(Object, String, String, String, Boolean)
- ~~static setHeader(svc: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), namespace: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), name: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), xml: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), mustUnderstand: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)): void~~
  - : Creates a new SOAPHeaderElement with the name and namespace and places
      the given XML into it.


    **Parameters:**
    - svc - a service stub returned from getService()
    - namespace - the namespace of the header element
    - name - the element name for the header element
    - xml - a string with arbitrary XML content
    - mustUnderstand - sets the SOAP header attribute mustUnderstand

    **Deprecated:**
**warning:** use webreferences2 instead

---

### setHeader(Object, String, String, String, Boolean, String)
- ~~static setHeader(svc: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), namespace: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), name: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), xml: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), mustUnderstand: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md), actor: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): void~~
  - : Creates a new SOAPHeaderElement with the name and namespace and places
      the given XML into it.


    **Parameters:**
    - svc - a service stub returned from getService()
    - namespace - the namespace of the header element
    - name - the element name for the header element
    - xml - a string with arbitrary XML content
    - mustUnderstand - sets the SOAP header attribute mustUnderstand
    - actor - the SOAP actor, which should be set for this header element. null removes any actor.

    **Deprecated:**
**warning:** use webreferences2 instead

---

### setWSSecurityConfig(Object, Object, Object)
- ~~static setWSSecurityConfig(svc: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), requestConfigMap: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), responseConfigMap: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): void~~
  - : Sets the WS-Security configuration for the request and response based on the
      constants defined.


    **Parameters:**
    - svc - a service stub returned from getService()
    - requestConfigMap - the WS-Security request config
    - responseConfigMap - the WS-Security response config

    **Deprecated:**
**warning:** use webreferences2 instead

---


