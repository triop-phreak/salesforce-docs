---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f9415312febb35bf5543f3a9df3b7cbb2c970695112f3ec14705807982de5f85
title: Working with Lightning Platform Canvas
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/sforce-api-console-canvas.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-canvas.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c57cd7b879e302d837a473c2b498fdbfc1890ee62f6dec577e418e5702f45ce
products:
  - Service Cloud
---

# Working with Lightning Platform Canvas

To integrate the Salesforce Console with external applications that require authentication methods, such as signed requests or OAuth 2.0 protocols, Salesforce recommends you use Lightning Platform Canvas.

Lightning Platform Canvas and the Salesforce Console Integration Toolkit are similar—they’re a set of tools and JavaScript APIs that developers can use to add third-party systems to Salesforce. However, one of the benefits of Lightning Platform Canvas, is the ability to choose authentication methods. For more information, see the *Lightning Platform Canvas Developer’s Guide*.

**note:** For a canvas app to appear in a console, you must add it to the console as a custom console component.

When developing a canvas app, and you want to include functionality from the Salesforce Console Integration Toolkit, do the following:

1.  Include the console integration toolkit API in `index.jsp`.
2.  If your console has an allowlist for domains, add the domain of your canvas app to the allowlist.
3.  Call `Sfdc.canvas.client.signedrequest()` to store the signed request needed by the console integration toolkit API. For example, if the Lightning Platform Canvas method of authentication is a signed request, do the following:

    ```javascript
    Sfdc.canvas.client.signedrequest('<%=signedRequest%>')
    ```

    If the Lightning Platform Canvas method of authentication is OAuth, do the following in the callback function used to get the context as shown in “Getting Context in Your Canvas App” in the *Lightning Platform Canvas Developer’s Guide*:

    ```javascript
    Sfdc.canvas.client.signedrequest(msg)
    ```


Consider the following when working with the Salesforce Console Integration Toolkit and canvas apps:

-   The console integration toolkit API script depends on the signed request and should be added after the call to `Sfdc.canvas.client.signedrequest()` has executed. We recommend that you load the scripts dynamically.
-   To retrieve the entity ID of the record that is associated with the canvas sidebar component, do the following:

    ```javascript
    // Get signedRequest
    var signedRequest = Sfdc.canvas.client.signedrequest();
    var parsedRequest = JSON.parse(signedRequest);
    // get the entity Id that is associated with this canvas sidebar component.
    var entityId = parsedRequest.context.environment.parameters.entityId;
    ```

-   To retrieve the `entityId` for OAuth, do the following:

    ```javascript
    var entityId = msg.payload.environment.parameters.entityId;
    ```

    To see an example on how to retrieve `msg.payload`, see the *Lightning Platform Canvas Developer’s Guide*.


**See Also**  


-   [*Salesforce Canvas Developer Guide*: Getting Context in Your Canvas App](https://developer.salesforce.com/docs/atlas.en-us.platform_connect.meta/platform_connect/canvas_app_getting_context_code_example.htm)
-   [*Salesforce Help*: Add Console Components to Apps in Salesforce Classic](https://help.salesforce.com/HTViewHelpDoc?id=console2_components_create_app.htm)
-   [*Salesforce Help*: Allow Domains for a Salesforce Console in Salesforce](https://help.salesforce.com/apex/HTViewHelpDoc?id=console2_allow_domains.htm)

