---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ab84cc58488c12f904e5f10c6ed549dd70e039627d14601b91e8029ac7f1062
title: Prerequisites
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-streaming/guides/api-streaming/code-examples/code-sample-interactive-vfp-prereqs.md
canonical_url: https://developer.salesforce.com/docs/platform/api-streaming/guide/code-sample-interactive-vfp-prereqs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff6273f13d458cdf76b9ca97f0ea9c4089c4d7910795fd60166408daa6e07c12
products:
  - Salesforce Platform
---

# Prerequisites

You need access and appropriate permissions to complete the code example.

-   Access to a Developer Edition organization.

    To create a Developer Edition org, go to [developer.salesforce.com/signup](https://developer.salesforce.com/signup) and follow the instructions for signing up for a Developer Edition organization.

-   The API Enabled permission must be enabled for your Developer Edition organization. This permission is enabled by default, but an admin might have changed it.
-   The Streaming API permission must be enabled in Setup, in the User Interface page. This permission is enabled by default, but an admin might have changed it.
-   The logged-in user must have Read permission on the PushTopic standard object to receive notifications.
-   The logged-in user must have Create permission on the PushTopic standard object to create and manage PushTopic records.
-   The logged-in user must have Author Apex permissions to create a PushTopic by using the Developer Console.

