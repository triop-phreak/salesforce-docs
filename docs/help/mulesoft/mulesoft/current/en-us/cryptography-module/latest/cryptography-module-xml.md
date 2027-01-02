---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 82cb9a6029ecbe54b812fd2fbeb38f3547382f92d0b2e67267e8f5f748864600
title: Configuring XML Cryptography
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/cryptography-module/latest/cryptography-module-xml.md
canonical_url: https://docs.mulesoft.com/cryptography-module/latest/cryptography-module-xml
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3e90a4c0eb039b18c9148d745d2dbae293f837cdba743d86430f3e6076d4f2d7
description: MuleSoft Documentation Site
products:
  - Cryptography Module
release: "2.2"
latest: true
---
---
product: Cryptography Module
version: 2.2
is-latest-version: true
---

# Configuring XML Cryptography

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Mule runtime engine (Mule) XML Cryptography enables you to encrypt entire XML messages or just
specific parts of them. Unlike PGP, which combines compression, XML encryption focuses on securing
the content within XML structures. While JCE Cryptography offers broader encryption for various
data, XML Cryptography is designed for the structured nature of XML, letting you precisely encrypt
specific elements or the whole document. This is useful for protecting sensitive data like social
security numbers or credit card details within an XML message.

Use the Cryptography Module XML operations for encryption and decryption.

