---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5152b5b962b3f7f6552e0c59902890f764f0dc322f619eb2c2818b4176fe8df2
title: Build Extensions for Salesforce CMS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/cms/cms/guides/cms-extensions/cms-extensions-build-general.md
canonical_url: https://developer.salesforce.com/docs/platform/cms/guide/cms-extensions-build-general.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e27586b6dc90cc456a21dbe0b01dd956c9799ec75452a72cf6d6f195cd36bfa0
products:
  - Salesforce CMS
---
# Build Extensions for Salesforce CMS

Build extensions for Salesforce CMS to boost productivity for content authors, enabling them to draft, revise, or customize their content with external tools right in the editor.

You can build extensions that work with any third-party tool. This topic explains how to build an extension that integrates with the TLDR API, an external AI service, that provides a summary of existing content. This process involves developing an Apex controller with a secure callout and a Lightning web component (LWC) that uses specific metadata to target the CMS content editor UI.

You can connect this type of extension to any third-party generative AI API, such as Gemini or ChatGPT.

## Set up Named Credentials

For this extension, we use named credentials for secure external API callouts to make sure that your API key isn't exposed in code. The name of the credential in the Apex controller is `tldrthis`. For information and instructions about configuring a named credential, see [Named Credentials](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_callouts_named_credentials.htm) in the Apex Developer Guide.

## Create the Apex Controller

Create an Apex Controller to securely connect the extension to the TLDR API. Set up the callout by using the named credential. The callout abstracts the API interaction to ensure security. See [Apex Server-Side Controller Overview](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/controllers_server_apex.htm) in the Lightning Aura Components Developer Guide.

### Example Apex Controller

```java
public class TldrSummaryExtensionController {

    @AuraEnabled(cacheable=true)
    public static String getSummary(String summaryInputText, Integer minLength,
            Integer maxLength,String apiType) {
        String urlToInvoke = 'AI'.equals(apiType)?
            'v1/model/abstractive/summarize-text/':
        'v1/model/extractive/summarize-text/';

        HttpRequest req = new HttpRequest();
        // Use 'callout:aiContentService' to reference the Named Credential
        req.setEndpoint('callout:tldrthis/'+urlToInvoke);
        req.setHeader('content-type', 'application/json');
        req.setHeader('x-rapidapi-host', 'tldrthis.p.rapidapi.com');
        req.setHeader('x-rapidapi-key', '{!$Credential.Password}');
        // Get your key from TLDR API site
        req.setMethod('POST');
        // Construct the request body using the prompt and context
        JSONGenerator requestBody = JSON.createGenerator(true);
        requestBody.writeStartObject();
        requestBody.writeStringField('text', summaryInputText);
        requestBody.writeNumberField('min_length', minLength);
        requestBody.writeNumberField('max_length', maxLength);
        requestBody.writeStringField('type', contentType);
        requestBody.writeEndObject();
        req.setBody(requestBody.getAsString());

        Http http = new Http();
        HTTPResponse res = http.send(req);

        return res.getBody();
    }
}
```

## Create the Lightning Web Component (LWC)

### Create the Configuration File

To make your extension visible in the CMS content editor, set targets and targetConfigs in the extension's [configuration or .js-meta.xml file](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-meta-file.html). The primary target value is `lightning__CmsEditorExtension`, which makes the extension appear in the extensions menu in the editor.

Set the targetConfig targets to `lightning__CmsEditorExtension` and set the height and width attributes for the extension's floating panel. This table shows possible values for the height and width attributes.

#### Height and Width Attributes

| Attribute | Type   | Description                                                                                                                                                                          | Default |
| :-------- | :----- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------ |
| width     | enum   | Enter small, medium, large, or x-large. The semantic values correspond to these pixel values.<br> small \= 240 px<br> medium \= 320 px<br> large \= 400 px<br> x-large \= 640 px<br> | medium  |
| height    | number | Enter a value between 200-600 px.                                                                                                                                                    | 400 px  |

An extension with this targeting configuration is visible to all CMS content types, including marketing content types that support extensions.

#### Example Configuration File

This example shows the configuration file of a TLDR summary extension that's available to all CMS and marketing content types that support extensions. When opened, the extension appears in a 400x400 px floating panel.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <!-- The apiVersion may need to be updated for the current release -->
    <apiVersion>66.0</apiVersion>
    <isExposed>true</isExposed>
    <masterLabel>TLDR Summary Extension</masterLabel>
    <targets>
        <target>lightning__CmsEditorExtension</target>
    </targets>
    <targetConfigs>
        <targetConfig targets="lightning__CmsEditorExtension">
		<size height="400" width="large"></size>
        </targetConfig>
    </targetConfigs>
