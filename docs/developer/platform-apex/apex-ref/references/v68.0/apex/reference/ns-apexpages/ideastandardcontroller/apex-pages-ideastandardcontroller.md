---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc9c388c75196d23f8f8c446bc744e394777f430df1166eacc14f097284565de
title: IdeaStandardController Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-apexpages/ideastandardcontroller/apex-pages-ideastandardcontroller.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-pages-ideastandardcontroller.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e0490b297fb83548c033702b2f981648a129236b378666d41e3bfa3efd2ec81
products:
  - Salesforce Platform
---

# IdeaStandardController Class

`IdeaStandardController` objects offer Ideas-specific functionality in addition to what is provided by the `StandardController`.

## Namespace

[ApexPages](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-apexpages.md)

## Usage

A method in the IdeaStandardController object is called by and operated on a particular instance of an IdeaStandardController.

**note:** The `IdeaStandardSetController` and `IdeaStandardController` classes are currently available through a limited release program. For information on enabling these classes for your organization, contact your Salesforce representative.

In addition to the methods listed in this class, the `IdeaStandardController` class inherits all the methods associated with the `StandardController` class.

## Instantiation

An IdeaStandardController object cannot be instantiated. An instance can be obtained through a constructor of a custom extension controller when using the standard ideas controller.

## Example

The following example shows how an IdeaStandardController object can be used in the constructor for a custom list controller. This example provides the framework for manipulating the comment list data before displaying it on a Visualforce page.


```apex
public with sharing class MyIdeaExtension {
    
    private final ApexPages.IdeaStandardController ideaController;
    
    public MyIdeaExtension(ApexPages.IdeaStandardController controller) {
        ideaController = (ApexPages.IdeaStandardController)controller;
    }
    
    public List<IdeaComment> getModifiedComments() {
        IdeaComment[] comments = ideaController.getCommentList();
        // modify comments here
        return comments;
    }
    
}
```

The following Visualforce markup shows how the IdeaStandardController example shown above can be used in a page. This page must be named `detailPage` for this example to work.

**note:** For the Visualforce page to display the idea and its comments, in the following example you need to specify the ID of a specific idea (for example, `/apex/detailPage?id=<ideaID>`) whose comments you want to view.


```visualforce
<!-- page named detailPage -->
<apex:page standardController="Idea" extensions="MyIdeaExtension">
    <apex:pageBlock title="Idea Section">
        <ideas:detailOutputLink page="detailPage" ideaId="{!idea.id}">{!idea.title}
        </ideas:detailOutputLink>
        <br/><br/>
        <apex:outputText >{!idea.body}</apex:outputText>
    </apex:pageBlock>
    <apex:pageBlock title="Comments Section">
        <apex:dataList var="a" value="{!modifiedComments}" id="list">
            {!a.commentBody}
        </apex:dataList>
        <ideas:detailOutputLink page="detailPage" ideaId="{!idea.id}" 
               pageOffset="-1">Prev</ideas:detailOutputLink>
        | 
        <ideas:detailOutputLink page="detailPage" ideaId="{!idea.id}" 
               pageOffset="1">Next</ideas:detailOutputLink>   
    </apex:pageBlock>
</apex:page>

```

**See Also**  


-   [StandardController Class](https://developer.salesforce.com/docs/platform/apex-ref/ns-apexpages/standardcontroller/apex-pages-standardcontroller.md)

## IdeaStandardController Methods

The following are instance methods for `IdeaStandardController`.

-   **[getCommentList()](#getcommentlist)**  


    Returns the list of read-only comments from the current page.


### getCommentList()

Returns the list of read-only comments from the current page.

#### Signature

`public IdeaComment[] getCommentList()`



#### Return Value

Type: IdeaComment[]

This method returns the following comment properties:

-   `id`
-   `commentBody`
-   `createdDate`
-   `createdBy.Id`
-   `createdBy.communityNickname`

