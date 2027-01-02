---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ce66e9727573db7d43ad78992057d65376f5adcbfc7f4d56bab9abcdc23ed40
title: KnowledgeArticleVersionStandardController Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-apexpages/knowledgearticleversionstandardcontroller/apex-pages-knowledgearticleversionstandardcontroller.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-pages-knowledgearticleversionstandardcontroller.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 00e6cf3144c49c5514f3bbe673d45335656e28d4bba9715d0886d0a0c34976e4
products:
  - Salesforce Platform
---

# KnowledgeArticleVersionStandardController Class

`KnowledgeArticleVersionStandardController` objects offer article-specific functionality in addition to what is provided by the `StandardController`.

## Namespace

[ApexPages](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-apexpages.md)

## Usage

In addition to the method listed above, the `KnowledgeArticleVersionStandardController` class inherits all the methods associated with `StandardController`.

**note:** Though inherited, the `edit`, `delete`, and `save` methods don't serve a function when used with the `KnowledgeArticleVersionStandardController` class.

## Example

The following example shows how a `KnowledgeArticleVersionStandardController` object can be used to create a custom extension controller. In this example, you create a class named `AgentContributionArticleController` that allows customer-support agents to see pre-populated fields on the draft articles they create while closing cases.

Prerequisites:

1.  Create an article type called `FAQ`. For instructions, see “Create Article Types” in the Salesforce online help.
2.  Create a text custom field called `Details`. For instructions, see “Add Custom Fields to Article Types” in the Salesforce online help.
3.  Create a category group called `Geography` and assign it to a category called `USA`. For instructions, see “Create and Modify Category Groups” and “Add Data Categories to Category Groups” in the Salesforce online help.
4.  Create a category group called `Topics` and assign it a category called `Maintenance`.


```apex
/** Custom extension controller for the simplified article edit page that 
    appears when an article is created on the close-case page.
*/
public with sharing class AgentContributionArticleController {
    // The constructor must take a ApexPages.KnowledgeArticleVersionStandardController as an argument
    public AgentContributionArticleController(
        ApexPages.KnowledgeArticleVersionStandardController ctl) {
        // This is the SObject for the new article. 
        //It can optionally be cast to the proper article type.
        // For example, FAQ__kav article = (FAQ__kav) ctl.getRecord();
        SObject article = ctl.getRecord();   
        // This returns the ID of the case that was closed.
        String sourceId = ctl.getSourceId(); 
        Case c = [SELECT Subject, Description FROM Case WHERE Id=:sourceId WITH USER_MODE];
        
        // This overrides the default behavior of pre-filling the 
        // title of the article with the subject of the closed case. 
        article.put('title', 'From Case: '+c.subject);  
        article.put('details__c',c.description);  
        
        // Only one category per category group can be specified.
        ctl.selectDataCategory('Geography','USA');  
        ctl.selectDataCategory('Topics','Maintenance');                        
    }
}

```


```apex
/** Test class for the custom extension controller.
*/
@IsTest
private with sharing class AgentContributionArticleControllerTest {
    @IsTest
    static void testAgentContributionArticleController() { 
         String caseSubject = 'my test';
         String caseDesc = 'my test description';

         Case c = new Case();
         c.subject= caseSubject;
         c.description = caseDesc;
         insert as user c;
         String caseId = c.id;
         System.debug('Created Case: ' + caseId);
         
         ApexPages.currentPage().getParameters().put('sourceId', caseId);
         ApexPages.currentPage().getParameters().put('sfdc.override', '1');
         
         ApexPages.KnowledgeArticleVersionStandardController ctl = 
            new ApexPages.KnowledgeArticleVersionStandardController(new FAQ__kav());
         
         new AgentContributionArticleController(ctl);

         Assert.areEqual(caseId, ctl.getSourceId());
         Assert.areEqual('From Case: '+caseSubject, ctl.getRecord().get('title'));
         Assert.areEqual(caseDesc, ctl.getRecord().get('details__c'));
   }
}

```

If you created the custom extension controller for the purpose described in the previous example (that is, to modify submitted-via-case articles), complete the following steps after creating the class:

1.  Log into your Salesforce organization and from Setup, enter `Knowledge Settings` in the `Quick Find` box, then select **Knowledge Settings**.
2.  Click **Edit**.
3.  Assign the class to the `Use Apex customization` field. This associates the article type specified in the new class with the article type assigned to closed cases.
4.  Click **Save**.

-   **[KnowledgeArticleVersionStandardController Constructors](#knowledgearticleversionstandardcontroller-constructors)**  

-   **[KnowledgeArticleVersionStandardController Methods](#knowledgearticleversionstandardcontroller-methods)**  


**See Also**  


-   [StandardController Class](https://developer.salesforce.com/docs/platform/apex-ref/ns-apexpages/standardcontroller/apex-pages-standardcontroller.md)

## KnowledgeArticleVersionStandardController Constructors

The following are constructors for `KnowledgeArticleVersionStandardController`.

-   **[KnowledgeArticleVersionStandardController(article)](#knowledgearticleversionstandardcontrollerarticle)**  


    Creates a new instance of the `ApexPages.KnowledgeArticleVersionStandardController` class using the specified knowledge article.


### KnowledgeArticleVersionStandardController(article)

Creates a new instance of the `ApexPages.KnowledgeArticleVersionStandardController` class using the specified knowledge article.

#### Signature

`public KnowledgeArticleVersionStandardController(SObject article)`



#### Parameters

-   **_article_**: Type: SObject The knowledge article, such as `FAQ_kav`.

## KnowledgeArticleVersionStandardController Methods

The following are instance methods for `KnowledgeArticleVersionStandardController`.

-   **[getSourceId()](#getsourceid)**  


    Returns the ID for the source object record when creating a new article from another object.

-   **[setDataCategory(categoryGroup, category)](#setdatacategorycategorygroup-category)**  


    Specifies a default data category for the specified data category group when creating a new article.


### getSourceId()

Returns the ID for the source object record when creating a new article from another object.

#### Signature

`public String getSourceId()`

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### setDataCategory(categoryGroup, category)

Specifies a default data category for the specified data category group when creating a new article.

#### Signature

`public Void setDataCategory(String categoryGroup, String category)`

#### Parameters

-   **_categoryGroup_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)
-   **_category_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: Void

