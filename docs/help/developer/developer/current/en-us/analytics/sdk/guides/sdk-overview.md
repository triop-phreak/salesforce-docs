---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1fa7db2f308254f2e95c7b071f9c8180ecb7d122b3f24d81001442f05a85e5b1
title: Get Started with the Tableau Next Embedding SDK
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/guides/sdk-overview.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/guide/sdk-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d92f13a30e39423ce8776b5a4cadc01411aa4661b512ad139ea36d6dbb74655
products:
  - Tableau Next
---
# Get Started with the Tableau Next Embedding SDK

## Overview

Tableau Next embedded analytics brings Salesforce’s interactive and analytical capabilities to your apps quickly. Tableau Next integrates with your existing technologies with Salesforce authentication and platform security, bringing insights into your flow of work and reducing context switching for your users.

![Tableau Next insights embedded in an external web app](https://developer.salesforce.com/docs/media/sdk/embedded_overview.png '{"class": "image-lg"}')

Use the Tableau Next Embedding SDK to integrate Tableau Next insights into your own web apps. The SDK provides modern, secure methods of authentication so that users can interact with Tableau Next features from your web app.

Tableau Next embedding provides access to the Tableau Agent, dashboard, visualization, and metrics Lightning web components, bringing Salesforce platform functionality to your web app. These components can be programmatically controlled in your web app through the use of filters and event listeners, enabling interactive functionality.

**important:** Starting in July '26, you must use v2.0. The back-end Lightning Out support has upgraded and v1.0 and v1.1 are no longer supported.

## Getting Started

Create your Tableau Next dashboards, visualizations, or metrics in Salesforce. To learn all about creating Tableau Next insights, refer to [Salesforce Help](https://help.salesforce.com/s/articleView?id=analytics.tua.htm&type=5).

This guide covers:

1. Setting up a Salesforce External Client App (ECA) to provide authentication for the Tableau Next components in your web app and other admin tasks for users and settings.
2. Generating a Frontdoor URL for app authentication.
3. Installing the Embedding SDK.
4. Add the Embedding SDK to your web app.
5. Embedding your Tableau Next components in your web app.
6. Embedding the Tableau Agent component in your web app.
7. Multiple Salesforce orgs and logout functionality.

After you embed your components, test your web app and share it with your users.

**important:** The users for your web app must exist as users in your Salesforce org and have the correct permissions to view the Tableau Next insights rendered by the embedded components.

## System Requirements

Users have access via a Tableau+ license or Tableau Next Creator license.

- Ensure your Salesforce org has the Tableau+ or Tableau Next Creator license and that Tableau Next is enabled.
- Verify the Tableau Next admin page is accessible for assigning user permissions, and creating an ECA for your authorization flow.
- Identify the users that own any Tableau Next assets you want to embed and request access to those assets.
- Identify the Tableau Next admin with access to configure the ECA and set up the [Content Security Policy (CSP)](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/content-security-policy-intro.html).

## AI-Assisted Onboarding

The SDK package includes `SKILL.md`, an onboarding skill written for AI coding assistants. Provide this skill to your AI assistant to go from an empty org to a rendered Tableau Next embedded component in your app.

The onboarding skill covers the whole integration:

- **Backend (Salesforce setup)**: create the ECA, set the OAuth callback and trusted domains for iframes, generate an access token, and build the Frontdoor URL the SDK uses as `authCredential`.
- **Frontend**: initialize the SDK and embed any component (dashboard, metric, visualization, or analytics agent) using Lightning Out 2.0.
- **Two authentication flows**:
  - Interactive Authorization Code + PKCE: viewers sign in through Salesforce.
  - JWT Bearer: server-to-server with no login screen, for headless or back-office apps.
- **Any language or framework**: the server-side token broker is specified as a language-neutral contract (endpoints and behavior), so the onboarding skill can scaffold the backend in any language and the frontend in any framework. Runnable reference implementations are included.

The onboarding skill is bundled in the `npm` package. You can also read it [here](https://unpkg.com/@salesforce/analytics-embedding-sdk/SKILL.md).

To use the onboarding skill, provide the file or the URL to your AI coding assistant and ask it to set up Tableau Next embedding for your stack.

