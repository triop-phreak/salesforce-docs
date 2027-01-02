---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 971f3d7fb582d70893f15e9f7c29ce1856c0d1263b0fd03c490aabe620b7ab41
title: Work with Extensibility Features
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/extensibility/extensibility-features-overview.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/extensibility-features-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7d390268be142216354012af1bbd58e398d44cef0ae443ece038229fb943c6d
products:
  - Marketing Cloud Account Engagement
---
# Work with Extensibility Features

Extensibility features include external activities and external actions. These tools help streamline workflows and automate tasks by connecting third-party apps to Account Engagement. External activities feed prospect activity data into Account Engagement where it can be used in automations. External actions can be used in Engagement Studio programs to execute actions in a third-party app.

Before you start, familiarize yourself with these features by reviewing [Automate Data Sharing with Third-Party Apps](https://help.salesforce.com/s/articleView?id=pardot_extensibility_parent.htm).

## Get Started with Extensibility

Create a marketing app extension in Account Engagement Setup for each third-party app you work with. For each extension, add external activities and actions as needed. Activity-type and action-type objects represent external activities and actions, respectively. Each extension is associated with a business unit.

The steps to configure an external activity and an external action are different, but some preliminary steps are the same for both types.

### Set Up Authentication

To set up marketing app extensions and related activity type and action type records via the API, set up Salesforce OAuth and authenticate to Tooling API. For general information about setting up OAuth, see [Authentication](https://developer.salesforce.com/docs/marketing/pardot/authentication.md). For more information about the authentication methods for each feature, see [External Activity](https://developer.salesforce.com/docs/marketing/pardot/guide/external-activity-guide.md) and [External Actions](https://developer.salesforce.com/docs/marketing/pardot/guide/external-actions-guide.md).

### Consider a Managed Package

Marketing app extensions, which include action types for external actions and activity types for external activities, can be packaged. A managed package lets admins install an extension from AppExchange with the click of a button. If you’re a third-party service and building a generic integration, consider creating a managed package with the connected app. Make sure the marketing app extensions you create have unique and identifiable names.

Use [Tooling API](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/intro_api_tooling.htm) to set up the extension and activity types metadata. In this guide, we use the REST Tooling APIs.

We recommend that when your customer’s Salesforce Admin runs the setup that they run it without persistent authentication and name a different user for execution. Don’t create a business-unit assignment for packaged extensions. The end user of your integration must create the business-unit assignment. We also recommend that you leave all packaged components for automations deactivated.

## General Considerations

Keep these considerations in mind when working with marketing app extensions and related objects.

- Before you work with extensibility features, review the considerations in [Automate Data Sharing with Third-Party Apps](https://help.salesforce.com/s/articleView?id=sf.pardot_extensibility_parent.htm).
- To use Tooling API, you must be a Salesforce admin. You can also set up a Marketing admin user that has access to Tooling API. See [Designate an Admin for Marketing Setup Tasks](https://help.salesforce.com/articleView?id=sf.pardot_admin_marketing_admin.htm).
- You can create marketing app extensions, activity types, and action types using Tooling API or in Marketing Setup in Salesforce.
- External activities aren’t available for packaging, but they can be configured using Tooling API.
- To use external activities and external actions in automations, the marketing app extension and activity or action type must be marked active for automations. The marketing app extension must also be assigned to the correct business unit.

## See Also

- _Trailhead_: [Extensibility Features for Account Engagement](https://trailhead.salesforce.com/content/learn/modules/pardot-external-activities-quick-look)
