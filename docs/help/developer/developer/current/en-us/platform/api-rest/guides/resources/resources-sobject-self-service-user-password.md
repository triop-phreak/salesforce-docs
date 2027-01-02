---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7087ac65269a6418c40bbca72660432c0189611263c13458cd4921d11b6dfb6c
title: sObject Self-Service User Password
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/resources-sobject-self-service-user-password.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/resources-sobject-self-service-user-password.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0c458ea76f561fd5ccc84126a94f231b5122cd8c5d22fe1177c76db82ed11127
products:
  - Salesforce Platform
---

# sObject Self-Service User Password

Accesses self-service user passwords based on the specified user ID. Sets, resets, or gets the expiration status of a self-service user password based on the HTTP method. Use the GET method to retrieve a password’s expiration status, the POST method to set a password, or the DELETE method to initiate a password reset.

-   **[Get Self-Service User Password Expiration Status](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-sobject-self-service-user-password-get.md)**  


    Retrieves a self-service user’s password expiration status based on the specified user ID. A True or False value is returned in the response body. This resource is available in REST API version 24.0 and later.

-   **[Set Self-Service User Password](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-sobject-self-service-user-password-post.md)**  


    Sets a self-service user’s password based on the specified user ID. The password provided in the request body replaces the user’s existing password. This resource is available in REST API version 24.0 and later.

-   **[Reset Self-Service User Password](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-sobject-self-service-user-password-delete.md)**  


    Initiates a password reset for a self-service user based on the specified user ID. The user’s current password becomes invalid and the user receives an email with a password reset link. To log in again, the user must finish resetting their password. This resource is available in REST API version 24.0 and later.

-   **[Return Headers Using sObject Self-Service User Password](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-sobject-self-service-user-password-head.md)**  


    Returns only the headers that are returned by sending a GET request to the sObject Self-Service User Password resource. This operation allows you to see returned header values of the GET request before retrieving the content itself. This resource is available in REST API version 24.0 and later.


