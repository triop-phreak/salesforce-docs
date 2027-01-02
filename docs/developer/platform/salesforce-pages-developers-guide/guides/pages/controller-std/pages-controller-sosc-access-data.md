---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b49cc64be34b41a469123ae96939c50053c4b030f46a9f473fae9401156c7647
title: Accessing Data with List Controllers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/controller-std/pages-controller-sosc-access-data.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-controller-sosc-access-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67aa9bc4854acf6634c8eaa68cf4ae18e7107b80555c2be35f7abc6fdd741087
products:
  - Salesforce Platform
---

# Accessing Data with List Controllers

## Access Records with Expression Syntax

Once you have associated a page with a list controller, you can act on a set of records using expression language syntax. For example, to create a table of accounts, use the following markup:


```apex_page
<apex:page standardController="Account" recordSetVar="accounts" tabstyle="account" sidebar="false">
  <apex:pageBlock>
    <apex:pageBlockTable value="{!accounts}" var="acc">
      <apex:column value="{!acc.name}"/>
    </apex:pageBlockTable>
  </apex:pageBlock>
</apex:page>
```

This example uses the component `<apex:pageBlockTable>` to generate a table of data. The `value` attribute is set to the variable loaded by the standard list controller, `{!accounts}`, which is the list of records that `<apex:pageBlockTable>` loops through.

For each record in the list, `<apex:pageBlockTable>` assigns the record to the `acc` variable. Then, `<apex:pageBlockTable>` constructs a new row in the table, using the row defined by the `<apex:column>` component. The `<apex:column>` component uses the `acc` variable, which represents the current record, to pull out the field values for that record.

The resulting page that lists all the account names in your organization:

![Result of the example page.](https://developer.salesforce.com/media/salesforce-pages-developers-guide/pages_controller_std_sosc_sample_1.jpg)

When using a standard list controller, the returned records automatically sort on the first column of data defined by the current view. When using an extension or [custom list controller](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/controller/pages-custom-list-controller.md), you can control the sort method.

**note:** This page does not specify a filter in the request, so the page is displayed with the last used filter. For information on using filters with list controllers, see [List Views with Standard List Controllers](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-controller-sosc-list-views.md).

As with queries in the Lightning Platform API, you can use expression language syntax to retrieve data from related records. As with standard controllers, you can traverse up to five levels of child-to-parent relationships and one level of parent-to-child relationships.

## Access Records with IDs

In a typical page interaction, a user selects records from a list view before navigating to a page, and Visualforce sends them to the controller. You can also specify records manually by setting selected records directly on to the controller.

The standard list controller is based on the `StandardSetController Apex` class. Use the method `ApexPages.StandardSetController.setSelected()` to set the list of records from your Apex controller.

Let's look at some code. This example uses the markup from the earlier example to display Account names in a table. Then, it includes custom Apex code to request the specific records to display.

```apex
<apex:page standardController="Account" recordSetVar="accounts" extensions="MyControllerExtension">
  <apex:pageBlock >
    <apex:pageBlockTable value="{!accounts}" var="acc">
      <apex:column value="{!acc.name}"/>
    </apex:pageBlockTable>
  </apex:pageBlock>
</apex:page>

public with sharing class MyControllerExtension {
    private ApexPages.StandardSetController setController;

    public MyControllerExtension(ApexPages.StandardSetController setController) {
        this.setController = setController;
        
        Account [] records = [SELECT Id, Name FROM Account LIMIT 30];
        setController.setSelected(records);
    }
}


```

The standard list controller is based on the `StandardSetController` Apex class. To retrieve a list of records assigned to the list controller, use the method `ApexPages.StandardSetController.setSelected()`.

In the `MyControllerExtension`'s constructor, make a SOQL request to select the ID and Name from the Account object and limit the first 30 results. Then, define`setController.setSelected(records)` so that the records are selected on page load.

**note:** A standard list controller can return up to 10,000 records. Custom controllers can work with larger results sets. See [Working with Large Sets of Data](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/controller/pages-controller-readonly-context.md).

It’s also possible to pass a list of record IDs into a URL by including them as multiple query parameters. For example, a URL that has three Account IDs looks like:` /apex/pageName?ids=001xx00account1&ids=001xx00account2&ids=001xx00account3`.

Some browsers have a hard limit on the length of a URL. If your URL has too many IDs, then there is a greater chance of reaching that limit, causing your page to misbehave. Instead of manually including IDs in a URL string, it’s better to set the selected records on to the controller.

**See Also**  


-   [*SOQL and SOSL Reference*: Relationship Queries](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_relationships.htm)

