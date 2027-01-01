---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 764957b8ca60010377ece96ed3fa1df2bc1983dad1d933353d386090462c83ef
title: Sandbox Org Guidelines for Salesforce Voice and Amazon Connect
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_sandbox_guidelines.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_sandbox_guidelines.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 31931ee4039ea5b0c142bc6f01a1056e3a15cf0424bc053b15dce16181654fdf
description: Understand what happens when you create, refresh, clone, and delete sandbox orgs that have Salesforce Voice set up with Amazon Connect as their telephony provider.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Sandbox Org Guidelines for Salesforce Voice and Amazon Connect

Understand what happens when you create, refresh, clone, and delete sandbox orgs that have Salesforce Voice set up with Amazon Connect as their telephony provider.

### Required Editions

This article applies to:

- Salesforce Voice with Amazon Connect
- Salesforce Voice with Partner Telephony from Amazon Connect

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

Sandbox orgs in a Salesforce Voice setup are created and managed differently from the standard Salesforce process. Before you create, refresh, clone, or delete a sandbox org, make sure Salesforce supports your sandbox configuration.

The following guidelines apply to all orgs, including production orgs, sandbox orgs, refreshed sandbox orgs, and cloned sandbox orgs:

- **Each org should point to an AWS Account that’s solely dedicated to that org.** Don’t share the AWS Account between orgs. After you create or clone a sandbox org, create an AWS Account that’s dedicated to that org. After you refresh a sandbox org, reuse or provision a new AWS Account. For example, Salesforce Org X points to AWS Account X, and Salesforce Org Y points to AWS Account Y.
- **Each contact center should be linked to an Amazon Connect instance that’s solely dedicated to that contact center.** Don’t point multiple contact centers to the same Amazon Connect instance. Always create a new contact center and link it to a new Amazon Connect instance. For example, Salesforce contact center A is linked to Amazon Connect instance A, and Salesforce contact center B is linked to Amazon Connect instance B.
- **Each contact center should be created from scratch. Don’t copy contact centers from other orgs to your org.** For example, Salesforce contact centers A and B were created in Salesforce Org X; they weren’t copied over from another org.

## Creating Sandbox Orgs

When you create a sandbox org, only the production data gets copied over. The AWS Account, contact centers, and voice call data in the production org won’t be copied over. This is unique to Salesforce Voice and differs from the standard Salesforce sandbox creation behavior.

When you create a sandbox org:

- The contact centers in the production org won’t be copied over to the sandbox org. After the sandbox org is created, you must create a contact center that’s solely dedicated to the newly created sandbox org.
- The AWS Account and its related data in the production org won’t be copied over to the sandbox org. For Salesforce Voice with Amazon Connect, we automatically create an AWS Account that’s solely dedicated to the new sandbox org and completely separate from the production org and its AWS Account. For Salesforce Voice with Partner Telephony from Amazon Connect, you must create an AWS Account that’s solely dedicated to the new sandbox org and completely separate from the production org and its AWS Account.

Consider these guidelines before you create a sandbox org:

- Create separate AWS Accounts for the production and sandbox orgs. In other words, the sandbox org should have an AWS Account that’s completely separate from the product org’s AWS Account.
- If you create multiple sandbox orgs, create an AWS Account for each of those orgs.
- Before you create a sandbox org, make sure Salesforce supports your sandbox configuration.

## Refreshing Sandbox Orgs

When you refresh a sandbox org, only the production data gets refreshed. This is unique to Salesforce Voice and differs from the standard Salesforce sandbox refresh behavior.

Consider these guidelines before you refresh a sandbox org:

- If you want to reuse the contact center or Amazon Connect instance, back up the metadata files and any custom Amazon Connect instance assets, such as contact flows and Lambda functions. respectively.
- Decide whether you want to relink the refreshed sandbox org to the Amazon Connect instance you were using or link it to a completely different Amazon Connect instance. This determines which refresh steps you’ll perform.
- Make sure Salesforce supports your sandbox configuration.

## Cloning Sandbox Orgs

When you clone a sandbox org, the metadata and contact centers are copied over from the source sandbox org to the target sandbox org.

Important: When you clone a sandbox org, the contact center in the source sandbox org will be copied over to the target sandbox org. You must delete the contact center in the target sandbox org and create a new one with a new AWS Account.

Consider these guidelines before you clone a sandbox org:

- Create a new AWS Account that’s solely dedicated to the target sandbox org. Don’t point the org to an AWS Account that’s already being used by another org (including the source sandbox org). This setup allows Salesforce to automatically provision the contact centers for you. While it’s possible for multiple orgs to share the same AWS Account, you’ll lose the auto-provisioning benefits.
- If you clone multiple sandbox orgs, create an AWS Account for each of those cloned orgs.
- Delete the contact center in the target sandbox org after it’s been created.
- Make sure Salesforce supports your sandbox configuration.

## Deleting Contact Centers

Consider these guidelines before you delete a contact center from a sandbox org:

- Deleting a contact center from a sandbox org deletes all of the Salesforce resources associated with the contact center, including the configuration in Salesforce and the Salesforce Voice external client apps. For contact centers created before the Summer '26 release, Salesforce uses connected apps for single sign-on (SSO). For such contact centers, deleting a contact center from a sandbox org deletes the associated Connected Apps.
- Deleting a contact center from a sandbox org doesn’t delete any of the associated AWS artifacts, including the Amazon Connect instance, CloudFormation stack, Lambda functions, and contact flows. After you delete a contact center, you can manually delete the AWS artifacts from the Amazon side.

You can't migrate an Amazon Connect instance from a sandbox org to a production org.

## Deleting Sandbox Orgs

Alway delete sandbox orgs from the production org. This applies to all types of sandbox orgs, including refreshed and cloned sandbox orgs. Follow the [Delete a Sandbox](https://help.salesforce.com/s/articleView?id=000383260&type=1&language=en_US) steps to delete sandbox orgs.

Consider these guidelines before you delete a sandbox org:

- Deleting a sandbox org permanently deletes the sandbox org and all its data, including any outbound change sets that have been uploaded from the sandbox.
- Deleting a sandbox org also deletes all contact centers from that org.
- Deleting a sandbox org doesn’t affect (i.e., delete) the production org or its data in Salesforce.
- Deleting a sandbox org doesn’t affect the AWS Account that’s associated with the org nor its metadata.

After you delete a sandbox, your AWS Account is marked as inactive. You can use the account for another sandbox org. If the AWS Account is no longer needed, close the account so you avoid unnecessary charges. To close the account, submit a case to Salesforce Support.

#### See Also

- [_Salesforce Voice with Telephony Providers Implementation Guide_: Refresh a Sandbox](https://developer.salesforce.com/docs/atlas.en-us.voice_developer_guide.meta/voice_developer_guide/voice_example_sandbox_refresh.htm)