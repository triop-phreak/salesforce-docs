---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 88c29ea6d16c4024bd123f3b2af8abe875407ff6c11e66c04aa2aef37335770b
title: To Test External Identity
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/access-management/test-external-identity-task.md
canonical_url: https://docs.mulesoft.com/access-management/test-external-identity-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a19cffb8feefc0d3eddf8f419eba292ee2b6284331fcf40aee3cb5b95c441dff
description: MuleSoft Documentation Site
products:
  - Access Management
latest: true
---
---
product: Access Management
version: master
---

# To Test External Identity

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

After configuring your organization’s external identity provider, test the integration. Obtain your
organization’s signin URL, for example:
`https:/anypoint.mulesoft.com/accounts/login/{organization-domain-name}` by following these steps:

1.  Sign in to Anypoint Platform using an account that has the Organization Administrator
    permission.

2.  Select **Access Management** from the ![gear icon](/mulesoft/current/en-us/access-management/_images/gear.svg) menu.

3.  In the Access Management navigation menu, click **Business Groups**.

4.  Click the name of your root organization.

5.  Click the **Settings** tab.

6.  Copy your organization name from the Domain Name field.

7.  Sign out of your Organization Administrator account in Anypoint Platform.

8.  Navigate to your organization’s signin URL.

    You are redirected to your identity provider.

9.  Sign in to your identity provider with a test user managed by your identity provider.

    After authenticating, you are redirected back to Anypoint Platform as an authenticated user.
