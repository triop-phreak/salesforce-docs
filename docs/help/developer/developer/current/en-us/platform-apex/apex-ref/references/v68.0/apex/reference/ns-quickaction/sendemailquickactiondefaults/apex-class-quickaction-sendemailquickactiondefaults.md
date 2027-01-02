---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f357a58c15891e02c5339d9f5ee90d2218b49f914de589b8d9daa998072225a5
title: SendEmailQuickActionDefaults Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-quickaction/sendemailquickactiondefaults/apex-class-quickaction-sendemailquickactiondefaults.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-quickaction-sendemailquickactiondefaults.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 75e2baf4015fd03c1ac5c5996bfd0d3f1ed596f35fd395a17fb8302bc63bf3d0
products:
  - Salesforce Platform
---

# SendEmailQuickActionDefaults Class

Represents an Apex class that provides: the From address list; the original email’s email message ID, provided that the reply action was invoked on the email message feed item; and methods to specify related settings on templates. You can override these fields before the standard Email Action is rendered.

## Namespace

[QuickAction](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-quickaction.md)

## Usage

**note:** You cannot instantiate this class. One can use the getters/setters when using it in the context of `QuickAction.QuickActionDefaultsHandler`.

-   **[SendEmailQuickActionDefaults Methods](#sendemailquickactiondefaults-methods)**  


## SendEmailQuickActionDefaults Methods

The following are methods for `SendEmailQuickActionDefaults`.

-   **[getFromAddressList()](#getfromaddresslist)**  


    Returns a list of email addresses that are available in the From: address drop-down menu for the standard Email Action.

-   **[getInReplyToId()](#getinreplytoid)**  


    Returns the email message ID of the email to which the reply/reply all action has been invoked.

-   **[setIgnoreTemplateSubject(useOriginalSubject)](#setignoretemplatesubjectuseoriginalsubject)**  


    Specifies whether the template subject should be ignored (true), thus using the original subject, or whether the template subject should replace the original subject (false).

-   **[setInsertTemplateBody(keepOriginalBodyContent)](#setinserttemplatebodykeeporiginalbodycontent)**  


    Specifies whether the template body should be inserted above the original body content (true) or whether it should replace the entire content with the template body (false).

-   **[setTemplateId(templateId)](#settemplateidtemplateid)**  


    Sets the email template ID to load into the email body.


### getFromAddressList()

Returns a list of email addresses that are available in the From: address drop-down menu for the standard Email Action.

#### Signature

`public List<String> getFromAddressList()`



#### Return Value

Type: List\<String>

### getInReplyToId()

Returns the email message ID of the email to which the reply/reply all action has been invoked.

#### Signature

`public Id getInReplyToId()`



#### Return Value

Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

### setIgnoreTemplateSubject(useOriginalSubject)

Specifies whether the template subject should be ignored (true), thus using the original subject, or whether the template subject should replace the original subject (false).

#### Signature

`public void setIgnoreTemplateSubject(Boolean useOriginalSubject)`



#### Parameters

-   **_useOriginalSubject_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)


#### Return Value

Type: void

### setInsertTemplateBody(keepOriginalBodyContent)

Specifies whether the template body should be inserted above the original body content (true) or whether it should replace the entire content with the template body (false).

#### Signature

`public void setInsertTemplateBody(Boolean keepOriginalBodyContent)`



#### Parameters

-   **_keepOriginalBodyContent_**:

    Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)


#### Return Value

Type: void

### setTemplateId(templateId)

Sets the email template ID to load into the email body.

#### Signature

`public void setTemplateId(Id templateId)`



#### Parameters

-   **_templateId_**:

    Type: [Id](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

    The template ID.


#### Return Value

Type: void

