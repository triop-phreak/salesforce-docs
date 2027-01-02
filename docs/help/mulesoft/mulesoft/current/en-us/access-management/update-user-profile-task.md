---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d0f3b0f2b6db1aac983ba22ed72309b216f917200cde25bb24089b4add84afb9
title: Update Your User Profile
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/access-management/update-user-profile-task.md
canonical_url: https://docs.mulesoft.com/access-management/update-user-profile-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: cd1b46aaf894e855614c8a026c2e968eb9d71256c8d3646a093815f64c5f766d
description: MuleSoft Documentation Site
products:
  - Access Management
latest: true
---
---
product: Access Management
version: master
---

# Update Your User Profile

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

When you sign in to the configured IdP for the first time, an Anypoint user is created using your
IdP information.

Your user profile includes a username, your name, and email address. Typically, the OpenID Connect
`userinfo` endpoint provides a `preferred_username` claim that contains the authenticated user’s
username. However, some IdPs such as OpenAM and PingFederate do not support the `preferred_username`
claim. Therefore, when Anypoint Platform creates a user, the `email` and `sub` claim values comprise
the username if the `preferred_username` claim isn’t present. Claims are made in the following
order: `preferred_username`, `email`, `sub`. If a username is created as a single string of random
characters and does not have an email address defined, the string may be returning the `sub` claim
that the `id` token and `userinfo` endpoint show for the user.

To update user profile information from your configured IdP, sign in to Anypoint Platform through
the IdP. When you sign in, your user profile is automatically updated with the information from the
IdP.
