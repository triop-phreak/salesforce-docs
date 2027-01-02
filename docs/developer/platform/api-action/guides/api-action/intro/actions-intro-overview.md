---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5c71f4915d18f268f22b1c69db8f5a32c86cddbfdb5f1178b36a52a019fef9f6
title: Overview
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/intro/actions-intro-overview.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-intro-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e42e8b4854e9383cdf1c03e3c4adcd9291fd868df1744f4552a1b1eb4c5568c0
products:
  - Salesforce Platform
---

# Overview

Actions allow you to build custom development tools for Lightning Platform applications.

Actions are about "getting things done" in Salesforce. They encapsulate a piece of logic that allows a user to perform some work, such as sending email. When an action runs, it saves changes in your organization by updating the database.

Actions are easy to discover and use, and also easy to understand and implement. Every button and link in Salesforce can be considered an action. A consistent Actions API and framework support the creation and distributed use of actions throughout Salesforce. Actions are available in the REST API.

The types of actions are:

|Type|Description|
|----|-----------|
|InvocableAction|Invocable actions can be invoked from a common endpoint in the REST API. They provide "describe" support – a programmatic mechanism to learn about all invocable actions on the platform. There are two types: standard actions, which are predefined with fixed inputs and outputs and available in every organization, and custom actions, which require a definition (for example, an Apex class method).|
|QuickAction|Quick Actions, formerly known as Publisher Actions, use page layouts to make it easy for administrators to configure an action to create or update a record. The API always works with an sObject.|
|StandardButton|Standard buttons are URLs allowing users to either go to another page (for example, the Edit page) or accomplish some task (for example, lead conversion).|
|CustomButton|Custom buttons are URLs that an administrator can specify and when included on a page and clicked, will redirect a user to that URL.|

To call an action from a flow, use `FlowActionCall`, as described in the [Metadata API Developer's Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/).

The `If-Modified-Since` header can be used with actions, with a date format of `EEE, dd MMM yyyy HH:mm:ss z`. When this header is used, if the action metadata has not changed since the provided date, a `304 Not Modified` status code is returned, with no response body.

**See Also**  


-   [*REST API Developer Guide* : Invocable Actions](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_actions_invocable.htm)

