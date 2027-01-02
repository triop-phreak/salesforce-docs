---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 195bdefa0413fc3b54be0b4aab0f73b43a58a4050470d8b3a22fcb0ded10b4bf
title: Copy an Image from a Website into the Portfolio
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/copying_an_image_from_a_website_into_the_portfolio.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/copying_an_image_from_a_website_into_the_portfolio.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 43d5791483575350d59881fa658d50cc9e685a7df0dcc75b67203b7ca68d0fd2
products:
  - Marketing Cloud Engagement
---
# Copy an Image from a Website into the Portfolio

Read an image or document directly from a public website into a Portfolio directory, and then use the image in your emails or landing pages. Items aren’t uploaded to the CDN until the IsUploaded property is True. Be sure to transfer only those images that you have explicit permission to use in your emails or landing pages.

**note:** This example adds an image or document to a classic content portfolio.

Marketing Cloud Engagement now uses Content Builder to manage content. To interact with Content Builder programmatically, use the [Asset endpoints in the REST API](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_assets).

## Sample SOAP Envelope

Use this code example to construct your own request.

```xml
<SOAP-ENV:Envelope
  xmlns:SOAP-ENV="http://schemas.xmlsoap.org/soap/envelope/"
  xmlns:xsd="http://www.w3.org/2001/XMLSchema"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <SOAP-ENV:Header/>
  <SOAP-ENV:Body>
    <CreateRequest xmlns="http://exacttarget.com/wsdl/partnerAPI">
      <Options/>
      <ns1:Objects xsi:type="ns1:Portfolio"
        xmlns:ns1="http://exacttarget.com/wsdl/partnerAPI">
        <ns1:PartnerKey xsi:nil="true"/>
        <ns1:ModifiedDate xsi:nil="true"/>
        <ns1:ObjectID xsi:nil="true"/>
        <ns1:CustomerKey/>
        <ns1:Source>
          <ns1:PartnerKey xsi:nil="true"/>
          <ns1:ModifiedDate xsi:nil="true"/>
          <ns1:ObjectID xsi:nil="true"/>
          <ns1:URN>
            http://email.exacttarget.com/ETWeb/images/exactTargetLogo.jpg
          </ns1:URN>
        </ns1:Source>
        <ns1:FileName>exactTargetLogo.jpg</ns1:FileName>
      </ns1:Objects>
    </CreateRequest>
  </SOAP-ENV:Body>
</SOAP-ENV:Envelope>
```

## Related Items

- [Asset endpoints in the REST API](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_assets)