</LightningComponentBundle>
```

### Target a Specific Content Type

To make an extension available only to specific content types, such as News or Document, specify the `contentTypes` under `targetconfig` for `lightning__CmsEditorExtension`. Set the `contentType fullyQualifiedName` to the fully qualified name (FQN) of the content type that you want to target. To target multiple content types, list multiple content types under `targetconfig`. You can target both marketing and non-marketing content types.

**CMS Content Fully Qualified Names**

| Content Type | Fully Qualified Name (FQN) |
| :----------- | :------------------------- |
| Audio        | `sfdc_cms__audio`          |
| Document     | `sfdc_cms__document`       |
| Image        | `sfdc_cms__image`          |
| News         | `sfdc_cms__news`           |
| Video        | `sfdc_cms__video`          |

#### Example Configuration File for News Content

This example shows the configuration file of an extension that's available only to the News content type. When opened, the extension appears in a 400x400 px floating panel.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <!-- The apiVersion may need to be updated for the current release -->
    <apiVersion>66.0</apiVersion>
    <isExposed>true</isExposed>
    <masterLabel>TLDR Summary Extension</masterLabel>
    <targets>
        <target>lightning__CmsEditorExtension</target>
    </targets>
    <targetConfigs>
        <targetConfig targets="lightning__CmsEditorExtension">
		<size height="400" width="large"></size>
           <contentTypes>
		  <contentType fullyQualifiedName="sfdc_cms__news"></contentType>
          </contentTypes>
        </targetConfig>
    </targetConfigs>
</LightningComponentBundle>
```

### Create the HTML Template

The [HTML file](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-html-file.html) uses standard LWC markup to display the extension's user interface in the floating panel. This UI is where the content author interacts with the extension.

#### Example HTML File

In this example, the TLDR extension UI includes fields and buttons for selecting what part of the current content to summarize, setting the length of the summary, and generating the summary.

```html
<template>
  <div>
    <div>
      <div>
        <lightning-card variant="large" icon-name="utility:summary">
          <h6 slot="title"><b> TLDR this</b></h6>
        </lightning-card>
      </div>
      <h6><b>Create a summary for this Content Item</b></h6>
      <!-- Min length used as input param in TLDR Api -->
      <lightning-input
        type="number"
        label="Min Length"
        max="300"
        min="10"
        placeholder="Enter Minimum length of the output summary"
        onchange="{handleMinLengthChange}"
      >
      </lightning-input>
      <lightning-input
        type="number"
        label="Max Length"
        max="300"
        min="10"
        placeholder="Enter max length of the output summary"
        onchange="{handleMaxLengthChange}"
      >
      </lightning-input>
      <!-- Choose source field from content to pick up input data -->
      <lightning-combobox
        name="source"
        label="Choose source"
        value="{dafInputField}"
        options="{contentOptions}"
        onchange="{handleDafInputFieldChange}"
        required
      >
      </lightning-combobox>
      <!-- Choose target field from content to populate output data -->
      <lightning-combobox
        name="target"
        label="Choose target"
        value="{dafOutputField}"
        options="{contentOptions}"
        onchange="{handleDafOutputFieldChange}"
        required
      >
      </lightning-combobox>
      <!-- Choose TLDR summary API you want to use -->
      <lightning-combobox
        name="summary"
        label="Choose Summarization Type"
        value="{summaryAPIToCall}"
        placeholder="Select Summary Type"
        options="{summaryOptions}"
        onchange="{handleSummaryChange}"
        required
      ></lightning-combobox>
      <br />
      <lightning-button
        variant="brand"
        label="Create summary"
        title="Primary action"
        onclick="{createSummary}"
      ></lightning-button>
    </div>
    <br />
  </div>
</template>
```

### Create the JavaScript File

