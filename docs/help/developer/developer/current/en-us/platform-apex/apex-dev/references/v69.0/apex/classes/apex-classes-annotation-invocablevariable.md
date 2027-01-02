---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fabd6322473f251b6335d3e2037325dc82e71b0ea4e07472e25d34cdc7d12e7b
title: InvocableVariable Annotation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/classes/apex-classes-annotation-invocablevariable.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-annotation-invocablevariable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3598f1f53167a3929aa3e4de8b0b0da40f544566b02ccb5603e18605290127a3
products:
  - Salesforce Platform
---

# `InvocableVariable` Annotation

To identify variables used by invocable methods in custom classes, use the `InvocableVariable` annotation.

The `InvocableVariable` annotation identifies a class variable used as an input or output parameter for an `InvocableMethod` method’s invocable action. If you create your own custom class to use as the input or output to an invocable method, you can annotate individual class member variables to make them available to the method.

This code sample shows an invocable method with invocable variables.



```apex
public with sharing class ConvertLeadAction {
  @InvocableMethod(label='Convert Leads')
  public static List<ConvertLeadActionResult> convertLeads(List<ConvertLeadActionRequest> requests) {
    List<ConvertLeadActionResult> results = new List<ConvertLeadActionResult>();
    for (ConvertLeadActionRequest request : requests) {
      results.add(convertLead(request));
    }
    return results;
  }

  public static ConvertLeadActionResult convertLead(ConvertLeadActionRequest request) {
    Database.LeadConvert lc = new Database.LeadConvert();
    lc.setLeadId(request.leadId);
    lc.setConvertedStatus(request.convertedStatus);

    if (request.accountId != null) {
        lc.setAccountId(request.accountId);
    }

    if (request.contactId != null) {
      lc.setContactId(request.contactId);
    }

    if (request.overWriteLeadSource != null && request.overWriteLeadSource) {
      lc.setOverwriteLeadSource(request.overWriteLeadSource);
    }

    if (request.createOpportunity != null && !request.createOpportunity) {
      lc.setDoNotCreateOpportunity(!request.createOpportunity);
    }

    if (request.opportunityName != null) {
      lc.setOpportunityName(request.opportunityName);
    }

    if (request.ownerId != null) {
      lc.setOwnerId(request.ownerId);
    }

    if (request.sendEmailToOwner != null && request.sendEmailToOwner) {
      lc.setSendNotificationEmail(request.sendEmailToOwner);
    }

    Database.LeadConvertResult lcr = Database.convertLead(lc, true, AccessLevel.USER_MODE);
    if (lcr.isSuccess()) {
      ConvertLeadActionResult result = new ConvertLeadActionResult();
      result.accountId = lcr.getAccountId();
      result.contactId = lcr.getContactId();
      result.opportunityId = lcr.getOpportunityId();
      return result;
    } else {
      throw new ConvertLeadActionException(lcr.getErrors()[0].getMessage());
    }
  }

  public with sharing class ConvertLeadActionRequest {
    @InvocableVariable(required=true)
    public ID leadId;

    @InvocableVariable(required=true)
    public String convertedStatus;

    @InvocableVariable
    public ID accountId;

    @InvocableVariable
    public ID contactId;

    @InvocableVariable
    public Boolean overWriteLeadSource;

    @InvocableVariable
    public Boolean createOpportunity;

    @InvocableVariable
    public String opportunityName;

    @InvocableVariable
    public ID ownerId;

    @InvocableVariable
    public Boolean sendEmailToOwner;
  }

  public with sharing class ConvertLeadActionResult {
    @InvocableVariable
    public ID accountId;

    @InvocableVariable
    public ID contactId;

    @InvocableVariable
    public ID opportunityId;
  }

  public with sharing class ConvertLeadActionException extends Exception {}
}
```

This code sample shows an invocable method with invocable variables that have the generic sObject data type. _Records for Input_, _yourDescription_, and _Records for Output_ are placeholder values.



```apex
public with sharing class GetFirstFromCollection {
  @InvocableMethod
  public static List <Results> execute (List<Requests> requestList) {
    List<SObject> inputCollection = requestList[0].inputCollection;
    SObject outputMember = inputCollection[0];

    //Create a Results object to hold the return values
    Results response = new Results();

    //Add the return values to the Results object
    response.outputMember = outputMember;

    //Wrap the Results object in a List container
    //(an extra step added to allow this interface to also support bulkification)
    List<Results> responseWrapper= new List<Results>();
    responseWrapper.add(response);
    return responseWrapper;
  }

public with sharing class Requests {
  @InvocableVariable(label='Records for Input' description='yourDescription' required=true)
  public List<SObject> inputCollection;
  }

public with sharing class Results {
  @InvocableVariable(label='Records for Output' description='yourDescription' required=true)
  public SObject outputMember;
  }
}

```

