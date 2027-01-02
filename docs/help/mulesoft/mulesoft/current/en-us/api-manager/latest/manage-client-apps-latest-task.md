---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: de226c1d56e52e38df42c3f27e5f662b8b2db13b47cd266a6a4ee73767e0da03
title: Approve or Reject Access Requests
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/api-manager/latest/manage-client-apps-latest-task.md
canonical_url: https://docs.mulesoft.com/api-manager/latest/manage-client-apps-latest-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ded05b02b75bc70fddbec1ea1836361ab6a2956140a4576dc25b3181ac34c1b0
description: MuleSoft Documentation Site
products:
  - API Manager
release: 2.x
latest: true
---
---
product: API Manager
version: 2.x
is-latest-version: true
keywords: grant access, api, contracts
---

# Approve or Reject Access Requests

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

After users [request access](https://docs.mulesoft.com/exchange/to-request-access) to your API instance from Anypoint
Exchange, you can manually approve or reject requests from API Manager.

## Task Prerequisite

To manually approve or reject requests, you must have:

- Configured the SLA tier for the application

- The Organization Administrator, API Manager Environment Administrator, or the Manage Contracts
  permission

## Manually Approve Requests

To approve or reject requests to access your API:

1.  Navigate to **Anypoint Platform** > **API Manager**.

2.  In **API Administration**, click the name of the API instance to which you are requesting
    access.

3.  Click **Contracts**.

    The request appears.

4.  Click either **Approve** or **Reject** to approve or reject the access request, respectively.

## See Also

- [Request Access to API Instances from Exchange](https://docs.mulesoft.com/exchange/to-request-access)

- [Remove API Instance Contracts](https://docs.mulesoft.com/api-manager/latest/remove-client-app-latest-task)

- [Obtain Client ID and Client Secret Credentials of a Client Application](https://docs.mulesoft.com/api-manager/latest/access-client-app-id-task)
