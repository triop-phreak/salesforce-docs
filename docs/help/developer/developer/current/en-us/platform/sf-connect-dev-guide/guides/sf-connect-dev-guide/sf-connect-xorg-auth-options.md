---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 68667d3dae272223050103bbbfbf592406273bd48f8b6e7534a85610985b2cf2
title: Selecting the Right Cross-Org Authentication Options
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/sf-connect-dev-guide/guides/sf-connect-dev-guide/sf-connect-xorg-auth-options.md
canonical_url: https://developer.salesforce.com/docs/platform/sf-connect-dev-guide/guide/sf-connect-xorg-auth-options.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39e5dc95b4ef7f344ccaa4dd8a11fa8f6aeb29fcef50198b252aa9f5763dd9cc
products:
  - Salesforce Platform
---

# Selecting the Right Cross-Org Authentication Options

This diagram shows how authentication works between the subscriber org and the publisher org.

![Salesforce Connect cross-org adapter architecture diagram](https://developer.salesforce.com/media/sf-connect-dev-guide/sf-connect-xorg-architecture.png)

If you’re new to named credentials, see [Get Started with Named Credentials](https://help.salesforce.com/s/articleView?id=xcloud.nc_get_started.htm&type=5) for background on external credentials and principals.

## Authentication Modes

The biggest architectural decision that you make is whether all users share one credential or each user authenticates individually. This choice affects compliance posture, OAuth token management, and what data users can see.

| Mode            | What it does                                   | Use it when                                                                                      |
| :-------------- | :--------------------------------------------- | :----------------------------------------------------------------------------------------------- |
| Named Principal | All users share one service account credential | You have service accounts, background integrations, or orgs where all users need the same access |
| Per User        | Each user authenticates individually via OAuth | You have user-context-sensitive data, compliance requirements, or in regulated industries        |

Tiebreaker: If users in the subscriber org should only see records they're also authorized to see in the publisher org, use Per User. If all users can see all publisher records equally, use Named Principal.

## OAuth Flow Options

After you select the authentication mode, select the OAuth flow that fits your requirements.

| Flow                             | How it works                                                                                                                  | Best for                                                                             |
| :------------------------------- | :---------------------------------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------- |
| Client Credentials (Recommended) | The subscriber org authenticates with a consumer key \+ secret, no user login is required. Runs as a designated service user. | Background integrations, named principal authentication, or automated pipelines      |
| Browser Flow                     | Each principal authenticates to the publisher org interactively via a browser window.                                         | Per-user authentication or compliance scenarios that require individual user context |

This guide covers how to configure both OAuth flows in the subscriber org. Most teams start with client credentials OAuth because it's simpler, has no extra browser authentication step, and works well for named principal scenarios.
