---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80f4f0ffe2e25016f4e3d2944cd182f9b6447decea93535a73364091e3742b13
title: Frequently Asked Questions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/webconsole/guides/faq.md
canonical_url: https://developer.salesforce.com/docs/platform/webconsole/guide/faq.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 17138417a1e99eb5e9e0768f578bc2bc655021a5b576c0e14bf7a495b287cc76
products:
  - Salesforce Platform
---
# Frequently Asked Questions

## What Is Web Console?

Web Console is Salesforce’s modern, browser-based IDE embedded directly in Salesforce workflows. It's designed to help developers debug, inspect, edit, and validate without switching tools. Web Console also closes key Developer-Console gaps with features, such as Debug Logs Viewer, Query Plan Inspector, SOQL execution, Anonymous Apex, and quick in-context Apex edits.

## Who Can Enable or Disable Web Console?

Only users with the appropriate admin permissions can enable or disable Web Console, access the Web Console Setup page, or change the default IDE setting for the org. Individual users can’t enable or disable it for themselves.

## Is Web Console Available in Every Org?

Web Console is available in Developer, Enterprise, Unlimited, Performance, and Professional editions, but the available functionality varies. For instance, full Apex development and feature access is available on active production orgs, such as Developer and Enterprise. In contrast, Professional orgs have restricted access to code and features.

## Is Web Console Available on Government Cloud?

No. Web Console is not available on Salesforce Government Cloud environments yet.

## What Permissions Are Required?

For your users to access Web Console, grant them `Web Console User` and `View All Data` permissions. If API access control is enabled on your org, the users also need `Use Any API Client` permission.

## Where Can I Find Web Console After It’s Enabled?

After Web Console is enabled, the Web Console menu appears in the Setup gear menu. Refer to [Launch Web Console](https://developer.salesforce.com/docs/platform/webconsole/guide/get-started/setup/launch.md) to learn about other entry points, including Scheduled Jobs, Apex Class, and Apex Triggers.

## Why Don't I See the Developer Console Option Under Setup?

The Developer Console option is not visible by default in Setup. To enable it, navigate to Setup, enter `Development` in the **Quick Find** box, and select **Web Console**. Switch the **Enable Developer Console** setting to Active. If Web Console is set to Inactive, Developer Console activates by default. If both environments are set to Active, both options remain available from the Setup menu. Refer to [Enable Web Console](https://developer.salesforce.com/docs/platform/webconsole/guide/get-started/setup/enable-ide.md) for details.

**important:** While Web Console offers enhanced functionality and an improved user experience, you can re-enable the legacy Developer Console at any time. If your workflow requires reverting to Developer Console, let us know why and submit your feedback through the [Web Console Feedback Repository](https://github.com/forcedotcom/web-console-feedback/issues) to help inform future platform improvements.

## How Is Developer Console Different from Web Console?

Refer to [Developer Console Vs Web Console](https://developer.salesforce.com/docs/platform/webconsole/guide/get-started/intro-to-web/dev-vs-web.md) for details.

## How Is Web Console Different from Agentforce Vibes IDE?

Refer to [Web Console Vs Agentforce Vibes IDE](https://developer.salesforce.com/docs/platform/webconsole/guide/get-started/intro-to-web/af-vs-web.md) for detailed differences between the two products.

## Why Can't I Install Extensions in Web Console?

The extensions in Web Console come prepackaged. You can't install or search for an extension on the Visual Studio MarketPlace. To see a list of installed extensions, click the ellipsis (...) on the **Extensions Installed** panel on the left side, and select **Show Running Extensions**.

## Can I Edit Apex in Production?

Web Console is designed to preserve production guardrails. In production orgs, Apex remains read only, with users able to inspect code but not directly modify it. In non-production orgs, developers can use Web Console for quick fixes, testing, and validation workflows.

## Where Are My Files Stored When Using Web Console?

When you save a file in browser-based Web Console, the file deploys directly to the specific Salesforce org that started Web Console. While you are actively editing, your browser holds a temporary working copy, but all saved files reside within your Salesforce org's existing cloud storage infrastructure. The file storage follows your established data residency rules. Access to these browser-stored files is strictly isolated by your org’s `myDomain` URL. Since each org is a different `myDomain`, you can't access files from a project in different org.
Storage location depends on your specific setup.

- **Hyperforce Instances**: Files are stored within your specific regional instance (For example, India).
- **Traditional Instances**: Files are stored in your standard instance location (For example, NA, EMEA, or AP).

## Where Can I Learn More?

- Documentation: [Get Started](https://developer.salesforce.com/docs/platform/webconsole/guide/get-started/get-started.md)

- Report issues: [https://github.com/forcedotcom/web-console-feedback](https://github.com/forcedotcom/web-console-feedback)