The [JavaScript](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-javascript.html) file defines the business logic of the extension and event handling. It uses the [experience/cmsEditorApi](https://developer.salesforce.com/docs/platform/lwc/guide/reference-experience-cms-editor-api.html) methods to read and write content. The JavaScript file also manages the integration with the Apex controller, which, in this case, sends the existing text to the TLDR API and gets a summary.

#### Example JavaScript File

This example shows the core logic of the TLDR extension, which gets content from the CMS content editor, creates a summary, and updates the content.

```javascript
import { LightningElement, api, wire } from "lwc";
import { getContext, getContent, updateContent } from "experience/cmsEditorApi";

import getSummary from "@salesforce/apex/TldrSummaryExtensionController.getSummary";

/**
 * This extension to get summary text using TLDR summary API.
 * Please refer https://rapidapi.com/tldrthishq-tldrthishq-default/api/tldrthis used in this example
 */
export default class TldrSummary extends LightningElement {
  // Get the content data through wire adapter using getContent API that will help in selecting the input and output field
  @wire(getContent, {})
  onContent(data) {
    this.content = data;
  }

  //Get context details to get schema details of current content type
  @wire(getContext)
  context;

  //Default paramter values for TLDR summary API
  minLength = 10;
  maxLength = 300;
  summaryAPIToCall = "AI";

  //Source field to pick up data to be summarized
  dafInputField = "";

  //Target field to populate using API
  dafOutputField = "";

  //TLDR Summary Type API value set on selection
  handleSummaryChange(event) {
    this.summaryAPIToCall = event.detail.value;
  }

  get summaryOptions() {
    return [
      {
        label: "AI (Human-like)",
        value: "AI",
      },
      {
        label: "Key sentences",
        value: "KEY_SENTENCES",
      },
    ];
  }

  handleDafOutputFieldChange(event) {
    this.dafOutputField = event.detail.value;
  }
  handleDafInputFieldChange(event) {
    this.dafInputField = event.detail.value;
  }

  // Selection box for current content Fields
  get contentOptions() {
    return this.getCurrentSchemaList();
  }

  // Get schema details or fields of current content selected
  getCurrentSchemaList() {
    let currentContentSchemaList = [];
    const schema = this.context.data.schema.schema.properties;
    for (const property in schema) {
      if (this._isTextType(schema[property].$ref)) {
        currentContentSchemaList.push({ label: schema[property].title, value: property });
      }
    }
    return currentContentSchemaList;
  }

  handleMinLengthChange(event) {
    this.minLength = event.detail.value;
  }

  handleMaxLengthChange(event) {
    this.maxLength = event.detail.value;
  }
  /**
   *
   * Create a summary text by calling tldrthis api
   */
  async createSummary() {
    if (typeof this.content.data.contentBody[this.dafOutputField] == "undefined") {
      this.generateSummarizeText();
    } else {
      if (
        confirm("Summary Target field already has some text in it. Would you like to overwrite it?")
      ) {
        this.generateSummarizeText();
      } else {
        console.log("Target data not modified");
      }
    }
  }

  // Method to pick up Source data -> Hit API and extract response -> Populate the target field
  async generateSummarizeText() {
    var sourceHtmlInput = this.content.data.contentBody[this.dafInputField];
    if (sourceHtmlInput == undefined) {
      alert("Source input empty or not saved");
      return;
    }

    // Remove any html tags that will be present in input data
    const response = await getSummary({
      summaryInputText: sourceHtmlInput.replace(/<\/?[^>]+(>|$)/g, ""),
      minLength: this.minLength,
      maxLength: this.maxLength,
      apiType: this.summaryAPIToCall,
    }).catch((err) => {
      console.error(err);
    });

    try {
      const responseJson = JSON.parse(response);
      if (responseJson?.summary) {
        /**
         *  updateContent API to update the target field within DAF
         * (selected on extension ui) with summary
         *
         */
        //deep clone the contentBody and modify the field/proeprty to push the value in the daf
        const contentBodyModify = JSON.parse(JSON.stringify(this.content.data.contentBody));
        //change the value of user changed field
        contentBodyModify[this.dafOutputField] = responseJson?.summary;
        updateContent({
          contentBody: contentBodyModify,
        }).then(() => {
          //callback after daf update
        });
      } else {
        console.log("unable to get summary", responseJson?.message);
      }
    } catch (e) {
      console.error(e);
    }
  }

  _isTextType(ref) {
    return (
      ref === "#/$defs/sfdc_cms__textType" ||
      ref === "#/$defs/sfdc_cms__richTextType" ||
      ref === "#/$defs/sfdc_cms__multilineTextType"
    );
  }
}
```

## See Also

- _Lightning Web Components Developer Guide_: [experience/cmsEditorApi](https://developer.salesforce.com/docs/platform/lwc/guide/reference-experience-cms-editor-api.html)
- _Lightning Web Components Developer Guide_: [Define a Component](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-define.html)
