---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f1954378809344b73bccf74d242e758e0c2f2c7a45133ca5d148c6f5654208f8
title: ConversationMessageDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-conversationmessagedefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-conversationmessagedefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b071ff7218ea9c1467c76c4117edc51fb2e5879c4c9310d15bd0ca7c8cddd9a1
products:
  - Salesforce Platform
---

# ConversationMessageDefinition

Represents a messaging component in an Enhanced Messaging channel or Messaging for In-App and Web session.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

`ConversationMessageDefinition` components have the suffix `.conversationMessageDefinition` and are stored in the `conversationMessageDefinitions` folder.

## Version

`ConversationMessageDefinition` is supported for use in enhanced Messaging channels and Messaging for In-App and Web, and is available in API version 59.0 and later.

## Fields

### constants

- **Type:** [ConversationMessageConstant[]](#conversationmessageconstant-type)
- **Required:** No
- **Description:** An array of constants that defines the messaging components. Constants support multiple data types, including text, URL, and image.

### contentCategory

- **Type:** ConversationMessageContentCategory (enumeration of type string)
- **Required:** No
- **Description:** Specifies the business intent of the Conversation Message Definition.
- **Possible values:**
  - **AccountUpdate**
  - **Authentication**
  - **Feedback**
  - **OrderUpdate**
  - **PromotionalOutreach**
  - **Reminder**
  - **Response**

### description

- **Type:** string
- **Required:** No
- **Description:** The description of the conversation message definition.

### label

- **Type:** string
- **Required:** Yes
- **Description:** A user-friendly name for `ConversationMessageDefinition`, which is defined when`ConversationMessageDefinition` is created.

### language

- **Type:** string
- **Required:** No
- **Description:** The language of the conversation message definition.

### messageHandlers

- **Type:** [ConversationMessageHandler[]](#conversationmessagehandler-type)
- **Required:** No
- **Description:** An array of message handlers.

### messageLayouts

- **Type:** [ConversationMessageLayout[]](#conversationmessagelayout-type)
- **Required:** No
- **Description:** An array of message layouts.

### optionsParameter

- **Type:** [ConversationMessageOptionsParameter](#conversationmessageoptionsparameter-type)
- **Required:** No
- **Description:** An array of options parameter of the `ConversationMessageDefinition`.

### parameters

- **Type:** [ConversationMessageParameter[]](#conversationmessageparameter-type)
- **Required:** No
- **Description:** An array of parameters.

### type

- **Type:** ConversationMessageDefinitionType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The type of the conversation message definition.
- **Possible values:**
  - **Action**
  - **ApexForm**
  - **AuthenticationRequest**
  - **AutoResponse**
  - **GuidedActions** — Available in API version 68.0 and later.
  - **Link**
  - **Notification**
  - **PaymentRequest**
  - **Picklist**
  - **RecordPicker**
  - **RecordView**
  - **TimePicker**

## ConversationMessageConstant Type

Represents a constant value on the messaging component. When a messaging component is created in the UI, the text and images entered during creation are saved as standard constants. Custom constants can also be added.

### Fields

#### compositeValues

- **Type:** [ConversationMessageConstantCompositeValue[]](#conversationmessageconstantcompositevalue-type)
- **Required:** No
- **Description:** An array of composite values of `ConversationMessageConstant`.

#### constantType

- **Type:** ConversationMessageConstantType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The conversation message constant type.
- **Possible values:**
  - **Custom**
  - **Image**
  - **Options**
  - **SubTitle**
  - **Title**
  - **Url**

#### label

- **Type:** string
- **Required:** No
- **Description:** The UI label of the conversation message constant.

#### name

- **Type:** string
- **Required:** No
- **Description:** The name of the conversation message constant.

#### primitiveValues

- **Type:** [ConversationMessageConstantPrimitiveValue[]](#conversationmessageconstantprimitivevalue-type)
- **Required:** No
- **Description:** An array of primitive values of `ConversationMessageConstant`.

#### valueType

- **Type:** ConversationMessageValueType (enumeration of type string)
- **Required:** No
- **Description:** The type of the conversation message constant value.
- **Possible values:**
  - **Boolean**
  - **Date**
  - **DateTime**
  - **Double**
  - **ImageId**
  - **Integer**
  - **RecordId**
  - **Text**
  - **Url**
  - **VideoId** — Available in API version 68.0 and later.

## ConversationMessageConstantCompositeValue Type

Represents the composite values of the [ConversationMessageConstant](#conversationmessageconstant-type).

### Fields

#### constantItems

- **Type:** [ConversationMessageConstant[]](#conversationmessageconstant-type)
- **Required:** No
- **Description:** An array of constant items.

#### identifier

- **Type:** string
- **Required:** Yes
- **Description:** Required. The client identifier.

## ConversationMessageConstantPrimitiveValue Type

Represents the primitive values of the [ConversationMessageConstant](#conversationmessageconstant-type).

### Fields

#### contentAssetName

- **Type:** string
- **Required:** No
- **Description:** Represents the value for type = ImageAsset

#### textValue

- **Type:** string
- **Required:** No
- **Description:** Represents the value for type = Text

#### type

- **Type:** ConversationMessageConstantValueType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The type of the conversation message constant primitive value.
- **Possible values:**
  - **FileAsset**
  - **ImageAsset**
  - **Text**
  - **Url**

#### urlValue

- **Type:** string
- **Required:** No
- **Description:** Represents the value for type = Url

## ConversationMessageHandler Type

Represents the conversation message handler.

### Fields

#### activeRequestDurationMinutes

- **Type:** int
- **Required:** Yes
- **Description:** Required. The duration of an active request in minutes.

#### handlerName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the message handler.

#### handlerType

- **Type:** ConversationMessageHandlerType (enumeration of type string)
- **Required:** Yes
- **Introduced:** API version 65.0
- **Description:** Required. The type of message handler.
- **Possible values:**
  - **ApexFormProvider** — . Available in API version 65.0 and later.
  - **AuthProvider**
  - **PaymentProvider**
  - **QuickAction**
  - **Survey** — . Available in API version 65.0 and later.

## ConversationMessageLayout Type

Represents the conversation message layout.

### Fields

#### externalTemplates

- **Type:** [ConvMsgExternalTemplateVersion[]](#convmsgexternaltemplateversion-type)
- **Required:** No
- **Description:** The external template version of the `ConversationMessageLayout`.

#### formatType

- **Type:** ConversationMessageFormatType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The format type of the conversation message layout.
- **Possible values:**
  - **Application**
  - **BusinessUpdate** — Available in API version 68.0 and later.
  - **Buttons**
  - **Carousel**
  - **EncryptedOAuthToken**
  - **ExternalTemplate**
  - **Flow**
  - **Inputs**
  - **ListPicker**
  - **Media**
  - **Payment**
  - **QuickReplies**
  - **RichLink**
  - **Suggestions** — Available in API version 68.0 and later.
  - **Text**
  - **TimePicker**
  - **WebView**

#### layoutItems

- **Type:** [ConversationMessageLayoutItem[]](#conversationmessagelayoutitem-type)
- **Required:** No
- **Description:** An array of layout items.

#### layoutVariant

- **Type:** ConversationMessageLayoutVariant (enumeration of type string)
- **Required:** Yes

#### messageType

- **Type:** ConversationMessageType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The conversation message type.
- **Possible values:**
  - **AuthenticationRequest**
  - **Choices**
  - **Form**
  - **PaymentRequest**
  - **StaticContent**

## ConversationMessageLayoutCompositeValue Type

Represents the composite value of the [ConversationMessageLayoutItem](#conversationmessagelayoutitem-type).

### Fields

#### compositeTypeName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the conversation message layout composite value type.

#### layoutItems

- **Type:** [ConversationMessageLayoutItem[]](#conversationmessagelayoutitem-type)
- **Required:** No
- **Description:** An array of layout items.

#### valueSourceReference

- **Type:** string
- **Required:** No
- **Description:** The source of the conversation message layout composite value.

## ConversationMessageLayoutItem Type

Represents the conversation message layout item.

### Fields

#### collectionType

- **Type:** ConversationMessageCollectionType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The type of conversation message collection.
- **Possible values:**
  - **DynamicList**
  - **None**
  - **StaticList**

#### compositeValues

- **Type:** [ConversationMessageLayoutCompositeValue[]](#conversationmessagelayoutcompositevalue-type)
- **Required:** No
- **Description:** An array of composite values of the `ConversationMessageLayoutItem`.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** The name of the conversation message layout item.

#### primitiveValues

- **Type:** [ConversationMessageLayoutPrimitiveValue[]](#conversationmessagelayoutprimitivevalue-type)
- **Required:** No
- **Description:** An array of primitive values of the `ConversationMessageLayoutItem`.

## ConversationMessageLayoutPrimitiveValue Type

Represents the primitive value of the [ConversationMessageLayoutItem](#conversationmessagelayoutitem-type).

### Fields

#### contentAssetName

- **Type:** string
- **Required:** No
- **Description:** The content asset name.

#### fieldName

- **Type:** string
- **Required:** No
- **Description:** The name of the conversation message layout primitive value field.

#### formulaTemplate

- **Type:** string
- **Required:** No
- **Description:** The formula template defines the content for each entry in the list.

#### literalValue

- **Type:** string
- **Required:** No
- **Description:** The literal primitive value of the conversation message layout.

#### longLiteralValue

- **Type:** string
- **Required:** No

#### mergeFields

- **Type:** [ConversationMessageMergeField[]](#conversationmessagemergefield-type)
- **Required:** No
- **Description:** Inserts multiple values to a list.

#### type

- **Type:** ConversationMessageLayoutValueType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The type of the conversation message layout primitive value.
- **Possible values:**
  - **FormulaTemplate**
  - **Literal**
  - **MediaAsset**
  - **SourcePrimitiveValue**
  - **SourceSobjectField**
  - **SourceSobjectFieldValue**
  - **SourceSobjectFormula**

#### valueFormula

- **Type:** string
- **Required:** No
- **Description:** The formula of the conversation message layout primitive value.

#### valueSourceReference

- **Type:** string
- **Required:** No
- **Description:** The source of the conversation message layout primitive value.

## ConversationMessageMergeField Type

Merge field is used to insert multiple values to a list.

### Fields

#### formulaTemplate

- **Type:** string
- **Required:** Yes
- **Description:** Required. The formula template of the conversation message merge field.

#### mergeFieldType

- **Type:** ConversationMessageMergeFieldType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The type of the conversation message merge field. Valid value is ListTemplate.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the conversation message merge field.

#### valueSourceReference

- **Type:** string
- **Required:** Yes
- **Description:** Required. The source of the conversation message merge field value.

## ConversationMessageOptionsParameter Type

Represents a conversation message options parameter.

### Fields

#### compositeTypeDetails

- **Type:** [ConversationMessageParameterCompositeDetails](#conversationmessageparametercompositedetails-type)
- **Required:** No
- **Description:** An array of composite details of `ConversationMessageOptionsParameter`.

#### optionsParameterType

- **Type:** ConversationMessageOptionsParameterType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The type of conversation message options parameter.
- **Possible values:**
  - **CustomCompositeOptions**
  - **CustomPrimitiveOptions**
  - **RecordIdOptions**
  - **TimeSlotOptions**

#### primitiveTypeDetails

- **Type:** [ConversationMessageParameterPrimitiveDetails](#conversationmessageparameterprimitivedetails-type)
- **Required:** No
- **Description:** The primitive type details of conversation message options parameter.

## ConversationMessageParameter Type

Represents a conversation message parameter.

### Fields

#### compositeTypeDetails

- **Type:** [ConversationMessageParameterCompositeDetails](#conversationmessageparametercompositedetails-type)
- **Required:** No
- **Description:** An array of composite type details.

#### parameterType

- **Type:** ConversationMessageParameterType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The type of conversation message parameter.
- **Possible values:**
  - **CustomComposite**
  - **CustomPrimitive**
  - **RecordIds**

#### primitiveTypeDetails

- **Type:** [ConversationMessageParameterPrimitiveDetails](#conversationmessageparameterprimitivedetails-type)
- **Required:** No
- **Description:** An array of primitive type details.

## ConversationMessageParameterCompositeDetails Type

Represents the composite details of a conversation message parameter.

### Fields

#### compositeChildItems

- **Type:** [ConversationMessageParameterCompositeDetails[]](#conversationmessageparametercompositedetails-type)
- **Required:** No
- **Description:** The composite child items of the conversation message parameter.

#### isList

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the conversation message parameter composite details field is a list item (`true`) or not (`false`). The default value is false.

#### isRequired

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the conversation message parameter is required (`true`) or not (`false`). The default value is false.

#### label

- **Type:** string
- **Required:** No
- **Description:** The UI label of the conversation message parameter composite details field.

#### maxListItems

- **Type:** int
- **Required:** No
- **Description:** The maximum number of list items in the conversation message parameter composite details field.

#### name

- **Type:** string
- **Required:** No
- **Description:** The name of the conversation message parameter composite details field.

#### primitiveChildItems

- **Type:** [ConversationMessageParameterPrimitiveDetails[]](#conversationmessageparameterprimitivedetails-type)
- **Required:** No
- **Description:** An array of primitive child items.

## ConversationMessageParameterPrimitiveDetails Type

Represents the primitive details of the conversation message parameter.

### Fields

#### isList

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the conversation message parameter primitive details field is a list item (`true`) or not (`false`). The default value is false.

#### isRequired

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the conversation message parameter primitive details field is required (`true`) or not (`false`). The default value is false.

#### label

- **Type:** string
- **Required:** No
- **Description:** The UI label of the conversation message parameter primitive details field.

#### maxListItems

- **Type:** int
- **Required:** No
- **Description:** The maximum number of list items that are allowed in the conversation message parameter primitive details field.

#### name

- **Type:** string
- **Required:** No
- **Description:** The name of the conversation message parameter primitive details field.

#### sobjectType

- **Type:** string
- **Required:** No
- **Description:** The sObject type.

#### valueType

- **Type:** ConversationMessageValueType (enumeration of type string)
- **Required:** No
- **Description:** The type of the conversation message parameter value.
- **Possible values:**
  - **Boolean**
  - **Date**
  - **DateTime**
  - **Double**
  - **ImageId**
  - **Integer**
  - **RecordId**
  - **Text**
  - **Url**
  - **VideoId** — Available in API version 68.0 and later.

## ConvMsgExternalTemplateVersion Type

Represents the external template version of the conversation message layout.

### Fields

#### accountIdentifier

- **Type:** string
- **Required:** Yes
- **Description:** Required. The account identifier. For WhatsApp channels, this is the WABA ID.

#### accountName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The account name.

#### errorCode

- **Type:** ConvMsgExternalErrorCode (enumeration of type string)
- **Required:** No

#### errorMessage

- **Type:** string
- **Required:** No

#### externalConfigJson

- **Type:** string
- **Required:** No

#### headerAssetHandle

- **Type:** string
- **Required:** No

#### language

- **Type:** string
- **Required:** Yes
- **Description:** Required. The language of the conversation message external template.

#### layoutJson

- **Type:** string
- **Required:** No

#### rejectionReason

- **Type:** ConvMsgExternalRejectionReason (enumeration of type string)
- **Required:** No

#### status

- **Type:** ConvMsgExternalTemplateVersionStatus (enumeration of type string)
- **Required:** Yes
- **Introduced:** API version 65.0
- **Description:** Required. The status of the conversation message external template.
- **Possible values:**
  - **Approved** — . The template version is approved.
  - **Blocked** — . The template version is blocked. Available in API version 65.0 and later.
  - **Deleted** — . The template version is deleted. Available in API version 65.0 and later.
  - **Disabled** — . The template version is disabled because of recurring negative customer feedback.
  - **InAppeal** — . The rejected template version is being appealed. Available in API version 65.0 and later.
  - **LimitExceeded** — . Available in API version 65.0 and later.
  - **OutOfSync** — . The template versions in the messaging service and Salesforce are out of sync. Available in API version 65.0 and later.
  - **Paused** — . The template version is paused because of recurring negative customer feedback or low read rates.
  - **Pending** — . The template version awaits Meta's approval.
  - **PendingDeletion** — . The template version is pending deletion. Available in API version 65.0 and later.
  - **Rejected** — . The template version was rejected during Meta’s review process.

#### templateName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the conversation message external template.

#### templateVersionIdentifier

- **Type:** string
- **Required:** Yes
- **Description:** Required. The template version identifier.

#### type

- **Type:** ConvMsgExternalTemplateVersionType (enumeration of type string)
- **Required:** No

## Declarative Metadata Sample Definition

The following is an example of a `ConversationMessageDefinition` component.

```
<?xml version="1.0" encoding="UTF-8"?>
<ConversationMessageDefinition xmlns="http://soap.sforce.com/2006/04/metadata">
    <constants>
        <constantType>Custom</constantType>
        <label>imageAsset</label>
        <name>imageAsset</name>
        <primitiveValues>
            <contentAssetName>Screenshot_20240402_at_32437PM</contentAssetName>
            <type>ImageAsset</type>
        </primitiveValues>
        <valueType>ImageId</valueType>
    </constants>
    <constants>
        <constantType>Custom</constantType>
        <label>message</label>
        <name>message</name>
        <primitiveValues>
            <textValue>Favourite Season</textValue>
            <type>Text</type>
        </primitiveValues>
        <valueType>Text</valueType>
    </constants>
    <constants>
        <constantType>Custom</constantType>
        <label>Prompt1</label>
        <name>Prompt1</name>
        <primitiveValues>
            <textValue>Choose one option</textValue>
            <type>Text</type>
        </primitiveValues>
        <valueType>Text</valueType>
    </constants>
    <constants>
        <compositeValues>
            <constantItems>
                <constantType>Image</constantType>
                <primitiveValues>
                    <contentAssetName>Screenshot_20240321_at_53957PM3</contentAssetName>
                    <type>ImageAsset</type>
                </primitiveValues>
            </constantItems>
            <constantItems>
                <constantType>SubTitle</constantType>
                <primitiveValues>
                    <textValue>January</textValue>
                    <type>Text</type>
                </primitiveValues>
            </constantItems>
            <constantItems>
                <constantType>Title</constantType>
                <primitiveValues>
                    <textValue>Jan</textValue>
                    <type>Text</type>
                </primitiveValues>
            </constantItems>
            <identifier>1c6f8c4d-7bce-1649-fa45-db587bcfbb29</identifier>
        </compositeValues>
        <compositeValues>
            <constantItems>
                <constantType>Image</constantType>
                <primitiveValues>
                    <contentAssetName>Screenshot_20240321_at_53957PM4</contentAssetName>
                    <type>ImageAsset</type>
                </primitiveValues>
            </constantItems>
            <constantItems>
                <constantType>SubTitle</constantType>
                <primitiveValues>
                    <textValue>December</textValue>
                    <type>Text</type>
                </primitiveValues>
            </constantItems>
            <constantItems>
                <constantType>Title</constantType>
                <primitiveValues>
                    <textValue>Dec</textValue>
                    <type>Text</type>
                </primitiveValues>
            </constantItems>
            <identifier>fb8bb328-7bc7-2830-6194-2ae7ece055ad</identifier>
        </compositeValues>
        <compositeValues>
            <constantItems>
                <constantType>Image</constantType>
                <primitiveValues>
                    <contentAssetName>Screenshot_20240321_at_53912PM1</contentAssetName>
                    <type>ImageAsset</type>
                </primitiveValues>
            </constantItems>
            <constantItems>
                <constantType>SubTitle</constantType>
                <primitiveValues>
                    <textValue>March</textValue>
                    <type>Text</type>
                </primitiveValues>
            </constantItems>
            <constantItems>
                <constantType>Title</constantType>
                <primitiveValues>
                    <textValue>March</textValue>
                    <type>Text</type>
                </primitiveValues>
            </constantItems>
            <identifier>570baa88-fa4d-4b31-0e84-92f87b35af0a</identifier>
        </compositeValues>
        <constantType>Options</constantType>
    </constants>
    <constants>
        <constantType>Title</constantType>
        <primitiveValues>
            <textValue>What is your favourite month?</textValue>
            <type>Text</type>
        </primitiveValues>
    </constants>
    <label>Favourite Month</label>
    <language>en_US</language>
    <messageLayouts>
        <formatType>Buttons</formatType>
        <layoutItems>
            <collectionType>DynamicList</collectionType>
            <compositeValues>
                <compositeTypeName>TitleOptionItem</compositeTypeName>
                <layoutItems>
                    <collectionType>None</collectionType>
                    <compositeValues>
                        <compositeTypeName>TitleItem</compositeTypeName>
                        <layoutItems>
                            <collectionType>None</collectionType>
                            <name>title</name>
                            <primitiveValues>
                                <type>SourcePrimitiveValue</type>
                                <valueSourceReference>Constants.Options.ListItem.SubTitle</valueSourceReference>
                            </primitiveValues>
                        </layoutItems>
                    </compositeValues>
                    <name>titleItem</name>
                </layoutItems>
                <valueSourceReference>Constants.Options</valueSourceReference>
            </compositeValues>
            <name>optionItems</name>
        </layoutItems>
        <layoutItems>
            <collectionType>None</collectionType>
            <name>text</name>
            <primitiveValues>
                <type>SourcePrimitiveValue</type>
                <valueSourceReference>Constants.Title</valueSourceReference>
            </primitiveValues>
        </layoutItems>
        <messageType>Choices</messageType>
    </messageLayouts>
    <messageLayouts>
        <formatType>ListPicker</formatType>
        <layoutItems>
            <collectionType>None</collectionType>
            <compositeValues>
                <compositeTypeName>TitleImageItem</compositeTypeName>
                <layoutItems>
                    <collectionType>None</collectionType>
                    <name>imageId</name>
                    <primitiveValues>
                        <type>SourcePrimitiveValue</type>
                        <valueSourceReference>Constants.imageAsset</valueSourceReference>
                    </primitiveValues>
                </layoutItems>
                <layoutItems>
                    <collectionType>None</collectionType>
                    <name>title</name>
                    <primitiveValues>
                        <type>SourcePrimitiveValue</type>
                        <valueSourceReference>Constants.Title</valueSourceReference>
                    </primitiveValues>
                </layoutItems>
            </compositeValues>
            <name>message</name>
        </layoutItems>
        <layoutItems>
            <collectionType>DynamicList</collectionType>
            <compositeValues>
                <compositeTypeName>TitleOptionItem</compositeTypeName>
                <layoutItems>
                    <collectionType>None</collectionType>
                    <compositeValues>
                        <compositeTypeName>TitleImageItem</compositeTypeName>
                        <layoutItems>
                            <collectionType>None</collectionType>
                            <name>imageId</name>
                            <primitiveValues>
                                <type>SourcePrimitiveValue</type>
                                <valueSourceReference>Constants.Options.ListItem.Image</valueSourceReference>
                            </primitiveValues>
                        </layoutItems>
                        <layoutItems>
                            <collectionType>None</collectionType>
                            <name>title</name>
                            <primitiveValues>
                                <type>SourcePrimitiveValue</type>
                                <valueSourceReference>Constants.Options.ListItem.Title</valueSourceReference>
                            </primitiveValues>
                        </layoutItems>
                    </compositeValues>
                    <name>titleItem</name>
                </layoutItems>
                <valueSourceReference>Constants.Options</valueSourceReference>
            </compositeValues>
            <name>optionItems</name>
        </layoutItems>
        <layoutItems>
            <collectionType>None</collectionType>
            <compositeValues>
                <compositeTypeName>TitleImageItem</compositeTypeName>
                <layoutItems>
                    <collectionType>None</collectionType>
                    <name>imageId</name>
                    <primitiveValues>
                        <type>SourcePrimitiveValue</type>
                        <valueSourceReference>Constants.imageAsset</valueSourceReference>
                    </primitiveValues>
                </layoutItems>
                <layoutItems>
                    <collectionType>None</collectionType>
                    <name>title</name>
                    <primitiveValues>
                        <type>SourcePrimitiveValue</type>
                        <valueSourceReference>Constants.message</valueSourceReference>
                    </primitiveValues>
                </layoutItems>
            </compositeValues>
            <name>reply</name>
        </layoutItems>
        <layoutItems>
            <collectionType>None</collectionType>
            <name>title</name>
            <primitiveValues>
                <type>SourcePrimitiveValue</type>
                <valueSourceReference>Constants.Title</valueSourceReference>
            </primitiveValues>
        </layoutItems>
        <messageType>Choices</messageType>
    </messageLayouts>
    <messageLayouts>
        <formatType>Carousel</formatType>
        <layoutItems>
            <collectionType>DynamicList</collectionType>
            <compositeValues>
                <compositeTypeName>TitleItemWithInteractions</compositeTypeName>
                <layoutItems>
                    <collectionType>StaticList</collectionType>
                    <compositeValues>
                        <compositeTypeName>TitleOptionItem</compositeTypeName>
                        <layoutItems>
                            <collectionType>None</collectionType>
                            <compositeValues>
                                <compositeTypeName>TitleItem</compositeTypeName>
                                <layoutItems>
                                    <collectionType>None</collectionType>
                                    <name>title</name>
                                    <primitiveValues>
                                        <literalValue>Select One</literalValue>
                                        <type>Literal</type>
                                    </primitiveValues>
                                </layoutItems>
                            </compositeValues>
                            <name>titleItem</name>
                        </layoutItems>
                    </compositeValues>
                    <name>interactionItems</name>
                </layoutItems>
                <layoutItems>
                    <collectionType>None</collectionType>
                    <compositeValues>
                        <compositeTypeName>TitleImageItem</compositeTypeName>
                        <layoutItems>
                            <collectionType>None</collectionType>
                            <name>imageId</name>
                            <primitiveValues>
                                <type>SourcePrimitiveValue</type>
                                <valueSourceReference>Constants.Options.ListItem.Image</valueSourceReference>
                            </primitiveValues>
                        </layoutItems>
                        <layoutItems>
                            <collectionType>None</collectionType>
                            <name>subTitle</name>
                            <primitiveValues>
                                <type>SourcePrimitiveValue</type>
                                <valueSourceReference>Constants.Options.ListItem.SubTitle</valueSourceReference>
                            </primitiveValues>
                        </layoutItems>
                        <layoutItems>
                            <collectionType>None</collectionType>
                            <name>title</name>
                            <primitiveValues>
                                <type>SourcePrimitiveValue</type>
                                <valueSourceReference>Constants.Title</valueSourceReference>
                            </primitiveValues>
                        </layoutItems>
                    </compositeValues>
                    <name>titleItem</name>
                </layoutItems>
                <valueSourceReference>Constants.Options</valueSourceReference>
            </compositeValues>
            <name>items</name>
        </layoutItems>
        <messageType>Choices</messageType>
    </messageLayouts>
    <messageLayouts>
        <formatType>Text</formatType>
        <layoutItems>
            <collectionType>None</collectionType>
            <name>text</name>
            <primitiveValues>
                <formulaTemplate>{!$Constants.Title}
{!$Constants.Prompt1}:
{!$ListTemplates.OptionsList}</formulaTemplate>
                <mergeFields>
                    <formulaTemplate>{!$ListItem.Index}. {!$ListItem.Value.Title}{!BR()}</formulaTemplate>
                    <mergeFieldType>ListTemplate</mergeFieldType>
                    <name>OptionsList</name>
                    <valueSourceReference>Constants.Options</valueSourceReference>
                </mergeFields>
                <type>FormulaTemplate</type>
            </primitiveValues>
        </layoutItems>
        <messageType>StaticContent</messageType>
    </messageLayouts>
    <type>Picklist</type>
</ConversationMessageDefinition>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Favourite_Month</members>
        <name>ConversationMessageDefinition</name>
    </types>
    <version>61.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

