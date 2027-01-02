---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7baf88303b27b6cb2b056c753e403acb402ba19f89794ae23a227e4553c62dc4
title: Troubleshooting Web Console
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/webconsole/guides/troubleshooting.md
canonical_url: https://developer.salesforce.com/docs/platform/webconsole/guide/troubleshooting.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9f0600832a22ff1f023cb7c78b057120f01a4589ca0fa81aac1722c6e248e32
products:
  - Salesforce Platform
---
# Troubleshooting Web Console

## I am Unable to Edit Apex in Production Org

Web Console is designed to preserve production guardrails. In production orgs, Apex remains read only, with users able to inspect code but not directly modify it. In non-production orgs, developers can use Web Console for quick fixes, testing, and validation workflows.

## The `Run Query` Option Isn't Available

The user needs the **Use Any API Client** permission to be able to use the Run Query option. To enable this permission, refer to [Enable Web Console](https://developer.salesforce.com/docs/platform/webconsole/guide/get-started/setup/enable-ide.md#enable-the-use-any-api-client-permission).

## The Developer Console Option is Not Available

The Developer Console option is not visible by default in Setup. To enable it, navigate to Setup, enter `Development` in the **Quick Find** box, and select **Web Console**. Switch the **Enable Developer Console** setting to Active. If Web Console is set to Inactive, Developer Console activates by default. If both environments are set to Active, both options remain available from the Setup menu. Refer to [Enable Web Console](https://developer.salesforce.com/docs/platform/webconsole/guide/get-started/setup/enable-ide.md) for details.

**important:** While Web Console offers enhanced functionality and an improved user experience, you can re-enable the legacy Developer Console at any time. If your workflow requires reverting to Developer Console, let us know why and submit your feedback through the [Web Console Feedback Repository](https://github.com/forcedotcom/web-console-feedback/issues) to help inform future platform improvements.
