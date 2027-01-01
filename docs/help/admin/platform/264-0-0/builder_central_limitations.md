---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f7959a1c3405892300ee40157edd866027806a805b4f039e92f60d35ce36fa4
title: Builder Central Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/builder_central_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.builder_central_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7107b439a5257ee24d22f1f51dbbb0d1d30ffe3c1704d8426747eda8e1e92aa0
description: Builder Central is generally available, but Preview is a beta feature. Keep these limits in mind as you build.
products:
  - Platform
release: "264"
---
# Builder Central Limitations

Builder Central is generally available, but Preview is a beta feature. Keep these limits in mind as you build.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Partner Developer</strong> Editions</td></tr></tbody></table>

- Generative AI can be inaccurate. Review everything Builder Central produces before you deploy.
- Builder Central doesn't currently mask personally identifiable information (PII) in the prompts that the agent sends to large language models (LLMs) while you create and refine apps and agents. Data masking also doesn't apply to the agents you build, because Einstein Trust Layer pattern-based and field-based data masking is disabled for agents. To help protect sensitive data, avoid including PII in your prompts.
- Your builds and chat history are deleted after 30 days of inactivity. The timer applies to your whole workspace, not to individual projects, so any activity in Builder Central resets it. Work you've already published to a sandbox stays in that sandbox.
- Builder Central isn’t available in Salesforce first-party (1P) orgs.
- Some metadata types don't have a visualizer yet. They appear under Miscellaneous, where you can open the file and read its XML.
- A preview org reflects your sandbox as it was when Builder Central created the preview org. If someone changes the sandbox afterward, the changes don't appear in the preview org. To validate against the latest sandbox, preview again after the preview org expires.
- Preview orgs (Beta) copy your sandbox's data and metadata, but not external connections.
- Data 360 isn't supported in preview orgs because it's an external connection. To test a project that uses Data 360, publish it to a sandbox.
- Preview orgs aren't available when you build from a production org. Review your build in a sandbox instead.
- Preview orgs are supported only if the sandbox size is less than 100 GB. Otherwise, preview returns an error.
- Preview (Beta) runs in an ephemeral preview org tied to your project and used only for validation. When you preview again, only your new changes are applied.
- When your app includes an agent, validate the agent in the sandbox. Preview orgs don’t support agent validation.
- Design inside Builder Central is interface-only and doesn't read your org's data. To validate your app in an org, use a preview org.
- PDF files can’t be uploaded for your projects from the Builder Central home page.
- Builder Central can only be accessed via desktop.
- Occasionally, a raw error code, such as 429 or 503, can appear instead of a friendly message. If you see one, wait a moment and try again.
- Workspace setup requires API access. If API Access Control is enabled, Builder Central can’t finish setting up your workspace unless you have the Use Any API Client permission, even if API Enabled is assigned. Ask your Salesforce admin to grant you Use Any API Client, then reopen Builder Central.
- Deployment options aren't available when you build from a production org. To deploy your app, build it in a sandbox.
- Scratch orgs, preview orgs, and Developer Edition orgs aren't supported as target orgs. Deploy to a sandbox or production org instead.
- Deployment copies only metadata, not data.
- Builder Central can't undo or roll back a deployment. Review the list of changes before you deploy, especially to a production org.
- Builder Central doesn't publish or deploy deletions. If you delete a previously published metadata, such as a custom field or an Apex class, Builder Central doesn't identify the deletion as a change. If the deletion is your only change, the Publish button remains unavailable. If you publish other changes, the deleted metadata remains in your source org and in each target org that you deploy to. To remove it, delete it manually in each org.
- Builder Central runs one deployment at a time for each user. Wait for your current deployment to finish before you start another.
- If you switch to an unmetered license after reaching your daily credit allocation, and your daily credits reset while the agent processes a request, Builder Central can show a Codey unavailable message. The agent still processes your request, so refresh the page.

#### See Also

- [Builder Central Best Practices](https://help.salesforce.com/s/articleView?id=platform.builder_central_describe_app_best_practices.htm&release=264.0.0&type=5 "Get better results from Builder Central: describe what you want clearly, keep your data private, and refine effectively when a result isn't what you want.")
- [Build an App: The Lifecycle](https://help.salesforce.com/s/articleView?id=platform.builder_central_app_lifecycle.htm&release=264.0.0&type=5 "Every Builder Central build follows the same general flow, whatever you're building. This flow describes the phases in a build from start to finish.")