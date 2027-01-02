---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 690cabcf2767b5a55ae9851a6c9415a3ae61e1b9e09204fcd8d7cee2c7d9a544
title: Creating an Apex Server-Side Controller
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/controllers-server/controllers-server-apex-create.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-apex-create.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f10c8fac66812c742be8e538a8a503f285daf16742b9c697c2c25743a46cf13
products:
  - Salesforce Platform
---

# Creating an Apex Server-Side Controller

Use the Developer Console to create an Apex server-side controller.

1.  Open the Developer Console.

2.  Click **File** | **New** | **Apex Class**.

3.  Enter a name for your server-side controller.

4.  Click **OK**.

5.  Enter a method for each server-side action in the body of the class.

    Add the `@AuraEnabled` annotation to a method to expose it as a server-side action. Additionally, server-side actions must be `static` methods, and either `global` or `public`.

6.  Click **File** | **Save**.

7.  Open the component that you want to wire to the new controller class.

8.  Add a `controller` system attribute to the `<aura:component>` tag to wire the component to the controller. For example:

    
    ```nolang
    <aura:component controller="SimpleServerSideController">
    ```


**See Also**  


-   [*Salesforce Help*: Open the Developer Console](https://help.salesforce.com/HTViewHelpDoc?id=code_dev_console_opening.htm)
-   [Returning Data from an Apex Server-Side Controller](https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-apex-returning-data.md)
-   [AuraEnabled Annotation](https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-apex-auraenabled-annotation.md)
-   [Granting User Access for Apex Classes](https://developer.salesforce.com/docs/platform/aura-platform/apex/apex-grant-permission.md)
-   [Apex Class Considerations for Packages](https://developer.salesforce.com/docs/platform/aura-platform/apps/apps-packaging-apex.md)

