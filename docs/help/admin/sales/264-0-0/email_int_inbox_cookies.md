---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc828c1cf30a3d7f067a12858d9ec1320a39083aedfda8abcdc8c6fb6a9788be
title: Outlook and Gmail Integration with Inbox Cookies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/email_int_inbox_cookies.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.email_int_inbox_cookies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 964017eeca741ef6b1be5202d49be79af83309c9670c52823b0070057bd059c1
description: The Outlook and Gmail integrations with Inbox use cookies to establish and identify unique user sessions and to increase security.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Outlook and Gmail Integration with Inbox Cookies

The Outlook and Gmail integrations with Inbox use cookies to establish and identify unique user sessions and to increase security.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Unlimited</strong>, <strong>Einstein 1 Sales</strong>, and <strong>Agentforce 1 Sales</strong> Editions. Available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions.</td></tr></tbody></table>

The Outlook and Gmail integrations with Inbox use cookies to maintain data access during a session and to prevent cross-site request forgery when requests are made between the client and the server.

The following table describes the cookies that Salesforce collects for the Outlook and Gmail integrations with Inbox. These cookies are required for the apps to work correctly.

   
| Cookie Name | Duration | Cookie Type | Description |
| --- | --- | --- | --- |
| JSESSIONID | Session | Required | Identifies a user’s unique session of the app for login, authentication, and data purposes. Each time a user logs in, a different session ID is created so information is stored and passed between the client and server for that session only. |
| XSRF-TOKEN | Session | Required | Captures a value that is used to identify requests from a user’s logged in session. Salesforce servers generate and send the cookie to the client when the session is established. When the client requests information from the server, it includes the unique cookie value in the request. The cookie values must match for the server to accept the request. |