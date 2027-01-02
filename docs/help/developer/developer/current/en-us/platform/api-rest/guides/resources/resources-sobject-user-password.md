---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a7d6fe1b7413297d351bae00734b8cd6b4dde5eb482ccc2c501ab954b5b67a0
title: sObject User Password
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/resources-sobject-user-password.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/resources-sobject-user-password.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41a90caeaf66616202aab57f2116ee03f1541555d8583fc06aea91e9cd88147e
products:
  - Salesforce Platform
---

# sObject User Password

Accesses user passwords based on the specified user ID. Sets, resets, or gets the expiration status of a user password based on the HTTP method. Use the GET method to retrieve a password’s expiration status, the POST method to set a password, or the DELETE method to initiate a password reset.

-   **[Get User Password Expiration Status](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-sobject-user-password-get.md)**  


    Gets a user’s password expiration status based on the specified user ID. A True or False value is returned in the response body. This resource is available in REST API version 24.0 and later.

-   **[Set User Password](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-sobject-user-password-post.md)**  


    Sets a user’s password based on the specified user ID. The password provided in the request body replaces the user’s existing password. This resource is available in REST API version 24.0 and later.

-   **[Reset User Password](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-sobject-user-password-delete.md)**  


    Initiates a password reset for a user based on the specified user ID. The user’s current password becomes invalid and the user receives an email with a password reset link. To log in again, the user must finish resetting their password. This resource is available in REST API version 24.0 and later.

-   **[Return Headers Using sObject User Password](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-sobject-user-password-head.md)**  


    Returns only the headers that are returned by sending a GET request to the sObject User Password resource. This operation allows you to see returned header values of the GET request before retrieving the content itself. This resource is available in REST API version 24.0 and later.


