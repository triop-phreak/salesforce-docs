---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: cabb2e4ac2f7202b830ec07cb90b2042b79fd117af234fb2691f618261f93c69
title: Obtaining the Client Credentials of a Registered Client Application
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/api-manager/latest/access-client-app-id-task.md
canonical_url: https://docs.mulesoft.com/api-manager/latest/access-client-app-id-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 24bfcde44e78a14a5f87f0f0091a4b2a5cde68cf1399266af3a494bd7e15259d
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
---

# Obtaining the Client Credentials of a Registered Client Application

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

As the owner of a [registered client application](https://docs.mulesoft.com/exchange/to-request-access), you are
occasionally required to provide your client ID and client secret when accessing an API, after a
contract is created between your application and an API.

You are required to provide the client ID and client secret credentials depending on the policies
applied to that API. For example, if the API owner has applied the Client ID Enforcement policy, you
must provide your application’s client ID and, optionally, its client secret to access the API.

You must have the Organization Administrator privileges of the root organization, or must be the
owner of the client application to access the credentials.

To obtain the credentials of a client application:

1.  Go to **Anypoint Platform** > **API Manager**.

2.  Click **Client Applications**.

3.  From the details pane, click the application for which you want to view the client credentials.

    The client ID and client secret credentials for the selected application appear in the window.

4.  Alternatively, if you need to obtain only the client ID of the registered client application,
    select the correct version of the API and click **Contracts**.

    As an Application Owner, if you do not have access to API Manager, you can view the
    [application credentials](https://docs.mulesoft.com/exchange/about-my-applications) in Exchange.

5.  To view the details, click the specific API contract.

## See Also

- [Registering a Client Application](https://docs.mulesoft.com/exchange/to-request-access)
  [https://docs.mulesoft.com/exchange/about-my-applications](https://docs.mulesoft.com/exchange/about-my-applications)
