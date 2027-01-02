---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e5f9d29773926c852497f735073e1bbdf73da22ac00db742e4735c3c11feaf29
title: Environment Hub Best Practices
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/environment-hub-best-practice.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/environment-hub-best-practice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b8b17b685c5df49ee8a4127fa5f790a006e4909eb71135e7a904042e02093e8f
products:
  - AppExchange
---

# Environment Hub Best Practices

Follow these guidelines and best practices when you use the Environment Hub.

|Required Editions|
|-----------------|
|Available in: both Salesforce Classic ([not available in all orgs](https://help.salesforce.com/s/articleView?id=xcloud.overview_edition_lex_only.htm&type=5)) and Lightning Experience|
|Available in: **Enterprise**, **Performance**, and **Unlimited** Editions|

-   If you’re an admin or developer, choose the org that your team uses most frequently as your hub org. If you’re an ISV partner, the Environment Hub is already installed in your Partner Business Org.
-   Because each member org is a standard object (of type EnvironmentHubMember), you can modify its behavior or access it programmatically. For example, you can create custom fields, set up workflow rules, or define user mappings and enable single sign-on using the API for any member org.
-   Decide on a strategy for enabling SSO access based on your company’s security requirements. Then choose the SSO method (explicit mapping, Federation ID, or custom formula) that meets your needs.
-   SSO doesn’t work for newly added users or for user mappings defined in a sandbox org. Only add users, edit user information, or define SSO user mappings in the parent org for the sandbox.
-   The Environment Hub connected app is for internal use only. Don’t enable it for any profiles. Unless advised by Salesforce, don’t delete the connected app or adjust its settings.

