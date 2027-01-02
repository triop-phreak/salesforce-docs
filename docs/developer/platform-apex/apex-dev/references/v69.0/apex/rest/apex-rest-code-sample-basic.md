---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 270ee0ebe7d50a12b99021b6af560e09db39de935def400c933c3a3add9eaf08
title: Apex REST Basic Code Sample
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/rest/apex-rest-code-sample-basic.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-rest-code-sample-basic.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce49dfd06bcfa0b66c789603bb7431a656cfb4000c2048d5da007c5a325b19ff
products:
  - Salesforce Platform
---

# Apex REST Basic Code Sample

This sample shows how to implement a simple REST API in Apex with three HTTP request methods to delete, retrieve, and update a record.

For more information about authenticating with `cURL`, see the [Quick Start](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/quickstart.htm) section of the _REST API Developer Guide_.

1.  Create an Apex class in your instance from Setup. Enter `Apex Classes` in the `Quick Find` box, select **Apex Classes**, and then click **New**. Add this code to the new Apex class:

    

    ```apex
    @RestResource(urlMapping='/Account/*')
    global with sharing class MyRestResource {

        @HttpDelete
        global static void doDelete() {
            RestRequest req = RestContext.request;
            RestResponse res = RestContext.response;
            String accountId = req.requestURI.substring(req.requestURI.lastIndexOf('/')+1);
            Account account = [SELECT Id FROM Account WHERE Id = :accountId WITH USER_MODE];
            delete as user account;
        }

        @HttpGet
        global static Account doGet() {
            RestRequest req = RestContext.request;
            RestResponse res = RestContext.response;
            String accountId = req.requestURI.substring(req.requestURI.lastIndexOf('/')+1);
            Account result = [SELECT Id, Name, Phone, Website FROM Account WHERE Id = :accountId WITH USER_MODE];
            return result;
        }

      @HttpPost
        global static String doPost(String name,
            String phone, String website) {
            Account account = new Account();
            account.Name = name;
            account.phone = phone;
            account.website = website;
            insert as user account;
            return account.Id;
        }
    }
    ```

2.  To call the `doGet` method from a client, open a command-line window and execute the following `cURL` command to retrieve an account by ID:

    `curl -H "Authorization: Bearer`_sessionId_`" "https://`_instance_`.salesforce.com/services/apexrest/Account/`_accountId_`"`

    - Replace _sessionId_ with the `<sessionId>` element that you noted in the login response.
    - Replace _instance_ with your `<serverUrl>` element.
    - Replace _accountId_ with the ID of an account which exists in your organization.
      After calling the `doGet` method, Salesforce returns a JSON response with data such as the following, where _accountId_ is a placeholder value:

    

    ```nolang
    {
      "attributes" :
        {
          "type" : "Account",
          "url" : "/services/data/v22.0/sobjects/Account/accountId"
        },
      "Id" : "accountId",
      "Name" : "Acme"

    }
    ```

    **note:** The `cURL` examples in this section don't use a namespaced Apex class so you don’t see the namespace in the URL.

3.  Create a file called `account.txt` to contain the data for the account you will create in the next step.

    

    ```apex
    {
      "name" : "Wingo Ducks",
      "phone" : "707-555-1234",
      "website" : "www.wingo.ca.us"
    }
    ```

4.  Using a command-line window, execute the following `cURL` command to create a new account, where `sessionId` and `instance` are placeholder values:

    `curl -H "Authorization: Bearer`_sessionId_`" -H "Content-Type: application/json" -d @account.txt "https://`_instance_`.salesforce.com/services/apexrest/Account/"`

    After calling the `doPost` method, Salesforce returns a response with data such as the following, where _accountId_ is the ID of the account you just created with the POST request:

    

    ```apex
    "accountId"
    ```

5.  Using a command-line window, execute the following `cURL` command to delete an account by specifying the ID, where `sessionId`, `instance`, and `accountId` are placeholder values:

    `curl —X DELETE —H "Authorization: Bearer`_sessionId_`" "https://`_instance_`.salesforce.com/services/apexrest/Account/`_accountId_`"`
