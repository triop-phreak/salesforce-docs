---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95ae3c7e15446978e2242b8827bd4487ada1bcddb8a5c28783caba8a889c53fb
title: Notify Users and Customers About a My Domain Change
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/domain_name_plan_comms.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.domain_name_plan_comms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7cd220bdf1169ba36d2f7857ec196e7fa23105b6b620d1efbc80f1edbab5a400
description: A My Domain change can impact users who log in to your Salesforce org, and it can impact external users, such as visitors to your Experience Cloud sites. Review recommendations about communicating to these groups before and after you deploy the change.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Notify Users and Customers About a My Domain Change

A My Domain change can impact users who log in to your Salesforce org, and it can impact external users, such as visitors to your Experience Cloud sites. Review recommendations about communicating to these groups before and after you deploy the change.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and<strong> Developer</strong> Editions</td></tr></tbody></table>

In this topic, we refer to end users, customers, and partners. Let’s clarify the definition of each group.

- End users—Users who log in to your Salesforce org. For example, sales reps, account executives, support representatives, and admins. When possible, include some of these users in your testing.
- Customers—External users who access your Salesforce org data through external-facing sites and functionality. For example, users who visit your Experience Cloud site to shop for your products, to search for job postings at your company, or to search an externally exposed inventory. Customers can be authenticated or unauthenticated. In other words, some guests log in to your site, and some access the site without logging in.
- Partners—External users or companies that interface with your Salesforce org’s data. Their interaction can occur through APIs, interfaces, or apps. For example, you can choose to allow a partner to view your Contact data so that they can scrub the address data for accuracy. Or you can allow an external system to provide sales leads.

## Before Your My Domain Change

A change to your My Domain name can impact end users, customers, and partners. To keep your business running smoothly on Salesforce, notify these groups about the change in advance.

When your Salesforce org URLs change, login processes, authentication methods, and commonly visited pages can change. A new URL can require end users and customers to update their bookmarks. If your site URLs change, a marketing or communication campaign can help customers transition to the new site. To keep all the existing functionality working, give your partners plenty of notice and include them in your testing.

End users—Here are the key points to communicate to your end users before you deploy My Domain change.

- Key logistics such as the target time frame for the change, when you expect to complete testing, and the notification process for completion.
- The visible changes. For example, login page or login URL changes and URL changes.
- Anyone logged in to Salesforce when the My Domain change is deployed can be logged out. If a user is logged out, they can log back in again.
- Connections to Salesforce are reset when you deploy the My Domain change. This includes features delivered by managed packages that log in to Salesforce in the background. Notify users that features that connect to Salesforce can stop working, and that they can see prompts to reconnect. If possible, include the known features that require the user to reconnect or reauthenticate.
- Instruct admins to verify that they can log in without authentication features such as single sign-on (SSO) or security keys before the change. For example, they can authenticate via a username and password with a second factor of Salesforce Authenticator.
- If your My Domain login URL or site URL changes, inform users that they can re-register their built-in authenticator or security key when they log in after the change. And recommend that users register or verify a back-up authentication method, such as Salesforce Authenticator or a third-party authenticator before the change. For more information, see [Preserve Login Access During a My Domain Login URL Change](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_login_change_preserve_access.htm&release=264.0.0&type=5 "When your My Domain or site login URL changes, two multi-factor authentication (MFA) verification methods stop working: built-in authenticators and security keys. Without those methods, single sign-on (SSO) can also stop working. To preserve admin access to Salesforce and prevent end-user frustration, verify your backup authentication methods. In preparation for your My Domain change, determine the post-deployment steps to reestablish authentication for your org, including resetting the affected verification methods for your users.").
- Instruct your end users to prepare to update their bookmarks for any changed URLs.
- Tell your users to update all bookmarks listed on their Chatter groups.
- Highlight any other company-specific steps to take after the change. For example, if you added Google to the My Domain login page as an identity provider, provide instructions or guidance on how to use that authentication method.
- How to report any issues they encounter after go live.

