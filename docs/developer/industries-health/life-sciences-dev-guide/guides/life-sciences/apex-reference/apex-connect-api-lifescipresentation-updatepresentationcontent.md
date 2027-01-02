---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b77d666981fcc3ccdeed6fec33338586c79eec5cc9ee7d537417c865f598720e
title: updatePresentationContent(presentationContentInput)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/apex-reference/apex-connect-api-lifescipresentation-updatepresentationcontent.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/apex-connect-api-lifescipresentation-updatepresentationcontent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1666dbaa73891a133c3304b6bf4c53d200a6ed18290c2b474d770b4995bf5290
products:
  - Life Sciences
---

# `updatePresentationContent(presentationContentInput)`

Update existing presentation content with the provided metadata.

## API Version

65.0

## Requires Chatter

No

## Signature

`public static ConnectApi.GenericResponseOutputRepresentation updatePresentationContent(ConnectApi.PresentationContentInputRepresentation presentationContentInput)`

## Parameters

- _presentationContentInput_

    - : Type: [`ConnectApi.PresentationContentInputRepresentation`](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/apex-connect-api-input-presentation-content-input.md)

      Input representation that contains the metadata for the presentation content. The fileId field is not accepted in this Apex representation.

## Return Value

Type: [`ConnectApi.GenericResponseOutputRepresentation`](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/apex-connect-api-output-generic-response-output.md)

## Example


```apex
ConnectApi.PresentationContentInputRepresentation input = new ConnectApi.PresentationContentInputRepresentation();
input.contentType = 'PRESENTATION_PDF';
ConnectApi.PresentationInput presentation = new ConnectApi.PresentationInput();
presentation.name = 'Updated PDF Presentation Name';
presentation.id = 'pdf-presentation-id';
presentation.enableDoubleTapZoom = false;
presentation.enablePinchZoom = false;
presentation.playerGesture = 'TAPBOTTOM';
presentation.activationDate = Date.today().addDays(1);
presentation.deactivationDate = Date.today().addDays(400);
input.presentation = presentation;
input.pages = new List<ConnectApi.PresentationPageInput>();
ConnectApi.PresentationPageInput page1 = new ConnectApi.PresentationPageInput();
page1.pageNumber = 1;
page1.name = 'Updated PDF Page 1 Name';
page1.id = 'pdf-page-name-1';
page1.mandatory = true;
page1.contentDocumentId = '069SB0000048cPEYBZ';
page1.activationDate = Date.today().addDays(1);
page1.deactivationDate = Date.today().addDays(400);
input.pages.add(page1);
ConnectApi.PresentationPageInput page2 = new ConnectApi.PresentationPageInput();
page2.pageNumber = 2;
page2.name = 'Updated PDF Page 2 Name';
page2.id = 'pdf-page-name-2';
page2.mandatory = false;
page2.activationDate = Date.today().addDays(1);
page2.deactivationDate = Date.today().addDays(400);
input.pages.add(page2);
System.debug(ConnectApi.LifeSciPresentation.updatePresentationContent(input));
```

