---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 83764a321dd0fa5c83200a2384e5da4257a5ca9e9789f1a679b1ab97fabea00e
title: Order of Execution for Visualforce Page Postback Requests
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/controller/pages-controller-postback-request.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-controller-postback-request.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d8cf37f4fa8cb353b86bdda92f9f352e3fa89656e06eced987d7a4b7007dcdc
products:
  - Salesforce Platform
---

# Order of Execution for Visualforce Page Postback Requests

Learn how a Visualforce page interacts with a controller extension or a custom controller class during a postback request.

A postback request is made when user interaction requires a page update, such as when a user clicks on a **Save** button and triggers a save action.

![A diagram of how a Visualforce page interacts with a controller extention or a custom controller class during a postback request](https://developer.salesforce.com/media/salesforce-pages-developers-guide/postback_request.png)

1.  During a postback request, the view state is decoded and used as the basis for updating the values on the page.

    **note:** A component with the `immediate` attribute set to `true` bypasses this phase of the request. In other words, the action executes, but no validation is performed on the inputs and no data changes on the page. See [Use the immediate Attribute Carefully](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/best-practices/best-practices-performance/pages-best-practices-perf-immediate-attr.md).

2.  After the view state is decoded, expressions are evaluated and set methods on the controller and any controller extensions, including set methods in controllers defined for custom components, are executed.

    These method calls do not update the data unless all methods are executed successfully. For example, if one of the methods updates a property and the update is not valid due to validation rules or an incorrect data type, the data is not updated and the page redisplays with the appropriate error messages.

3.  The action that triggered the postback request is executed. If that action completes successfully, the data is updated. If the postback request returns the user to the same page, the view state is updated.

    **note:** The `action` attribute on the `<apex:page>` component is not evaluated during a postback request. It is only evaluated during a get request.

4.  The resulting HTML is sent to the browser.

If the postback request indicates a page redirect and the redirect is to a page that uses the same controller and a proper subset of controller extensions of the originating page, a postback request is executed for that page. Otherwise, a get request is executed for the page. If the postback request contains an `<apex:form>` component, only the ID query parameter on a postback request is returned.

**tip:** You can use the `setRedirect` attribute on a `pageReference` to control whether a postback or get request is executed. If `setRedirect` is set to true, a get request is executed. Setting it to false does not ignore the restriction that a postback request will be executed if and only if the target uses the same controller and a proper subset of extensions. If `setRedirect` is set to false, and the target does not meet those requirements, a get request will be made.

Once the user is redirected to another page, the view state and controller objects are deleted.

For a specific example of a postback request, see [Order of Execution Example](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-controller-lifecycle-example.md).

