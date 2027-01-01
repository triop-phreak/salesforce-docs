---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 260cdf895f667236bfbd152b9643d5489f684f023c0eb521e86f019437a9c1c8
title: Build Extensions for Marketing Content in Marketing Cloud Next
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/cms/cms/guides/cms-extensions/cms-extensions-build-marketing.md
canonical_url: https://developer.salesforce.com/docs/platform/cms/guide/cms-extensions-build-marketing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a87f717aad6c8d089f2ba4329ae4d186f3b13d0f451de07ed8973b322dc66efb
products:
  - Salesforce CMS
---
# Build Extensions for Marketing Content in Marketing Cloud Next

In Marketing Cloud Next, build extensions that are compatible with marketing content types and components to boost productivity. Marketers can use extensions to draft, revise, or customize the entire content body or individual components within a marketing asset.

You can build extensions that work with any third-party tool. This topic explains how to build an extension that integrates with an external AI service to generate or refine marketing copy. This process involves developing an Apex controller with a secure callout and a Lightning web component (LWC) that uses specific metadata to target the CMS content editor UI.

You can connect this type of extension to any third-party generative AI API, such as Gemini or ChatGPT. In this topic, the extension is connected to Gemini.

## Considerations

In the content builder, extensions work best with non-personalized content—content that doesn’t include merge fields or dynamic content variations. We recommend that content authors add merge fields or create dynamic variations after they use an extension.

Most marketing content types support extensions except for expressions and form handlers. Forms support extensions only for components within the content body, and not for fields.

**note:** In this documentation, “components” and “blocks” refer to the same concept. What are called “components” in the marketing content builder UI are “blocks” in the code.

## Set up Named Credentials

For this extension, we use named credentials for secure external API callouts to make sure that your API key isn’t exposed in code. The name of the credential in the Apex Controller is `GeminiNC`. For information and instructions about configuring a named credential, see [Named Credentials](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_callouts_named_credentials.htm) in the Apex Developer Guide.

## Create the Apex Controller

Create an Apex Controller to securely connect the extension to the Gemini API. Set up the callout by using the named credential. The callout abstracts the API interaction to ensure security. See [Apex Server-Side Controller Overview](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/controllers_server_apex.htm) in the Lightning Aura Components Developer Guide.