## Supported Modifiers

All modifiers are optional.

**tip:** Default values, labels, and placeholder text appear in Flow Builder for the Action element that corresponds to an invocable method. These modifiers help admins understand how to use variables in the flow.

- **defaultValue**: Provide a value to the action at runtime, if no value is provided then these default values are provided to the action at runtime. Valid invocable variable data types are:

  - Boolean - fields must have a value of `'true'` or `'false'` and case-insensitive.

    

    ```apex
    @InvocableVariable(defaultValue='true')
    public Boolean myBoolean;
    ```

  - Decimal - fields must have a value of `'validDecimalValue'` where the floating point value can’t have a suffix.

    

    ```apex
    @InvocableVariable(defaultValue='123.4')
    public Decimal myDecimal;
    ```

  - Double - fields must have a value of `'validDoubleValue'` where the d suffix is required and case-insensitive.

    

    ```apex
    @InvocableVariable(defaultValue='867.3D')
    public Double myDouble;
    ```

  - Integer - fields must have a value of `'validIntegerValue'` where the integer value can’t have a suffix.

    

    ```apex
    @InvocableVariable(defaultValue='-214')
    public Integer myInteger;
    ```

  - Long - fields must have a value of `'validLongValue'` where the l suffix is required and case-insensitive.

    

    ```apex
    @InvocableVariable(defaultValue='922337L')
    public Long myLong;

    ```

  - String - fields can use any valid string value including the empty string.

    

    ```apex
    @InvocableVariable(defaultValue='hello world!')
    public String myString;
    ```

- **description**: The description for the variable. The default is `Null`.
- **label**: The label for the variable. The default is the variable name.
- **placeholderText**: Provides examples or additional guidance about the invocable variable, such as examples of values that can set the invocable variable. Valid invocable variable data types are:

  - Double - fields must have a value of `'validDoubleValue'` where the d suffix is required and case-insensitive.
  - Integer - fields must have a value of `'validIntegerValue'` where the integer value can’t have a suffix.
  - String - fields can use any valid string value including the empty string.

- **required**: Specifies whether the variable is required. If not specified, the default is `false`. The value is ignored for output variables.

  **note:** The `defaultValue` modifier throws an error when used with `required`.

## Example

The invocable variable annotation supports the modifiers shown in this example. The values _yourLabel_, _yourDescription_, and _yourPlaceholderText_ are placeholders.



```apex
@InvocableVariable(label='yourLabel'
 description='yourDescription' placeholderText='yourPlaceholderText'
 required=(true | false))
```

The invocable variable annotation supports `defaultValue` in this example, where _yourDefaultValue_ is a placeholder.



```apex
@InvocableVariable(defaultValue='yourDefaultValue')
        public String createOpportunity;
```

## InvocableVariable Considerations

- Other annotations can’t be used with the `InvocableVariable` annotation.
- Only `global` and `public` variables can be invocable variables.
- The invocable variable can’t be any of these:

  - A non-member variable such as a `static` or `local` variable.
  - A property.
  - A `final` variable.
  - `Protected` or `private`.

- The data type of the invocable variable must be one of these:

  - A primitive other than Object
  - An sObject, either the generic sObject or a specific sObject
  - A list of primitives, sObjects, or objects created from Apex classes
  - A list of lists of primitives or objects created from Apex classes

- The invocable variable name in Apex must match the name in the flow. The name is case-sensitive.
- For managed packages:

  - Public invocable variables can be set in flows and processes within the same managed package.
  - Global invocable variables can be set anywhere in the subscriber org. Only global invocable variables appear in Flow Builder and Process Builder in the subscriber org.

- Starting in API version 66.0, Apex classes used for invocable action parameters must have a visible no-argument constructor. Use the default constructor or add your own constructor. The constructor must be public for non-packaged classes or global for packaged classes invoked from outside the package. See [Using Constructors](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-constructors.md).

**See Also**

- [_Apex Developer Guide_: InvocableMethod Annotation](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_annotation_InvocableMethod.htm)

- [_Apex Reference Guide_: Action Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_Invocable_Action.htm)

- [Extend Invocable Action Configuration in Flow Builder](https://developer.salesforce.com/docs/platform/apex-dev/references/forcecom/visualworkflow/apex-forcecom-flow-invocable-action-extension-customize-input-order-example.md)
