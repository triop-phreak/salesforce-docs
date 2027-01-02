---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a185f8f81fad20757b4f087e07e477f5a46fc46e0d1dd1b32e0b94e929e800ad
title: EmailTemplateSelector Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-support/emailtemplateselector/apex-email-template-selector.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-email-template-selector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 617047b0900a01da89bf669fd102408567b7ae4280a9e93454f5bd386a2e131e
products:
  - Salesforce Platform
---

# EmailTemplateSelector Interface

The `Support.EmailTemplateSelector` interface enables providing default email templates in Case Feed. With default email templates, specified email templates are preloaded for cases based on criteria such as case origin or subject.

`Support.EmailTemplateSelector` works only in Salesforce Classic, not in Lightning Experience. Lightning Experience users can specify default values for emails using the `QuickActionDefaultsHandler` interface.

## Namespace

[Support](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-support.md)

To specify default templates, you must create a class that implements `Support.EmailTemplateSelector`.

When you implement this interface, provide an empty parameterless constructor.

-   **[EmailTemplateSelector Methods](#emailtemplateselector-methods)**  

-   **[EmailTemplateSelector Example Implementation](#emailtemplateselector-example-implementation)**  


## EmailTemplateSelector Methods

The following are methods for `EmailTemplateSelector`.

-   **[getDefaultTemplateId(caseId)](#getdefaulttemplateidcaseid)**  


    Returns the ID of the email template to preload for the case currently being viewed in the case feed using the specified case ID.


### getDefaultTemplateId(caseId)

Returns the ID of the email template to preload for the case currently being viewed in the case feed using the specified case ID.

#### Signature

`public ID getDefaultTemplateId(ID caseId)`



#### Parameters

-   **_caseId_**:

    Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)


#### Return Value

Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

## EmailTemplateSelector Example Implementation

This is an example implementation of the `Support.EmailTemplateSelector` interface.

The `getDefaultEmailTemplateId` method implementation retrieves the subject and description of the case corresponding to the specified case ID. Next, it selects an email template based on the case subject and returns the email template ID.


```apex
public with sharing class MyCaseTemplateChooser implements Support.EmailTemplateSelector {
    // Empty constructor 
    public MyCaseTemplateChooser() {    }

    // The main interface method 
    =public ID getDefaultEmailTemplateId(ID caseId) {
        // Select the case we're interested in, choosing any fields that are relevant to our decision
        Case c = [SELECT Subject, Description FROM Case WHERE Id=:caseId WITH USER_MODE];

        EmailTemplate et;

        if (c.subject.contains('LX-1150')) {
            et = [SELECT id FROM EmailTemplate WHERE DeveloperName = 'LX1150_template' WITH USER_MODE];
        } else if(c.subject.contains('LX-1220')) {
            et = [SELECT id FROM EmailTemplate WHERE DeveloperName = 'LX1220_template' WITH USER_MODE];
        } 
        
        // Return the ID of the template selected
        return et.id;
    }
} 
```

The following example tests the above code:


```apex
@IsTest
private with sharing class MyCaseTemplateChooserTest {

    @IsTest
    static void testChooseTemplate() {
    
        MyCaseTemplateChooser chooser = new MyCaseTemplateChooser();

        // Create a simulated case to test with
        Case c = new Case();
        c.Subject = 'I\'m having trouble with my LX-1150';
        Database.insert(c, AccessLevel.USER_MODE);
            
        // Make sure the proper template is chosen for this subject
        Id actualTemplateId = chooser.getDefaultEmailTemplateId(c.Id);
        EmailTemplate expectedTemplate = 
          [SELECT id FROM EmailTemplate WHERE DeveloperName = 'LX1150_template' WITH USER_MODE];
        Id expectedTemplateId = expectedTemplate.Id;
        Assert.areEqual(expectedTemplateId, actualTemplateId);
  
        // Change the case properties to match a different template
        c.Subject = 'My LX1220 is overheating';
        Database.update(c, AccessLevel.USER_MODE);
  
        // Make sure the correct template is chosen in this case
       actualTemplateId = chooser.getDefaultEmailTemplateId(c.Id);
        expectedTemplate = 
          [SELECT id FROM EmailTemplate WHERE DeveloperName = 'LX1220_template' WITH USER_MODE];
        expectedTemplateId = expectedTemplate.Id;
        Assert.areEqual(expectedTemplateId, actualTemplateId);
    
    }
}
```

