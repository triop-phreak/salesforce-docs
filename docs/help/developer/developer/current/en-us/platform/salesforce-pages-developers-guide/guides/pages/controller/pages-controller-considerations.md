---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 371d6f9eeedea103340406bca5ac42b63f91c359ac8cab8b3a390a086ff2253b
title: Considerations for Creating Custom Controllers and Controller Extensions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/controller/pages-controller-considerations.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-controller-considerations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 21722645c42787abe2fcce82f6d460cf3eeaf1fc8e178d6d008a0c6920b4a63e
products:
  - Salesforce Platform
---

# Considerations for Creating Custom Controllers and Controller Extensions

Note the following considerations when creating controller extensions and custom controllers.

-   Unless a class has a method defined as `webService`, custom extension and controller classes and methods are generally defined as `public`. If a class includes a web service method, it must be defined as `global`.
-   Use sets, maps, or lists when returning data from the database. This makes your code more efficient because the code makes fewer trips to the database.
-   The Apex governor limits for Visualforce controller extensions and custom controllers are the same as the limits for anonymous block or WSDL methods. For more information about governor limits, see [Execution Governors and Limits](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/apex/pages-apex-governor-limits.md) in the Appendix.
-   If you’re building a custom controller or controller extension, be careful that you don’t inadvertently expose sensitive data that would normally be hidden from users. Consider using the `with sharing` keywords on class definitions to enforce permissions. Also be careful using Web services, which are secured as top-level entry points by the profile, but execute in the system context once they are initiated.
-   Apex methods and variables aren’t instantiated in a guaranteed order. For more information, see [Controller Methods](https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-controller-methods.md).
-   You can’t use data manipulation language (DML) operations in a “getxxx” method in a controller. For example, if your controller had a `getName` method, you could not use `insert` or `update` in the method to create an object.
-   You can’t use data manipulation language (DML) operations in a constructor method in a controller.
-   You can’t use the `@future` annotation in a “getxxx” or “setxxx” method in a controller, or in the constructor for a controller.
-   Primitive Apex data types such as String or Integer are passed by value to the component’s controller.
-   Non-primitive Apex data types such as lists and sObjects are passed by reference to component’s controller. This means that if component’s controller changes the name of an account, the changes are available in page’s controller.
-   Don’t use the `PageReference.getContent()` or `PageReference.getContentAsPDF()` methods to retrieve the output of a different Visualforce page with the same controller and controller extensions. Doing so can cause unexpected problems that are difficult to debug. Instead, pass the base URL of the destination page.

    ```apex
    new PageReference(Site.getBaseUrl() + 
        '/apex/VisualforcePageName').getContentAsPdf();
    ```

-   If your org uses person accounts

    -   When referencing an account record’s `name` field with a custom controller using the `<apex:inputField>`, `<apex:outputField>`, or `<apex:column>` components you must specify `isPersonAccount` in your query.
    -   If you create a new account and set `name`, the record will be a business account. If you create a new account and set `lastname`, it will be a person account.
    -   As a best practice, create a custom name formula field that will render properly for both person accounts and business accounts, then use that field instead of the standard field in your Visualforce pages.
    -   If you plan on including your Visualforce page in a Salesforce AppExchange package, in your controller or controller extension, you cannot explicitly reference fields that exist only in a person account.