In the Apex controller, you can transform the generative AI output to make sure that it’s compatible with structured marketing content. For example, to build a fully styled Paragraph component with your extension, use the Apex controller to map the AI response directly into the JSON schema of a paragraph component. This allows the extension to return a complete, editable component rather than text only. For information about component JSON schemas, see [Reference: Component Properties and JSON Structures](https://developer.salesforce.com/docs/platform/cms/guide/cms-extensions-marketing-reference-components.md).

### Example Apex Controller

This sample Apex controller contains the secure callout, and it connects the extension to a generative AI service, in this case, Gemini. It can return a fully structured marketing email including a subject line, preheader, HTML, and structured components or blocks.

````java

public with sharing class EmailAIAssistant {

    // System prompt for generating email blocks in CNAVS structure format
    private static final String EMAIL_BLOCKS_SYSTEM_PROMPT =
        'You are an expert email content generator. Generate structured email blocks based on the user\'s request. ' +
        'You MUST respond with a valid JSON object containing a subjectLine and an array of blocks.\n\n' +
        'Response format:\n' +
        '{\n' +
        '  "subjectLine": "A compelling email subject line (max 60 characters)",\n' +
        '  "blocks": [ array of block objects ]\n' +
        '}\n\n' +
        'Available block types and their exact structure:\n\n' +
        ' add text color ,textDecorationLine, fontsize; and padding as required so that the email blocks look good and professional\n'+
        '1. HEADING block (for h1, h2, h3, etc.):\n' +
        '{\n' +
        '  "attributes": {\n' +
        '    "align": "left",\n' +
        '    "lightning:colorGroup": {\n' +
        '      "textColor": "add hex code for color to look good and professional"\n' +
        '    },\n' +
        '   "lightning:padding": {\n'+
        '       "bottom": {\n' +
        '           "unit": "px",\n' +
        '           "value": 16.0 \n' +
        '       },\n' +
        '       "left": {\n' +
        '           "unit": "px",\n'+
        '           "value": 16.0\n' +
        '       },\n' +
        '       "right": {\n' +
        '           "unit": "px",\n' +
        '           "value": 16.0\n' +
        '       },\n' +
        '       "top": {\n'+
        '           "unit": "px",\n' +
        '           "value": 16.0\n' +
        '       }\n' +
        '   }\n' +

        '   "lightning:typography": {\n' +
        '        "fontFamily": "{!$brand.fontFamily.arial}",\n' +
        '        "fontSize": {\n' +
        '            "unit": "px",\n' +
        '            "value": 18.0\n' +
        '        },\n' +
        '        "fontWeight": "{!$brand.fontWeight.bold}",\n' +
        '        "letterSpacing": "normal",\n' +
        '        "lineHeight": 1.5,\n' +
        '        "textDecoration": {\n' +
        '            "textDecorationLine": [\n' +
        '                "underline"\n' +
        '            ]\n' +
        '        },\n' +
        '        "textTransform": "none"\n' +
        '   }\n'+
        '    "text": "YOUR HEADING TEXT HERE"\n' +
        '  },\n' +
        '  "definition": "lightning/heading",\n' +
        '  "type": "block"\n' +
        '}\n\n' +
        '2. PARAGRAPH block:\n' +
        '{\n' +
        '  "attributes": {\n' +
        '    "align": "left",\n' +
        '    "lightning:colorGroup": {\n' +
        '      "textColor": "add hex code for color to look good and professional"\n' +
        '    },\n' +
        '   "lightning:padding": {\n'+
        '       "bottom": {\n' +
        '           "unit": "px",\n' +
        '           "value": 16.0 \n' +
        '       },\n' +
        '       "left": {\n' +
        '           "unit": "px",\n'+
        '           "value": 16.0\n' +
        '       },\n' +
        '       "right": {\n' +
        '           "unit": "px",\n' +
        '           "value": 16.0\n' +
        '       },\n' +
        '       "top": {\n'+
        '           "unit": "px",\n' +
        '           "value": 16.0\n' +
        '       }\n' +
        '   },\n' +

        '   "lightning:typography": {\n' +
        '        "fontFamily": "{!$brand.fontFamily.arial}",\n' +
        '        "fontSize": {\n' +
        '            "unit": "px",\n' +
        '            "value": 18.0\n' +
        '        },\n' +
        '        "fontWeight": "{!$brand.fontWeight.bold}",\n' +
        '        "letterSpacing": "normal",\n' +
        '        "lineHeight": 1.5,\n' +
        '        "textDecoration": {\n' +
        '            "textDecorationLine": [\n' +
        '                "underline"\n' +
        '            ]\n' +
        '        },\n' +
        '        "textTransform": "none"\n' +
        '   },\n'+
        '    "text": "YOUR PARAGRAPH TEXT HERE"\n' +
        '  },\n' +
        '  "definition": "lightning/paragraph",\n' +
        '  "type": "block"\n' +
        '}\n\n' +
'3. HTML block (lightning__html) for custom images, links, and stylized text:\n' +
    '{\n' +
    '  "type": "block",\n' +
    '  "definition": "lightning/html",\n' +
    '  "attributes": {\n' +
    '    "rawHtml": "The text body of the HTML component containing HTML code",\n' +
    '    "lightning:colorGroup": {\n' +
    '      "backgroundColor": "{!$brand.colorScheme.root}",\n' +
    '      "textColor": "{!$brand.colorScheme.contrast}",\n' +
    '      "linkColor": "{!$brand.colorScheme.primaryAccent}",\n' +
    '      "borderColor": "{!$brand.colorScheme.neutral}"\n' +
    '    },\n' +
    '    "lightning:padding": "{!$brand.spacing.none}",\n' +
    '    "lightning:margin": "{!$brand.spacing.none}",\n' +
    '    "lightning:borderRadius": "{!$brand.borderRadius.square}",\n' +
    '    "lightning:borderWidth": "{!$brand.borderWeight.none}"\n' +
    '  }\n' +
    '}\n\n' +
    'Rules:\n' +
    '1. Use "rawHtml" for the content of the HTML block. \n' +
    '2. Ensure rawHtml contains valid, email-safe HTML code (images, links, styled spans). \n' +
    '3. Keep text content engaging and professional.\n' +
    '4. IMPORTANT: Return ONLY the JSON object, no markdown code blocks, no explanations.\n\n';

    /**
     * Generate email blocks (heading, paragraph, list) using Gemini AI
     * Returns structured blocks that can be injected into CNAVS email structure
     * @param prompt - The user's prompt describing what email content to generate
     * @return String - JSON containing subjectLine and blocks array
     */
    @AuraEnabled
    public static String generateEmailBlocks(String prompt) {
        try {
            if (String.isBlank(prompt)) {
                throw new AuraHandledException('Prompt is required');
            }

            // Combine system prompt with user prompt
            String fullPrompt = EMAIL_BLOCKS_SYSTEM_PROMPT + 'User Request:\n' + prompt;

            String result = callGeminiAPI(fullPrompt, 8192);
            // Clean up any markdown code blocks if present
            return cleanHtmlResponse(result);

        } catch (Exception e) {
            System.debug('Error in generateEmailBlocks: ' + e.getMessage());
            throw new AuraHandledException('Error generating email blocks: ' + e.getMessage());
        }
    }

    /**
     * Call Gemini AI API to generate content
     * @param prompt - The prompt text to send
     * @param maxOutputTokens - Maximum number of tokens for the response
     * @return String - The generated text from Gemini AI
     */
    private static String callGeminiAPI(String prompt, Integer maxOutputTokens) {
        try {
            // Build Gemini API request structure
            Map<String, Object> geminiRequest = new Map<String, Object>{
                'contents' => new List<Object>{
                    new Map<String, Object>{
                        'parts' => new List<Object>{
                            new Map<String, Object>{
                                'text' => prompt
                            }
                        }
                    }
                },
                'generationConfig' => new Map<String, Object>{
                    'temperature' => 0.7,
                    'maxOutputTokens' => maxOutputTokens
                }
            };

            // Create HTTP request
            HttpRequest req = new HttpRequest();
            req.setEndpoint('callout:GeminiNC');
            req.setHeader('Content-Type', 'application/json');
            req.setMethod('POST');
            // Increase timeout to 60 or 120 seconds
            req.setTimeout(120000);

            // Set request body
            String requestBody = JSON.serialize(geminiRequest);
            req.setBody(requestBody);

            System.debug('Gemini API Request Body: ' + requestBody);

            // Make the callout
            Http http = new Http();
            HttpResponse res = http.send(req);

            System.debug('Response Status Code: ' + res.getStatusCode());
            System.debug('Response Body: ' + res.getBody());

            // Handle response
            Integer statusCode = res.getStatusCode();

            if (statusCode == 200) {
                return parseGeminiResponse(res.getBody());
            } else if (statusCode == 429) {
                // Rate limit exceeded - parse error for details
                String errorMessage = parseErrorResponse(res.getBody());
                throw new CalloutException('Rate limit exceeded. ' + errorMessage + ' Please wait a moment and try again.');
            } else if (statusCode == 400) {
                String errorMessage = parseErrorResponse(res.getBody());
                throw new CalloutException('Bad request: ' + errorMessage);
            } else if (statusCode == 401 || statusCode == 403) {
                throw new CalloutException('Authentication failed. Please check your Gemini API key configuration.');
            } else {
                String errorMessage = parseErrorResponse(res.getBody());
                throw new CalloutException('API error (Status ' + statusCode + '): ' + errorMessage);
            }

        } catch (Exception e) {
            System.debug('Error calling Gemini API: ' + e.getMessage());
            throw new CalloutException('Gemini API Error: ' + e.getMessage());
        }
    }

    /**
     * Parse the Gemini API response and extract the generated text
     * Expected response structure:
     * {
     *   "candidates": [{
     *     "content": {
     *       "parts": [{ "text": "generated text" }]
     *     }
     *   }]
     * }
     * @param responseBody - The raw JSON response from Gemini API
     * @return String - The extracted generated text
     */
    private static String parseGeminiResponse(String responseBody) {
        Map<String, Object> responseMap = (Map<String, Object>) JSON.deserializeUntyped(responseBody);

        if (responseMap.containsKey('candidates')) {
            List<Object> candidates = (List<Object>) responseMap.get('candidates');

            if (candidates != null && !candidates.isEmpty()) {
                Map<String, Object> firstCandidate = (Map<String, Object>) candidates[0];

                if (firstCandidate.containsKey('content')) {
                    Map<String, Object> content = (Map<String, Object>) firstCandidate.get('content');

                    if (content.containsKey('parts')) {
                        List<Object> parts = (List<Object>) content.get('parts');

                        if (parts != null && !parts.isEmpty()) {
                            Map<String, Object> firstPart = (Map<String, Object>) parts[0];

                            if (firstPart.containsKey('text')) {
                                String generatedText = (String) firstPart.get('text');
                                System.debug('Successfully extracted text from Gemini response');
                                return generatedText;
                            }
                        }
                    }
                }
            }
        }

        throw new CalloutException('Unable to extract text from Gemini response. Unexpected structure.');
    }

    /**
     * Clean up the response by removing markdown code blocks if present
     * @param response - The raw response text
     * @return String - Cleaned content
     */
    private static String cleanHtmlResponse(String response) {
        if (String.isBlank(response)) {
            return response;
        }

        String cleaned = response.trim();

        // Remove markdown code blocks (```json ... ```, ```html ... ```, or ``` ... ```)
        if (cleaned.startsWith('```json')) {
            cleaned = cleaned.removeStart('```json').trim();
        } else if (cleaned.startsWith('```html')) {
            cleaned = cleaned.removeStart('```html').trim();
        } else if (cleaned.startsWith('```')) {
            cleaned = cleaned.removeStart('```').trim();
        }

        // Also handle case where just "json" prefix exists (without backticks)
        if (cleaned.startsWith('json\n')) {
            cleaned = cleaned.removeStart('json').trim();
        }

        if (cleaned.endsWith('```')) {
            cleaned = cleaned.removeEnd('```').trim();
        }

        return cleaned;
    }

    /**
     * Parse error response from Gemini API
     * Expected error structure:
     * {
     *   "error": {
     *     "code": 429,
     *     "message": "Resource has been exhausted...",
     *     "status": "RESOURCE_EXHAUSTED"
     *   }
     * }
     * @param responseBody - The raw JSON error response
     * @return String - The extracted error message
     */
    private static String parseErrorResponse(String responseBody) {
        try {
            Map<String, Object> responseMap = (Map<String, Object>) JSON.deserializeUntyped(responseBody);

            if (responseMap.containsKey('error')) {
                Map<String, Object> errorObj = (Map<String, Object>) responseMap.get('error');

                if (errorObj.containsKey('message')) {
                    return (String) errorObj.get('message');
                }

                if (errorObj.containsKey('status')) {
                    return (String) errorObj.get('status');
                }
            }

            return responseBody;
        } catch (Exception ex) {
            return responseBody;
        }
    }
}
````

## Create the Lightning Web Component (LWC)

### Create the Configuration File

To make your extension visible in the marketing content builder, set targets and targetConfigs in the extension’s [configuration or .js-meta.xml file](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-meta-file.html). The primary target is `lightning__CmsEditorExtension`, which makes the extension appear in the extensions menu in the CMS content builder.

Set the targetConfig to `lightning__CmsEditorExtension` and set the height and width attributes for the extension’s floating panel. This table shows possible values for the height and width attributes.

**Height and Width Attributes**

| Attribute | Type   | Description                                                                                                                                                                      | Default Value |
| :-------- | :----- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------ |
| width     | enum   | Enter small, medium, large, or x-large. The semantic values correspond to these pixel values.<br> small \= 240 px<br> medium \= 320 px<br> large \= 400 px<br> x-large \= 640 px | medium        |
| height    | number | Enter a value between 200 px and 600 px.                                                                                                                                         | 400 px        |

An extension with this target configuration is visible to all CMS and marketing content types that support extensions. For a basic code sample, see [Build Extensions for Salesforce CMS](https://developer.salesforce.com/docs/platform/cms/guide/cms-extensions-build-general.md).

To make your extension available only to a specific marketing content type, such as an email or landing page, specify the `contentTypes` under `targetconfig` for `lightning__CmsEditorExtension`. This allows your extension to interact with the entire canvas and any other properties of the content type that you’re targeting, such as an email’s subject line and preheader. Set the `contentType fullyQualifiedName` to the fully qualified name (FQN) of the content type that you want to target. To target multiple content types, list multiple content types under `targetconfig`. You can target both marketing and non-marketing content types.

**Marketing Content Fully Qualified Names**

This table contains the FQNs of only the marketing content types that support extensions.

| Content Type                | Fully Qualified Name (FQN)      |
| :-------------------------- | :------------------------------ |
| Audio                       | `sfdc_cms__audio`               |
| Brand                       | `sfdc_cms__brand`               |
| Content Block: Email        | `sfdc_cms__emailFragment`       |
| Content Block: Landing Page | `sfdc_cms__webFragment`         |
| Document                    | `sfdc_cms__document`            |
| Email                       | `sfdc_cms__email`               |
| Email Template              | `sfdc_cms__emailTemplate`       |
| Form                        | `sfdc_cms__form`                |
| Image                       | `sfdc_cms__image`               |
| In-App Message              | `sfdc_cms__inApp`               |
| Landing Page                | `sfdc_cms__landingPage`         |
| Landing Page Template       | `sfdc_cms__landingPageTemplate` |
| SMS Message                 | `sfdc_cms__sms`                 |
| Tracked Link                | `sfdc_cms__trackedLink`         |
| WhatsApp Session            | `sfdc_cms__whatsappSession`     |
| Video                       | `sfdc_cms__video`               |

#### Example Configuration File

This example shows the configuration file of a generative AI extension that’s available only to email content. When opened, the extension appears in a 640x600 px floating panel within the email builder.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiVersion>66.0</apiVersion>
    <isExposed>true</isExposed>
    <masterLabel>Email AI Assistant</masterLabel>
    <description>Generate structured email blocks (h1, paragraph, ul/li) using Gemini AI that can be injected to the canvas.</description>
    <targets>
        <target>lightning__CmsEditorExtension</target>
    </targets>
    <targetConfigs>
        <targetConfig targets="lightning__CmsEditorExtension">
            <size width="x-large" height="600"></size>
            <contentTypes>
                <contentType fullyQualifiedName="sfdc_cms__email">
                </contentType>
            </contentTypes>
        </targetConfig>
    </targetConfigs>
</LightningComponentBundle>
```

#### Targeting a Specific Component

To make your extension available only to a specific component, specify the `blockTypes` under `targetconfig` for `lightning__CmsEditorExtension`. To make an extension available to all supported component types, don’t target the extension to any specific components.

To target the extension to a component type, set the `blockType fullyQualifiedName` to the fully qualified name (FQN) of the component you want to target. For example, to target the AI content generator to a paragraph component, set the `blockType fullyQualifiedName` to `lightning__paragraph`. To target multiple component types, list multiple components under the `targetconfig` or, if you’re also targeting a specific content type, list the components under the content type.

**note:** Not all components are available in all content types. If you target the extension to both a component type and a content type, make sure that the component is available in the specified content type. For example, you can’t target a paragraph component in an image content type.

If you specify a component type, but not a content type, your extension is available to the component in all content types that support it. For example, if you target a heading component without specifying any content types, your extension is available to heading components in emails, landing pages, content blocks, templates, and forms.

**Fully Qualified Names of Components in Marketing Content**

This table contains the FQNs only of the component types that support extensions.

| Component | Fully Qualified Name (FQN) |
| :-------- | :------------------------- |
| Heading   | `lightning__heading`       |
| HTML      | `lightning__html`          |
| Image     | `lightning__image`         |
| List      | `lightning__list`          |
| Paragraph | `lightning__paragraph`     |
| Button    | `lightning__button`        |
| Divider   | `lightning__divider`       |
| Section   | `lightning__section`       |
| Column    | `lightning__column`        |

#### Example Configuration File

This example shows the configuration file of a generative AI extension that’s available only to paragraph components in the email and landing page content types.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiVersion>66.0</apiVersion>
    <isExposed>true</isExposed>
    <masterLabel>Email AI Assistant</masterLabel>
    <targets>
        <target>lightning__CmsEditorExtension</target>
    </targets>
    <targetConfigs>
        <targetConfig targets="lightning__CmsEditorExtension">
		<size height="400" width="large"></size>
           <contentTypes>
		  <contentType fullyQualifiedName="sfdc_cms__email">
                   <blockTypes>
                        <blockType fullyQualifiedName="lightning__paragraph"></blockType>
                   </blockTypes>
             </contentType>
		  <contentType fullyQualifiedName="sfdc_cms__landingPage">
                   <blockTypes>
                        <blockType fullyQualifiedName="lightning__paragraph"></blockType>
                   </blockTypes>
             </contentType>
          </contentTypes>
        </targetConfig>
    </targetConfigs>
</LightningComponentBundle>
```

### Create the HTML File

The [HTML file](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-html-file.html) uses standard LWC markup to display the extension’s user interface (UI) in the floating panel. This UI is where the marketer interacts with the extension to generate content.

#### Example HTML File

In this sample, the Email AI Assistant extension UI includes an input area for an AI prompt, a button to generate content, a loading spinner, interactive controls, and two displays of the AI output.

```html
<template>
  <div class="slds-card">
    <div class="slds-form">
      <div class="header-section">
        <h2 class="slds-text-heading_medium">Email AI Assistant</h2>
        <span class="gemini-badge">Powered by Google</span>
      </div>

      <p class="description">
        Generate structured email blocks (headings, paragraphs, lists) using AI.
      </p>

      <!-- Prompt input -->
      <div class="slds-m-top_medium">
        <div class="section-label slds-m-bottom_x-small">Your Prompt</div>
        <lightning-textarea
          name="promptInput"
          label=""
          value="{promptText}"
          placeholder="Describe the email content you want. E.g., 'Create a welcome email with a heading, introduction paragraph, and a list of 3 key features.'"
          max-length="2000"
          onchange="{handlePromptChange}"
        >
        </lightning-textarea>
      </div>

      <!-- Generate button -->
      <div class="slds-m-top_medium slds-align_absolute-center">
        <lightning-button
          variant="brand"
          label="Generate Email"
          icon-name="utility:sparkles"
          onclick="{handleGenerate}"
          disabled="{isGenerateDisabled}"
        >
        </lightning-button>
      </div>

      <!-- Loading spinner -->
      <template lwc:if="{isLoading}">
        <div class="slds-m-top_medium slds-align_absolute-center">
          <lightning-spinner
            alternative-text="Generating email..."
            size="medium"
          ></lightning-spinner>
        </div>
      </template>

      <!-- Generated content container -->
      <template lwc:if="{hasGeneratedContent}">
        <!-- Subject Line -->
        <div class="email-field slds-m-top_medium">
          <div class="section-label">Subject Line</div>
          <div class="field-value">{subjectLine}</div>
        </div>

        <!-- Email Blocks -->
        <div class="content-container slds-m-top_medium">
          <div class="content-header">
            <div class="section-label">Email Content</div>
            <lightning-button
              variant="base"
              label="{previewButtonLabel}"
              icon-name="{previewButtonIcon}"
              onclick="{handleTogglePreview}"
            >
            </lightning-button>
          </div>

          <!-- Preview mode -->
          <template lwc:if="{showPreview}">
            <div class="preview-area">
              <template for:each="{previewBlocks}" for:item="block">
                <div key="{block.key}" class="preview-block">
                  <template lwc:if="{block.isHeading}">
                    <div class="preview-heading">{block.text}</div>
                  </template>
                  <template lwc:if="{block.isParagraph}">
                    <div class="preview-paragraph">{block.text}</div>
                  </template>
                  <template lwc:if="{block.isList}">
                    <ul class="preview-list">
                      <template for:each="{block.items}" for:item="item">
                        <li key="{item.key}">{item.text}</li>
                      </template>
                    </ul>
                  </template>
                </div>
              </template>
            </div>
          </template>

          <!-- JSON mode -->
          <template lwc:else>
            <div class="code-area">
              <pre>{generatedBlocksJson}</pre>
            </div>
          </template>
        </div>

        <!-- Action buttons -->
        <div class="slds-m-top_medium button-group">
          <lightning-button
            label="Try again"
            icon-name="utility:refresh"
            onclick="{handleTryAgain}"
            class="slds-m-right_small"
          >
          </lightning-button>
          <lightning-button
            variant="brand"
            label="Place on Canvas"
            icon-name="utility:check"
            onclick="{handleReplace}"
            disabled="{isReplaceDisabled}"
          >
          </lightning-button>
        </div>
      </template>
    </div>
  </div>
</template>
```

### Create the CSS File

The [CSS file](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-css-file.html) is optional. Lightning web components automatically inherit Salesforce Lightning Design System (SLDS) styles, but you can use a CSS file if you want custom styling within your extension.

#### Example

Here’s an example CSS file for the Email AI Assistant extension.

```css
.slds-card {
  padding: 1rem;
  background: linear-gradient(135deg, #f8f9fa 0%, #e8f0fe 100%);
  border-radius: 0.5rem;
}

.header-section {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.5rem;
}

.slds-text-heading_medium {
  font-size: 1.25rem;
  font-weight: 700;
  color: #1a73e8;
  margin: 0;
}

.gemini-badge {
  font-size: 0.7rem;
  font-weight: 500;
  color: #5f6368;
  background: linear-gradient(90deg, #4285f4, #ea4335, #fbbc04, #34a853);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  padding: 0.25rem 0.5rem;
  border: 1px solid #dadce0;
  border-radius: 1rem;
}

.description {
  font-size: 0.85rem;
  color: #5f6368;
  margin: 0.5rem 0 0 0;
}

.section-label {
  font-size: 0.75rem;
  font-weight: 600;
  color: #1a73e8;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 0.5rem;
}

.email-field {
  border: 1px solid #dadce0;
  border-radius: 0.5rem;
  padding: 0.75rem;
  background-color: #ffffff;
}

.email-field .section-label {
  margin-bottom: 0.25rem;
}

.field-value {
  font-size: 0.9rem;
  color: #3c4043;
  line-height: 1.4;
}

.content-container {
  border: 1px solid #1a73e8;
  border-radius: 0.5rem;
  padding: 1rem;
  background-color: #ffffff;
  box-shadow: 0 2px 8px rgba(26, 115, 232, 0.15);
}

.content-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.75rem;
}

.content-header .section-label {
  margin-bottom: 0;
}

.preview-area {
  font-size: 0.875rem;
  line-height: 1.6;
  color: #3c4043;
  max-height: 300px;
  overflow-y: auto;
  padding: 0.75rem;
  background-color: #fafafa;
  border: 1px solid #e0e0e0;
  border-radius: 0.25rem;
}

.preview-block {
  margin-bottom: 0.75rem;
}

.preview-block:last-child {
  margin-bottom: 0;
}

.preview-heading {
  font-size: 1.25rem;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 0.5rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid #1a73e8;
}

.preview-paragraph {
  font-size: 0.9rem;
  color: #3c4043;
  line-height: 1.6;
}

.preview-list {
  margin: 0;
  padding-left: 1.5rem;
}

.preview-list li {
  font-size: 0.9rem;
  color: #3c4043;
  line-height: 1.8;
  margin-bottom: 0.25rem;
}

.preview-list li:last-child {
  margin-bottom: 0;
}

.code-area {
  max-height: 300px;
  overflow: auto;
  background-color: #1e1e1e;
  border-radius: 0.25rem;
  padding: 0.75rem;
}

.code-area pre {
  margin: 0;
  font-family: "Monaco", "Menlo", "Ubuntu Mono", monospace;
  font-size: 0.75rem;
  line-height: 1.5;
  color: #d4d4d4;
  white-space: pre-wrap;
  word-wrap: break-word;
}

.button-group {
  display: flex;
  justify-content: center;
  gap: 0.5rem;
}

/* Style the textarea for better UX */
lightning-textarea {
  --slds-c-textarea-sizing-min-height: 100px;
}
```

### Create the JavaScript File



The [JavaScript](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-javascript.html) file defines the business logic of the extension and event handling. It can use [experience/cmsEditorApi](https://developer.salesforce.com/docs/platform/lwc/guide/reference-experience-cms-editor-api.html) methods to read and write content in an entire marketing asset, or it can use experience/blockBuilderApi methods to read and write content within a selected component on the canvas.

The JavaScript file also manages the integration with the Apex controller to send the user’s prompt to the generative AI model and maps the resulting data into a format compatible with marketing content.

#### Example JavaScript File

This is a sample JavaScript of the Email AI Assistant extension. It integrates with [experience/cmsEditorApi](https://developer.salesforce.com/docs/platform/lwc/guide/reference-experience-cms-editor-api.html) methods and methods from the Apex controller. It takes the user input from the extension UI, sends it to the generative AI model, and programmatically updates the email to insert styled components onto the email canvas.

This sample also includes code that manages the state of the extension by using the `actionstart` and `actiondone` standard Salesforce CMS events. These events are useful to make sure that marketers don’t accidentally exit the extension before they’re finished using it.

For an example of JavaScript that integrates with experience/blockBuilderApi methods to edit content within components, see [Sample Marketing Extension: Tone Checker](https://developer.salesforce.com/docs/platform/cms/guide/cms-extensions-marketing-tone-checker.md).

```javascript
import { LightningElement, wire } from "lwc";
import { getContent, updateContent } from "experience/cmsEditorApi";
import generateEmailBlocks from "@salesforce/apex/EmailAIAssistant.generateEmailBlocks";

/**
 * Editor Extension component that generates email block tree using Gemini AI
 * Generates h1, paragraph, ul/li blocks that can be injected to the canvas
 */
export default class EmailAIAssistant extends LightningElement {
  contentBody = {};
  rootBlockId;
  sectionId;
  columnId;

  @wire(getContent, {})
  onContent({ data }) {
    if (data) {
      console.log("Content Data", data);
      this.contentBody = data.contentBody;
      const rootBlock = data.contentBody["sfdc_cms:block"];
      this.rootBlockId = rootBlock.id;

      // Extract section and column IDs for block injection
      if (rootBlock.children && rootBlock.children.length > 0) {
        const section = rootBlock.children[0];
        this.sectionId = section.id;
        if (section.children && section.children.length > 0) {
          this.columnId = section.children[0].id;
        }
      }
    }
  }

  promptText = "";
  generatedBlocks = null;
  generatedBlocksJson = "";
  subjectLine = "";
  isLoading;
  showPreview;

  get isGenerateDisabled() {
    return !this.promptText || this.promptText.trim() === "" || this.isLoading;
  }

  get isReplaceDisabled() {
    return !this.generatedBlocks || this.isLoading;
  }

  get hasGeneratedContent() {
    return this.generatedBlocks !== null;
  }

  get previewButtonLabel() {
    return this.showPreview ? "Show JSON" : "Show Preview";
  }

  get previewButtonIcon() {
    return this.showPreview ? "utility:code" : "utility:preview";
  }

  get previewBlocks() {
    if (!this.generatedBlocks) return [];
    return this.generatedBlocks.map((block, index) => this.mapBlockToPreview(block, index));
  }

  mapBlockToPreview(block, index) {
    const baseKey = `block-${index}`;

    if (block.definition === "lightning/heading") {
      return {
        key: baseKey,
        isHeading: true,
        text: block.attributes.text || "",
        level: block.attributes.level || 1,
      };
    } else if (block.definition === "lightning/paragraph") {
      return {
        key: baseKey,
        isParagraph: true,
        text: block.attributes.text || "",
      };
    } else if (block.definition === "lightning/list") {
      return {
        key: baseKey,
        isList: true,
        items: (block.attributes.items || []).map((item, i) => ({
          key: `${baseKey}-item-${i}`,
          text: item,
        })),
      };
    }
    return { key: baseKey };
  }

  handlePromptChange(event) {
    this.promptText = event.target.value;
  }

  handleGenerate() {
    this.generateContent();
  }

  handleTryAgain() {
    this.generateContent();
  }

  handleTogglePreview() {
    this.showPreview = !this.showPreview;
  }

  handleReplace() {
    let _contentBody = JSON.parse(JSON.stringify(this.contentBody));

    // Get the column where we'll inject the blocks
    const rootBlock = _contentBody["sfdc_cms:block"];
    if (rootBlock.children && rootBlock.children.length > 0) {
      const section = rootBlock.children[0];
      if (section.children && section.children.length > 0) {
        const column = section.children[0];
        // Replace existing children with generated blocks
        column.children = this.generatedBlocks; //this.generatedBlocksJson;
      }
    }
    _contentBody["subjectLine"] = this.subjectLine;
    updateContent({
      contentBody: _contentBody,
    })
      .then(() => {
        console.log("Email blocks injected successfully");
        // It is safe to exit the extension now, hence dispatch the actiondone event
        this.dispatchEvent(
          new CustomEvent("actiondone", {
            detail: { closeExtension: true },
          }),
        );
      })
      .catch((error) => {
        console.error("Error updating content:", error);
      });
  }

  async generateContent() {
    if (!this.promptText || this.promptText.trim() === "") {
      return;
    }

    this.isLoading = true;
    this.generatedBlocks = null;
    this.generatedBlocksJson = "";
    this.subjectLine = "";
    this.showPreview = true;

    try {
      // Call Apex method to generate email blocks
      const generatedContent = await generateEmailBlocks({
        prompt: this.promptText,
      });

      // Parse the JSON response
      const parsedContent = JSON.parse(generatedContent);
      this.subjectLine = parsedContent.subjectLine || "";
      this.generatedBlocks = parsedContent.blocks || [];
      this.generatedBlocksJson = JSON.stringify(this.generatedBlocks, null, 2);

      console.log("Email blocks generated successfully");
    } catch (error) {
      console.error("Error generating email blocks:", error.message);
      this.generatedBlocks = null;
      this.generatedBlocksJson = "";
      this.subjectLine = "";
    } finally {
      this.isLoading = false;
      // The user has made changes that are not yet saved or finalized.
      // Send actionstart event to prevent accidental loss of in-progress work
      this.dispatchEvent(new CustomEvent("actionstart"));
    }
  }
}
```

## See Also

- _Lightning Web Components Developer Guide_: [experience/cmsEditorApi](https://developer.salesforce.com/docs/platform/lwc/guide/reference-experience-cms-editor-api.html)
- _Lightning Web Components Developer Guide_: [Define a Component](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-define.html)
