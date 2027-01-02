---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3d272bbccc09c661ae5b5e154e564fdca5f265d7d209c41b56fce8781d2818ad
title: Apply Operation Examples
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/wss-module/latest/apply-wss-examples.md
canonical_url: https://docs.mulesoft.com/wss-module/latest/apply-wss-examples
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4f86dc529bee53879ca02c202c42461e6bbd80ee3cd1e47e142d965670de7577
description: MuleSoft Documentation Site
products:
  - WSS Module
release: "2.3"
latest: true
---
---
product: WSS Module
version: 2.3
is-latest-version: true
---

# Apply Operation Examples

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The `apply` operation applies WSS information to a SOAP response according to the configuration
specified in `WssOutboundConfig`.

<table><caption>Table 1. Parameters</caption> <colgroup><col> <col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>M</th><th>ES</th><th>Default Value</th><th>Type</th><th>Description</th></tr></thead><tbody><tr><td><p><code>response</code></p></td><td><p>Yes</p></td><td><p>No</p></td><td><p>-</p></td><td><p><code>TypedValue &lt;InputStream&gt;</code></p></td><td><p>SOAP response</p></td></tr><tr><td><p><code>version</code></p></td><td><p>No</p></td><td><p>Yes</p></td><td><p><code>SOAP_12</code></p></td><td><p><code>SoapVersion</code></p></td><td><p>SOAP version: <code>SOAP_11</code> or <code>SOAP_12</code></p></td></tr></tbody></table>

The output is a SOAP response that contains the header element `<wsse:Security></wsse:Security>`,
resulting from applying the outbound configuration. The operation does not return any attributes.

<table><caption>Table 2. Errors</caption> <colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Namespace</th><th>Type</th><th>Parent</th><th>Description</th></tr></thead><tbody><tr><td><p>WSS</p></td><td><p>SECURITY_APPLYING</p></td><td><p>n.a.</p></td><td><p>Thrown when failing to apply WSS in the response</p></td></tr><tr><td><p>WSS</p></td><td><p>MISSING_CERTIFICATE</p></td><td><p>n.a.</p></td><td><p>Thrown when unable to get a certificate from either the trustStore or the keystore</p></td></tr></tbody></table>

## Encrypt

> [!NOTE] Do not apply transformations to your message’s payload when performing cryptographic
> operations. Transform operations don’t exclude cryptographic signatures.

This example shows you how to apply encryption using a keystore:

Encryption Example

```XML
<wss:outbound-config name="encryption-config">
	<wss:encryption-config>
		<wss:keystore-config path="certificates/sign-keystore.jks"
password="mulepassword"
alias="muleclient"
keyPassword="mulepassword" />
	</wss:encryption-config>
</wss:outbound-config>

<flow name="OrderTshirtServiceFlow">
	<http:listener config-ref="HTTP-listener-config" path="/order" />
	<flow-ref name="OrderTshirtFlowImpl" />
	<wss:apply-wss config-ref="encryption-config" version="SOAP_12"/>
</flow>
```

## Sign

> [!NOTE] Do not apply transformations to your message’s payload when performing cryptographic
> operations. Transform operations don’t exclude cryptographic signatures.

This example shows you how to sign a SOAP response using a keystore and the `RSAwithSHA256`
algorithm:

Signature Example

```XML
<wss:outbound-config name="sign-config">
	<wss:signature-config algorithm="RSAwithSHA256" >
		<wss:keystore-config path="certificates/sign-keystore.jks"
                            	password="mulepassword"
					alias="muleclient"
       	                    keyPassword="mulepassword" />
	</wss:signature-config>
</wss:outbound-config>

<flow name="OrderTshirtServiceFlow">
	<http:listener config-ref="HTTP-listener-config" path="/order" />
	<flow-ref name="OrderTshirtFlowImpl" />
	<wss:apply-wss config-ref="sign-config" version="SOAP_12"/>
</flow>
```

## Encrypt and Sign a Certificate

> [!NOTE] Do not apply transformations to your message’s payload when performing cryptographic
> operations. Transform operations don’t exclude cryptographic signatures.

This example validates a signed request, saves the signing certificate, and uses it later in the
`apply-wss` operation to sign the response:

Request Example

```XML
<soapenv:Envelope xmlns:ser="http://service.soap.service.mule.org/" xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/">
   <soapenv:Header><wsse:Security xmlns:wsse="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-secext-1.1.xsd" xmlns:wsu="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.1.xsd"><ds:Signature Id="SIG-F8FAC4A91BEF76355615530303348205" xmlns:ds="http://www.w3.org/2000/09/xmldsig#"><ds:SignedInfo><ds:CanonicalizationMethod Algorithm="http://www.w3.org/2001/10/xml-exc-c14n#"><ec:InclusiveNamespaces PrefixList="ser soapenv" xmlns:ec="http://www.w3.org/2001/10/xml-exc-c14n#"/></ds:CanonicalizationMethod><ds:SignatureMethod Algorithm="http://www.w3.org/2000/09/xmldsig#rsa-sha1"/><ds:Reference URI="#id-F8FAC4A91BEF76355615530303348174"><ds:Transforms><ds:Transform Algorithm="http://www.w3.org/2001/10/xml-exc-c14n#"><ec:InclusiveNamespaces PrefixList="ser" xmlns:ec="http://www.w3.org/2001/10/xml-exc-c14n#"/></ds:Transform></ds:Transforms><ds:DigestMethod Algorithm="http://www.w3.org/2000/09/xmldsig#sha1"/><ds:DigestValue>yLFLEkH4/MjYbZ4viZxjou9/4os=</ds:DigestValue></ds:Reference></ds:SignedInfo><ds:SignatureValue>xxxxx+xxxxxxxxx==</ds:SignatureValue><ds:KeyInfo Id="KI-XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX"><wsse:SecurityTokenReference wsu:Id="STR-XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX"><ds:X509Data><ds:X509IssuerSerial><ds:X509IssuerName>CN=Unknown,OU=Unknown,O=Unknown,L=Unknown,ST=Unknown,C=US</ds:X509IssuerName><ds:X509SerialNumber>1545521240</ds:X509SerialNumber></ds:X509IssuerSerial></ds:X509Data></wsse:SecurityTokenReference></ds:KeyInfo></ds:Signature></wsse:Security></soapenv:Header>
   <soapenv:Body wsu:Id="id-F8FAC4A91BEF76355615530303348174" xmlns:wsu="http://docs.oasis-open.org/wss/2004/01/oasis-200401-wss-wssecurity-utility-1.1.xsd">
      <ser:echo>
         <text>test</text>
      </ser:echo>
   </soapenv:Body>
</soapenv:Envelope>
```

Encryption Example

```XML
<wss:inbound-config name="validate-signature-config">
   <wss:verify-signature-config>
       <wss:truststore-config path="certificates/verify-signature-truststore.jks"
					password="mulepassword" />
   </wss:verify-signature-config>
</wss:inbound-config>

<wss:outbound-config name="encryption-without-keystore-config">
   <wss:encryption-config />
</wss:outbound-config>

<flow name="OrderTshirtServiceFlow">
	<http:listener config-ref="HTTP-listener-config" path="/order" />
	<wss:validate-wss config-ref="validate-signature-config" version="SOAP_12" />
	<flow-ref name="OrderTshirtFlowImpl" />
	<wss:apply-wss config-ref="encryption-without-keystore-config"
					version="SOAP_12" />
</flow>
```
