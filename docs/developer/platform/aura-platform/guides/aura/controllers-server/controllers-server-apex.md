---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d9896ee57d62966b87684fef1309163805b5407c8e088f82e6df406a35e7457f
title: Apex Server-Side Controller Overview
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/controllers-server/controllers-server-apex.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-apex.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cf87e0edcc46f3c2efd3c7576b007b384e44b7165b8953d35c56a966409e1e5d
products:
  - Salesforce Platform
---

# Apex Server-Side Controller Overview

Create a server-side controller in Apex and use the `@AuraEnabled` annotation to enable access to the controller method.

Only methods that you have explicitly annotated with `@AuraEnabled` are exposed. Calling server-side actions aren’t counted against your org’s API limits. However, your server-side controller actions are written in Apex, and as such are subject to all the usual Apex limits. Apex limits are applied per action.

This Apex controller contains a `serverEcho` action that prepends a string to the value passed in.


```apex_code
public with sharing class SimpleServerSideController {

    //Use @AuraEnabled to enable client- and server-side access to the method
    @AuraEnabled
    public static String serverEcho(String firstName) {
        return ('Hello from the server, ' + firstName);
    }
}
```

In addition to using the `@AuraEnabled` annotation, your Apex controller must follow these requirements.

-   Methods must be `static` and marked `public` or `global`. Non-static methods aren’t supported.
-   If a method returns an object, instance methods that retrieve the value of the object’s instance field must be `public`.
-   Use unique names for client-side and server-side actions in a component. A JavaScript function (client-side action) with the same name as an Apex method (server-side action ) can lead to hard-to-debug issues. In debug mode, the framework logs a browser console warning about the clashing client-side and server-side action names.

**tip:** Don’t store component state in your controller (client-side or server-side). Store state in a component’s client-side attributes instead.

For more information, see Classes in the [Apex Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/).

**See Also**  


-   [Calling a Server-Side Action](https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-actions-call.md)
-   [Creating an Apex Server-Side Controller](https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-apex-create.md)
-   [AuraEnabled Annotation](https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-apex-auraenabled-annotation.md)
-   [Apex Class Considerations for Packages](https://developer.salesforce.com/docs/platform/aura-platform/apps/apps-packaging-apex.md)

