---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 79b7a40f58ca3b8466fdb2f490f5392b1a37d6f76550b59152564b91168cec39
title: Create a Text-Only Email
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/creating_a_text_only_email_via_the_web_service_api.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/creating_a_text_only_email_via_the_web_service_api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 91fa46de743427a0e42aaf1dc0dcb04e1e72b3ff378ecd9e61c07b7b78ac33bf
products:
  - Marketing Cloud Engagement
---
# Create a Text-Only Email

Create a text-only classic email by using the SOAP API. A text-only email doesn’t contain any images or HTML formatting.

**note:** This example applies only to classic emails in Email Studio. It doesn’t apply to emails created using Content Builder. To manage Content Builder emails, use the [Assets endpoints in REST API](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_assets).

## Code Example

Use this sample SOAP envelope as a model to create your own text-only email.

```xml
<SOAP-ENV:Envelope
  xmlns:SOAP-ENV="http://schemas.xmlsoap.org/soap/envelope/"
  xmlns:xsd="http://www.w3.org/2001/XMLSchema"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
>
  <SOAP-ENV:Header>
    <fueloauth xmlns="http://exacttarget.com">
      YOUR_ACCESS_TOKEN_HERE
    </fueloauth>
  </SOAP-ENV:Header>
  <SOAP-ENV:Body>
    <CreateRequest xmlns="http://exacttarget.com/wsdl/partnerAPI">
      <Options/>
      <Objects xsi:type="Email">
        <ObjectID xsi:nil="true"/>
        <Name>Text Only in API</Name>
        <Description>Description</Description>
        <TextBody>
          Example body for a text-only email.
        </TextBody>
        <Subject>Example Subject</Subject>
        <EmailType>Text Only</EmailType>
        <IsHTMLPaste>True</IsHTMLPaste>
      </Objects>
    </CreateRequest>
  </SOAP-ENV:Body>
</SOAP-ENV:Envelope>
```

## Related Items

- [Assets endpoints in REST API](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_assets)
