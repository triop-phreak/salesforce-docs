---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 78524697b662cdbb6ee2171e96c0e85e7bbb4b94aaedb5b27fb59657882ae3ef
title: Controller Methods
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/controller/pages-controller-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-controller-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b30953f1b63fe617f40222733d42bf695340d4a42190b9c584992403518c3e7
products:
  - Salesforce Platform
---

# Controller Methods

Visualforce markup can use the following types of controller extension and custom controller methods:

-   Action
-   Getter
-   Setter

## Action Methods

Action methods perform logic or navigation when a page event occurs, such as when a user clicks a button, or hovers over an area of the page. Action methods can be called from page markup by using `{! }` notation in the `action` parameter of one of the following tags:

-   [`<apex:commandButton>`](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/components/pages-compref-commandbutton.md) creates a button that calls an action
-   [`<apex:commandLink>`](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/components/pages-compref-commandlink.md) creates a link that calls an action
-   [`<apex:actionPoller>`](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/components/pages-compref-actionpoller.md) periodically calls an action
-   [`<apex:actionSupport>`](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/components/pages-compref-actionsupport.md) makes an event (such as “onclick”, “onmouseover”, and so on) on another, named component, call an action
-   [`<apex:actionFunction>`](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/components/pages-compref-actionfunction.md) defines a new JavaScript function that calls an action
-   [`<apex:page>`](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/components/pages-compref-page.md) calls an action when the page is loaded

For example, in the sample page in [Build a Custom Controller](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-controller-custom.md), the controller's `save` method is called by the `action` parameter of the `<apex:commandButton>` tag. Other examples of action methods are discussed in [Defining Action Methods](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/quick-start/advanced/pages-quick-start-controller-setter-methods.md).

## Getter Methods

Getter methods return values from a controller. Every value that is calculated by a controller and displayed in a page must have a corresponding getter method, including any Boolean variables. For example, in the sample page in [Build a Custom Controller](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-controller-custom.md), the controller includes a `getAccount` method. This method allows the page markup to reference the `account` member variable in the controller class with `{! }` notation. The `value` parameter of the `<apex:inputField>` tag uses this notation to access the account, and dot notation to display the account's name. Getter methods must always be named `getVariable`.

**important:** It’s a best practice for getter methods to be *idempotent*, that is, to not have side effects. For example, don’t increment a variable, write a log message, or add a new record to the database. Visualforce doesn’t define the order in which getter methods are called, or how many times they might be called in the course of processing a request. Design your getter methods to produce the same outcome, whether they are called once or multiple times for a single page request.

## Setter Methods

Setter methods pass user-specified values from page markup to a controller. Any setter methods in a controller are automatically executed before any action methods.

For example, the following markup displays a page that implements basic search functionality for Leads. The associated controller includes getter and setter methods for the search box input, and then uses the search text to issue a SOSL query when the user clicks **Go!**. Although the markup doesn’t explicitly call the search text setter method, it executes before the `doSearch` action method when a user clicks the command button:


```markup
<apex:page controller="theController">
   <apex:form>
      <apex:pageBlock mode="edit" id="block">
         <apex:pageBlockSection>
            <apex:pageBlockSectionItem>
               <apex:outputLabel for="searchText">Search Text</apex:outputLabel>
               <apex:panelGroup>
                  <apex:inputText id="searchText" value="{!searchText}"/>
                  <apex:commandButton value="Go!" action="{!doSearch}" 
                                      rerender="block" status="status"/>
               </apex:panelGroup>
            </apex:pageBlockSectionItem>
        </apex:pageBlockSection>
        <apex:actionStatus id="status" startText="requesting..."/>
        <apex:pageBlockSection title="Results" id="results" columns="1">
           <apex:pageBlockTable value="{!results}" var="l" 
                               rendered="{!NOT(ISNULL(results))}">
              <apex:column value="{!l.name}"/>
              <apex:column value="{!l.email}"/>
              <apex:column value="{!l.phone}"/>
           </apex:pageBlockTable>
        </apex:pageBlockSection>
      </apex:pageBlock>
   </apex:form>
</apex:page>
```

The following class is the controller for the page markup above:


```controller
public class theController {

    String searchText;
    List<Lead> results;

    public String getSearchText() {
        return searchText;
    }

    public void setSearchText(String s) {
        searchText = s;
    }

    public List<Lead> getResults() {
        return results;
    }

    public PageReference doSearch() {
        results = (List<Lead>)[FIND :searchText RETURNING Lead(Name, Email, Phone)][0];
        return null;
    }
}
```

While a getter method is always required to access values from a controller, it’s not always necessary to include a setter method to pass values into a controller. If a Visualforce component is bound to an sObject that is stored in a controller, the sObject's fields are automatically set if changed by the user, as long as the sObject is saved or updated by a corresponding action method. An example of this behavior is shown in the sample page in [Build a Custom Controller](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-controller-custom.md).

Setter methods must always be named `setVariable`.

**important:** It’s a best practice for setter methods to be *idempotent*, that is, to not have side effects. For example, don’t increment a variable, write a log message, or add a new record to the database. Visualforce doesn’t define the order in which setter methods are called, or how many times they might be called in the course of processing a request. Design your setter methods to produce the same outcome, whether they are called once or multiple times for a single page request.

## Getting and Setting Data with a Custom Extension or Controller

There is no guaranteed order in which Apex methods and variables are processed by a controller extension or custom controller. Therefore, do not allow controller and extension classes to rely on another method being run, call that method directly. This applies specifically to setting variables and accessing data from the database.

For example, in the following custom controller, the first method, `getContactMethod1`, always returns the correct value because it doesn’t assume that the contact variable `c` already exists. The second method, `getContactMethod2`, however, sometimes returns the correct value, but not every time if `c` hasn’t yet been set.


```controller
public class conVsBad {
    Contact c;

    public Contact getContactMethod1() {
        if (c == null) c = [SELECT Id, Name FROM Contact LIMIT 1];
        return c;
    }

    public Contact getContactMethod2() {
        return c;
    }
}
```

The following custom controller has the exact same methods. However, `getContactMethod2` calls `contactMethod1`, so the variable `c` is always set, and always contains the correct value when returned.


```controller
public class conVsGood {
    Contact c;

    public Contact getContactMethod1() {
        if(c == null) c = [SELECT Id, Name FROM Contact LIMIT 1];
        return c;
    }

    public Contact getContactMethod2() {
        return getContactMethod1();
    }
}
```

The following markup shows two pages that call these controllers. The Visualforce markup is identical, only the controller name is changed:


```markup
<apex:page controller="conVsGood">
    getContactMethod2(): {!contactMethod2.name}<br/>
    getContactMethod1(): {!contactMethod1.name}
</apex:page>
```


```markup
<apex:page controller="conVsBad">
    getContactMethod2(): {!contactMethod2.name}<br/>
    getContactMethod1(): {!contactMethod1.name}
</apex:page>
```