Customers—If your My Domain change impacts public-facing sites, plan your communications early. If your brand is changing, incorporate the new URLs into your marketing campaign for the new brand. Otherwise, let customers know about the change and encourage them to update any bookmarks.

If your customers log in to your site as authenticated users, determine whether it impacts their login method, and provide these users with post-deployment instructions. For example, notify them about a requirement to log in again after a certain date. To help customers who contact your company with questions after the change, share these instructions with your support team.

Partners—When you [determine the scope and participants for your My Domain change](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_plan_prepare.htm&release=264.0.0&type=5 "To prepare for a My Domain change, first gather the key information: the required updates, testing, and participants. Then review the deployment process for a My Domain change, identify your testing environment, and schedule your testing and production deployment."), you review all functionality, including integrations and applications that require support from third parties. Let them know about the pending My Domain change as soon as possible, and include them in planning. Identify the key contacts at each vendor or third party, then provide updates on the progress of the project and testing. Clearly communicate the assistance that you require, and confirm key dates such as the go-live weekend and required participation. Also let them know how to contact you with any issues that they uncover during testing or post-deployment.

## After Your My Domain Change

Consider providing more updates to each group after the My Domain change.

End users—After you deploy the change, we recommend that you include key details to help your users log in and adjust to the new URLs.

- Remind users to re-register any built-in authenticators and security keys when they log in after the change.
- Enable a message during My Domain redirections that provides the user with the new URL. See [Manage My Domain Redirections](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_redirections_manage.htm&release=264.0.0&type=5 "Control whether to redirect users who visit your previous My Domain URLs to the current My Domain URL. To help your users adopt the new URLs after a My Domain change, optionally turn on a brief message during My Domain URL redirections. And test the end of support for incorrect instanced URLs in API traffic.").
- Instruct users to refresh their bookmarks. If they visit a bookmark that links to an old URL, they’re redirected by default. Instruct them to save their bookmarks again after they’re redirected. Tell your users to update any bookmarks listed on their Chatter groups.
- Remind users that their connections to Salesforce were reset, which requires them to reauthenticate. For example, in Salesforce CLI, use [force:org:open](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference_force_org.htm#cli_reference_force_org_open) to log in again. If a feature isn’t working shortly after the My Domain change, try logging in again. For features delivered by a managed package, they can see additional prompts to log in after the My Domain change.
- Recap any company-specific instructions for the change, such as the option to set up a new identity provider or sharing new URLs with customers.
- Summarize the process for reporting any issues that they encounter.

Customers—Ideally, the transition to your new My Domain URLs is relatively invisible to your customers. Consider celebrating any new branding and reminding customers to update their bookmarks. If the process to log in to your site as an authenticated user changed, repeat the instructions for the new process. To help your support team, provide the answers for any anticipated customer questions.

Partners—After you deploy your My Domain change, thank your partners for their participation in testing and go-live. Remind them that the URLs changed, and remind them about the process to report any issues that they encounter.

#### See Also

- [My Domain](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_overview.htm&release=264.0.0&type=5 "Showcase your company’s brand with a customer-specific subdomain name in your Salesforce org URLs. With My Domain, you can include your company name in your URLs, for example, https://mycompany.my.salesforce.com. With these org-specific URLs, you can set up a custom login page, set a custom login policy, offer single sign-on, and allow users to log in with a social account. My Domain also allows you to work in multiple Salesforce orgs in the same browser at the same time.")
- [Plan for a My Domain Change](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_plan.htm&release=264.0.0&type=5 "Whether you change your My Domain to update your brand, to adopt enhanced domains, or to enable partitioned domains, the URLs that Salesforce hosts for your org change. Those changes can have a large impact, and making the required updates can seem like a daunting project. To make the process as smooth as possible for you, your users, and your customers, review the high-level steps, the recommended practices, and how to reduce the impact on your users and customers.")