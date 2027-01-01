---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6731b7fd2cd51d0e7ded1a8a7ecf75f7d6cce70824cecf1e544ca6332b2feffb
title: Errors in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_setup_errors.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_setup_errors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c31083f28041383c0f6f97c5f49b25c23602bb70fc63a96097de67d75223233b
description: Errors, while unfortunate and hopefully uncommon, are a normal part of using Salesforce, or any software system. Here’s an explanation of the various types of errors that you can encounter, and various options for handling them.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Errors in Lightning Experience

Errors, while unfortunate and hopefully uncommon, are a normal part of using Salesforce, or any software system. Here’s an explanation of the various types of errors that you can encounter, and various options for handling them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

First, there are “expected” errors, such as a validation error for a form field, or a feature configuration that isn’t possible. When you encounter these kinds of errors, they’re usually accompanied by explanations in the user interface. The explanation tells you what’s wrong, and often how to fix it.

As a Salesforce admin, when you run into these errors, if the error message doesn’t provide enough information, consult Salesforce Help.

**Find Relevant Documentation in Salesforce Help**

![Salesforce Help links](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/admin_errors_help_for_page.png) ![Lightning Experience Help Panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/admin_errors_help_panel.png)

You can access Salesforce Help directly from the Lightning Experience header (1). The "Help for this Page" option (2) is available in both Lightning Experience and Salesforce Classic.

If you’re an end user, we encourage you to try Salesforce Help. But don’t hesitate to reach out to your Salesforce admin if the answers aren’t easy to find.

## Unexpected Errors

The second major type of error is unexpected, when Salesforce runs into a problem it can’t provide guidance for. These errors are generally the result of programming errors, either due to edge cases previously not anticipated, or errors in custom apps your organization has created.

Lightning Experience presents these errors in two different ways, depending on how you configure your org. [Error windows](https://help.salesforce.com/s/articleView?id=xcloud.admin_setup_errors_modal_panel.htm&release=264.0.0&type=5 "Before Spring ’26, and by default, Lightning Experience shows runtime errors in an error window.") interrupt your work for all errors, while [the Error Console](https://help.salesforce.com/s/articleView?id=xcloud.admin_setup_errors_error_console.htm&release=264.0.0&type=5 "When enabled, the Error Console captures and shows component and page errors without interrupting your work in Salesforce. The console collects non-fatal errors so you can see them when it’s convenient for you, and they don’t require interaction. Fatal errors still show in error windows that you must dismiss before continuing. The Error Console also collects fatal errors for later inspection.") interrupts you only for fatal errors.

- **[View Errors in Error Windows](https://help.salesforce.com/s/articleView?id=xcloud.admin_setup_errors_modal_panel.htm&release=264.0.0&type=5)**  
    Before Spring ’26, and by default, Lightning Experience shows runtime errors in an error window.
- **[View Errors in the Error Console](https://help.salesforce.com/s/articleView?id=xcloud.admin_setup_errors_error_console.htm&release=264.0.0&type=5)**  
    When enabled, the Error Console captures and shows component and page errors without interrupting your work in Salesforce. The console collects non-fatal errors so you can see them when it’s convenient for you, and they don’t require interaction. Fatal errors still show in error windows that you must dismiss before continuing. The Error Console also collects fatal errors for later inspection.
- **[Enable the Error Console in Setup](https://help.salesforce.com/s/articleView?id=xcloud.admin_setup_errors_enable_error_console.htm&release=264.0.0&type=5)**  
    Enable or disable the Error Console for your users. The console collects warnings and non-fatal errors so you can see them when it’s convenient, instead of being an interruption. The Error Console setting applies to all users of your org.