> [!NOTE] If you’re upgrading to Cryptography Module 2.1, configure the required Java dependencies
> so your project compiles. For details, refer to
> [Upgrading and Migrating Cryptography Module 2.x](https://docs.mulesoft.com/cryptography-module/latest/cryptography-module-upgrade).

## Configure XML Encryption Operations in Anypoint Studio

Follow these steps:

1.  In Anypoint Studio, drag a Cryptography Module XML operation to the canvas flow.

    ![A palette menu for adding password-based encryption modules in a cryptographic flow](/mulesoft/current/en-us/cryptography-module/latest/_images/mruntime-crypto-pbe-add.png)

    ![A palette menu for adding XML cryptographic operations](/mulesoft/current/en-us/cryptography-module/latest/_images/mruntime-crypto-xml-add.png)

2.  In the operation configuration window, select an existing **Module configuration**, or create a
    new one by configuring the **Keystore**, **Type** (JKS, JCEKS, PKCS12) and **Password**.

    You can also add symmetric or asymmetric key information to be used in the sign operations:

    ![Global configuration properties for Crypto JCE](/mulesoft/current/en-us/cryptography-module/latest/_images/mruntime-crypto-jce-global-config.png)

3.  Configure **Key selection** by using a **Key id** value previously defined in the module
    configuration, or define a new one for this operation:

    ![A configuration panel for XML signing](/mulesoft/current/en-us/cryptography-module/latest/_images/mruntime-crypto-xml-config.png)

4.  Select **Digest Algorithm**, **Canonicalization Algorithm**, **Type**, and **Element path**.

## Encrypt

This example configures a keystore that contains a symmetric key that will be used for encryption:

Example: JCE Configuration

```xml
<crypto:jce-config name="symmetricConfig" keystore="secret.jks" password="mule1234" type="JCEKS">
    <crypto:jce-key-infos>
        <crypto:jce-symmetric-key-info keyId="mySymKey" alias="aes128test" password="mule1234"/>
    </crypto:jce-key-infos>
</crypto:jce-config>
```

In this example, the **Xml encrypt** operation encrypts a specific element of the XML document:

```xml
<crypto:xml-encrypt config-ref="symmetricConfig" keyId="mySymKey" algorithm="AES_CBC" elementPath="//song"/>
```

The `elementPath` is an XPath expression that identifies the element to encrypt. Depending on your
needs, you can use a symmetric or asymmetric key for encrypting an XML document.

## Decrypt

This example configures the decryption:

Example: JCE Configuration

```xml
<crypto:jce-config name="jceConfig" keystore="keystore.jks" password="mule1234">
    <crypto:jce-key-infos>
        <crypto:jce-symmetric-key-info keyId="mySymKey" alias="aes128test" password="mule1234"/>
        <crypto:jce-asymmetric-key-info keyId="myAsymKey" alias="test1" password="test1234"/>
    </crypto:jce-key-infos>
</crypto:jce-config>
```

In this example, the **Xml decrypt** operation decrypts an XML document. The operation uses the
asymmetric key stored in the referenced keystore.

```xml
<crypto:xml-decrypt config-ref="jceConfig" keyId="myAsymKey"/>
```

Depending on your needs, you can use a symmetric or asymmetric key for decryption.

## Sign

This examples shows the JCE configuration to sign:

Example: JCE Configuration

```xml
<crypto:jce-config name="asymmetricConfig" keystore="keystore.jks" password="mule1234">
    <crypto:jce-key-infos>
        <crypto:jce-asymmetric-key-info keyId="myAsymKey" alias="test1" password="test1234"/>
    </crypto:jce-key-infos>
</crypto:jce-config>
```

In this example, the **Xml sign** operation uses the asymmetric key to sign an XML document by
creating an XML envelope and inserting the signature inside the content that is being signed.

Example: Enveloped Signature

```xml
<crypto:xml-sign config-ref="asymmetricConfig" keyId="myAsymKey" type="ENVELOPING" digestAlgorithm="SHA256" elementPath="/PurchaseOrder/Buyer"/>
```

In this example, a detached XML signature is created based on an element of the XML document.
Instead of being inserted in the signed content, the detached signature is returned as a separate
XML element.

Example: Detached Signature

```xml
<crypto:xml-sign config-ref="asymmetricConfig" keyId="myAsymKey" type="DETACHED" digestAlgorithm="SHA256" elementPath="/PurchaseOrder/Buyer"/>
```

### Select the Signing Algorithm

In the **Xml Sign** operation, the `digestAlgorithm` parameter defines the hashing algorithm applied
to the content before signing, for example SHA1, SHA256, or SHA512.

However, the final XML signature algorithm is not manually selected. It is automatically determined
based on the type of key (RSA, DSA, EC, HMAC) configured in the module.

The signing process combines the chosen hash algorithm `digestAlgorithm` with the key type to
produce the signature method used in the XML document.

For example:

- An RSA key with `digestAlgorithm=SHA256` results in the `rsa-sha256` signature method.

- A DSA key with `digestAlgorithm=SHA1` results in the `dsa-sha1` signature method.

- An EC key with `digestAlgorithm=SHA256` results in the `ecdsa-sha256` signature method.

If you want to use a different signature method, you must change the type of key in the
`digestAlgorithm` parameter configuration. It is not currently possible to manually select the
signature method within the operation.

## Validate a Signature

This examples shows the JCE configuration to validate a signature:

Example: JCE Configuration

```xml
<crypto:jce-config name="asymmetricConfig" keystore="keystore.jks" password="mule1234">
    <crypto:jce-key-infos>
        <crypto:jce-asymmetric-key-info keyId="myAsymKey" alias="test1" password="test1234"/>
    </crypto:jce-key-infos>
</crypto:jce-config>
```

In this example, the asymmetric key is used to validate the signature of the XML element specified
by the `elementPath` XPath expression.

Example: Using the Validate Operation

```xml
<crypto:xml-validate config-ref="asymmetricConfig" keyId="myAsymKey" elementPath="/PurchaseOrder/Buyer"/>
```

If the document has multiple signatures, set `elementPath` to select the signature to validate.
Specify a signed element using an XPath expression to validate the signature for that element.

## Target a Custom Namespace by Using Element Path

To sign or validate an XML element that is inside a custom namespace, specify the namespace by using
the XPath functions:
[namespace-uri](https://developer.mozilla.org/en-US/docs/Web/XML/XPath/Reference/Functions/namespace-uri)
and
[local-name](https://developer.mozilla.org/en-US/docs/Web/XML/XPath/Reference/Functions/local-name).

For example, consider the following document:

```xml
<soap:Envelope xmlns:soap="http://www.w3.org/2003/05/soap-envelope/">
    <FirstElement>
        <!-- Some content -->
    </FirstElement>
    <SecondElement>
        <!-- Additional content -->
    </SecondElement>
</soap:Envelope>
```

To target the content of `FirstElement` inside `soap:Envelope`, you specify the `xmlns:soap`
namespace. The XML schema for `xmlns:soap` is defined in
`[http://www.w3.org/2003/05/soap-envelope/](http://www.w3.org/2003/05/soap-envelope/)`.

The following example shows an `xml-sign` operation configured to sign `FirstElement`:

```xml
<crypto:xml-sign
    config-ref="asymmetricConfig"
    keyId="myAsymKey"
    type="DETACHED"
    digestAlgorithm="SHA256"
    elementPath="/*[namespace-uri()='http://www.w3.org/2003/05/soap-envelope/' and local-name()='Envelope']/FirstElement"/>
```

Note that the `elementPath` expression specifies the `xmlns:soap` namespace.

## See Also

- [Cryptography Module Reference 2.2](https://docs.mulesoft.com/cryptography-module/latest/cryptography-module-reference)
