---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7fbc7bbed437eb75fa1e86314441d5fe45a0601d1e515b386c31dbfa169934ed
title: Using Standard Controller Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/controller-std/pages-controller-std-actions.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-controller-std-actions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 071c068711baca68e25738de140b7bcb1a24d8410f4d2db0d39199deda81ebea
products:
  - Salesforce Platform
---

# Using Standard Controller Actions

Action methods perform logic or navigation when a page event occurs, such as when a user clicks a button, or hovers over an area of the page. Action methods can be called from page markup by using `{! }` notation in the `action` parameter of one of the following tags:

-   [`<apex:commandButton>`](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/components/pages-compref-commandbutton.md) creates a button that calls an action
-   [`<apex:commandLink>`](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/components/pages-compref-commandlink.md) creates a link that calls an action
-   [`<apex:actionPoller>`](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/components/pages-compref-actionpoller.md) periodically calls an action
-   [`<apex:actionSupport>`](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/components/pages-compref-actionsupport.md) makes an event (such as “onclick”, “onmouseover”, and so on) on another, named component, call an action
-   [`<apex:actionFunction>`](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/components/pages-compref-actionfunction.md) defines a new JavaScript function that calls an action
-   [`<apex:page>`](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/components/pages-compref-page.md) calls an action when the page is loaded

The following table describes the action methods that are supported by all standard controllers. You can associate these actions with any Visualforce component that includes an `action` attribute.

|Action|Description|
|------|-----------|
|`save`|Inserts a new record or updates an existing record if it’s currently in context. After this operation is finished, the `save` action returns the user to the original page (if known), or navigates the user to the detail page for the saved record.|
|`quicksave`|Inserts a new record or updates an existing record if it’s currently in context. Unlike the `save` action, this page doesn’t redirect the user to another page.|
|`edit`|Navigates the user to the edit page for the record that is currently in context. After this operation is finished, the `edit` action returns the user to the page where the user originally invoked the action.|
|`delete`|Deletes the record that is in context. After this operation is finished, the `delete` action either refreshes the page or sends the user to tab for the associated object.|
|`cancel`|Aborts an edit operation. After this operation is finished, the `cancel` action returns the user to the page where the user originally invoked the edit.|
|`list`|Returns a PageReference object of the standard list page, based on the most recently used list filter for that object. For example, if the standard controller is `contact`, and the last filtered list that the user viewed is New Last Week, the contacts created in the last week are displayed.|

For example, the following page allows you to update an account. When you click **Save**, the `save` action is triggered on the standard controller, and the account is updated.


```markup
<apex:page standardController="Account">
  <apex:form>
    <apex:pageBlock title="My Content" mode="edit">
      <apex:pageBlockButtons>
        <apex:commandButton action="{!save}" value="Save"/>
      </apex:pageBlockButtons>
      <apex:pageBlockSection title="My Content Section" columns="2">
        <apex:inputField value="{!account.name}"/>
        <apex:inputField value="{!account.site}"/>
        <apex:inputField value="{!account.type}"/>
        <apex:inputField value="{!account.accountNumber}"/>
      </apex:pageBlockSection>
    </apex:pageBlock>
  </apex:form>
</apex:page>
```

**note:** Remember, for this page to display account data, the ID of a valid account record must be specified as a query parameter in the URL for the page. For example:

```nolang
https://MyDomain_login_URL/apex/myPage?id=001x000xxx3Jsxb
```

[Displaying Field Values with Visualforce](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/quick-start/pages-quick-start-display-field-values.md) has more information about retrieving the ID of a record.

**note:** Command buttons and links that are associated with `save`, `quicksave`, `edit`, or `delete` actions in a standard controller are rendered only if the user has the appropriate permissions. Likewise, if no particular record is associated with a page, command buttons and links associated with the `edit` and `delete` actions aren’t rendered.

