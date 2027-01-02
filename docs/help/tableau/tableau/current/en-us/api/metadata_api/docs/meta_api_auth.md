---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 57cbce8d724582212e456adc4aaae0f6d15e411a8c8053d1dbc5b6c151330a51
title: How to Authenticate
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/docs/meta_api_auth.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/docs/meta_api_auth.html
source_site: help.tableau.com
content_type: documentation
content_hash: 434a6a6670c0fb04565b19b7b84f9dc95c3e776f8bc17c700c018857765b9b19
description: Documentation for the Tableau Metadata API
---
# How to Authenticate

  

There are two primary ways you can use the Tableau Metadata API:

- **Interactively through GraphiQL**. GraphiQL is an in-browser query tool. For more information, see [Explore the GraphQL schema using GraphiQL](https://help.tableau.com/current/api/metadata_api/en-us/docs/meta_api_start.html#explore-the-graphql-schema-using-graphiql).
- **Programmatically through the GraphQL endpoint**: For this, you need to get an authentication token, as described in the [Authenticate using Tableau REST API](#signin) method.

Tableau Cloud and Tableau Server have different requirements for accessing the Metadata API. Tableau Cloud requires Data Management to access the Metadata API, but Tableau Server does not. This requirement started with Tableau Cloud October 2026. If you were using the Metadata API without Data Management at that time, you can continue doing so until June 2027.

- **If licensed with Data Management:** You can start using the GraphiQL tool immediately or review the section below to learn how to get an authentication token so you can programmatically use the Metadata API.
- **If Tableau Server is _not_ licensed with Data Management:** After the Metadata API has been enabled, review the section below to learn how to get an authentication token so you can programmatically use the Metadata API.

**In this section**

## Authenticate through Sign In method

The Metadata API requires that you send an authentication token with each query sent. The token lets Tableau Cloud or Tableau Server verify your identity and makes sure that you’re signed in. To get a token, you can call the Sign In method, in one of three ways, using the Tableau REST API versions 3.6 or later.

### Sign in using a personal access token (PAT)

Refer to [Make a Sign In Request with a Personal Access Token \[↗\]](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_concepts_auth.htm#make-a-sign-in-request-with-a-personal-access-token) in the Tableau REST API Help for more information.

### Sign in using a JSON web token (JWT)

Starting in Tableau Cloud October 2023 / Server 2023.3, the Metadata API respects credentials tokens that were obtained via a JSON web token (JWT) and Tableau connected apps.

Set scope (scp) in the JWT to “tableau:content:read”. The permissions of the user in the JWT determine query results.

Refer to [Make a Sign In Request with a JWT \[↗\]](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_concepts_auth.htm#make-a-sign-in-request-with-jwt) in the Tableau REST API Help for more information on using a JWT to create a credentials token that you can use with the Metadata API.

### Sign in using username and password

Refer to [Make a Sign In Request with Username and Password \[↗\]](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_concepts_auth.htm#make-a-sign-in-request-with-username-and-password) in the Tableau REST API Help for more information.

For more information about token expiration, changing the token timeout value, and more, see [Using the Authentication Token In Subsequent Calls \[↗\]](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_concepts_auth.htm#using_auth_token) topic in the Tableau REST API Help.