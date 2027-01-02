---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80f66ca0dba40aace664a214dd10f25350a803c924c9013cfd32a165e0fada04
title: Apex in AJAX
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/invokingapex/apex-and-ajax.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-and-ajax.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 64301cfeff8695fad8b7781c10a42d1f45a689d462f58772adf63b65fd2c2486
products:
  - Salesforce Platform
---

# Apex in AJAX

The AJAX toolkit includes built-in support for invoking Apex through anonymous blocks or public `webservice` methods.

To invoke Apex through anonymous blocks or public `webservice` methods, include the following lines in your AJAX code:



```javascript
<script src="/soap/ajax/68.0/connection.js" type="text/javascript"></script>
<script src="/soap/ajax/68.0/apex.js" type="text/javascript"></script>
```

**note:** For AJAX buttons, use the alternate forms of these includes.

To invoke Apex, use one of the following two methods:

- Execute anonymously via `sforce.apex.executeAnonymous (`_script_`)`. This method returns a result similar to the API's result type, but as a JavaScript structure.
- Use a class WSDL. For example, you can call the following Apex class:

  

  ```apex
  global with sharing class myClass {
      webservice static Id makeContact(String lastName, Account a) {
          Contact c = new Contact(LastName = lastName, AccountId = a.Id);
          return c.id;
      }
  }
  ```

  By using the following JavaScript code:

  

  ```apex
  var account = sforce.sObject("Account");
  var id = sforce.apex.execute("myClass","makeContact",
                               {lastName:"Smith",
                                a:account});
  ```

  The `execute` method takes primitive data types, sObjects, and lists of primitives or sObjects.

  To call a webservice method with no parameters, use `{}` as the third parameter for `sforce.apex.execute`. For example, to call the following Apex class:

  

  ```apex
  global with sharing class myClass{
     webservice static String getContextUserName() {
          return UserInfo.getFirstName();
     }
  }

  ```

  Use the following JavaScript code:

  

  ```apex
  var contextUser = sforce.apex.execute("myClass", "getContextUserName", {});

  ```

  **note:** If a namespace has been defined for your organization, you must include it in the JavaScript code when you invoke the class. For example, to call the _myClass_, the JavaScript code from above would be rewritten as follows:

  

  ```apex
  var contextUser = sforce.apex.execute("myNamespace.myClass", "getContextUserName", {});

  ```

  To verify whether your organization has a namespace, log in to your Salesforce organization and from Setup, enter `Packages` in the `Quick Find` box, then select **Packages**. If a namespace is defined, it’s listed under Developer Settings.

  For more information on the return datatypes, see [Data Types in AJAX Toolkit](https://developer.salesforce.com/docs/atlas.en-us.ajax.meta/ajax/sforce_api_ajax_datatypes.htm)

Use the following line to display a window with debugging information:



```apex
sforce.debug.trace=true;
```
