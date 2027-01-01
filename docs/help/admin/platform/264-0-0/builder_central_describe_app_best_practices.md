---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ff706b5cf2629fea2f3b85b7a40c84193edc006bebfdd28dfd3366c1b31097e
title: Builder Central Best Practices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/builder_central_describe_app_best_practices.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.builder_central_describe_app_best_practices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a9db776362a2445af4f5910bf01e9ddf40128618767cf2630f503c893048afd
description: "Get better results from Builder Central: describe what you want clearly, keep your data private, and refine effectively when a result isn't what you want."
products:
  - Platform
release: "264"
---
# Builder Central Best Practices

Get better results from Builder Central: describe what you want clearly, keep your data private, and refine effectively when a result isn't what you want.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Partner Developer</strong> Editions</td></tr></tbody></table>

## Describe What You Want to Build

The clearer your description, the closer the first build lands to what you want. Keep these tips in mind as you write your prompts.

- Be specific about the goal. Say who uses the app and what they need to do, not just the app type.
- Start small, then build up. Describe the core app first, then add features by refining in plain language.
- Review the project details whenever the agent shares them. Confirm the objects and behavior before you tell it to go ahead and start building.
- Treat the result as a first draft. Expect to refine it, and check everything before you deploy.
- Be specific about what to change. Name the exact element and change you want, or select it in Design, so a new request doesn't undo earlier work.
- Point instead of describing, for precise design adjustments. Select an element in Design and refine it by using the property panel, rather than by describing where the element is or what you want to change.
- Show the difference specificity makes. Instead of "Build a returns app," describe the outcome: "Add a topic to my agent that handles product returns. The agent should ask for the order number, check whether it's within 30 days, and, if so, start a return flow."

## Keep Your Data Private

Builder Central is designed to keep your data protected. Keep these points in mind.

Your personally identifiable information (PII) is protected automatically. Builder Central masks PII before it's sent to the AI model, and this protection is on by default, so there's nothing to turn on. The masking applies to the prompts the agent sends while you build. Salesforce doesn't apply this masking to the runtime agents you build.

Your data stays yours. Salesforce doesn't use your data to train its large language models (LLMs).

## Refine Your Results

If a result isn't what you want, a few habits help you get back on track.

- Change one thing at a time, so you can see what each request does.
- Describe the outcome that you want, not the problem. Say what the app should do, rather than what went wrong.
- Be specific when a result is close but off. Name the element and the change you want.
- Start a fresh description if the chat stops progressing.
- Let the current step finish before you make another request. If the agent returns an error message, paste the message in the chat and ask the agent to fix it. Pasting an actual error message is different from describing what's wrong with a result, where it's better to state the outcome you want.

## What to Test

Put Builder Central through the work that you'd really do. See what works well and where you'd want it to do more.

- Test a real scenario. Build an app or agent that you'd actually use, not just a sample, so you see how Builder Central handles your work.
- Check the project details. Confirm that the details the agent proposes match what you asked for, and note where they miss.
- Preview the result. Confirm that the app looks and behaves the way you expected.
- Refine in plain language. Confirm that you can make the changes you need just by describing them.
- Review agent responses. Watch for a response that's too technical, or a refusal to do something the agent should handle. If you see this, refine your prompt to guide the agent, and note it so you can share feedback.

## Deploy Your App

Deployment copies your published changes to another org, and you can't undo it. Follow these best practices to deploy with confidence.

- Publish what you want to deploy. Deployment copies only published work. If you ask the agent to deploy while you have unpublished changes, it asks you to publish your latest work first.
- Publish often, and deploy when you're ready. Publish as often as you like while you build. Publishing doesn't deploy your app, so nothing reaches another org until you deploy. Your published work stays in your source org, even if your session expires or you come back later. Deploy when your changes are complete, tested, and ready for the target org. When you deploy, Builder Central deploys everything that you published since your last deployment.
- Deploy dependencies together. Builder Central tracks dependencies for the metadata that it creates. If your app uses metadata that you created outside Builder Central, make sure that the target org has it, or deploy it together with your app.
- Review before you deploy to production. Check the list of changes, including any that overwrite existing metadata in the target org, such as profiles. Follow your release process.
- Fix the error, and then deploy again. If a deployment fails, Builder Central applies none of your changes to the target org. Fix the error yourself, or ask the agent what failed and to fix it. Then deploy again.
- Understand how the deployment affects different metadata types. Some metadata types can't be overwritten. See [Special Behavior During Deployments](https://help.salesforce.com/s/articleView?id=platform.deploy_special_behavior.htm&type=5&language=en_US).

#### See Also

- [Build an App: The Lifecycle](https://help.salesforce.com/s/articleView?id=platform.builder_central_app_lifecycle.htm&release=264.0.0&type=5 "Every Builder Central build follows the same general flow, whatever you're building. This flow describes the phases in a build from start to finish.")
- [Build an App or Agent in Builder Central](https://help.salesforce.com/s/articleView?id=platform.builder_central_build_first_app.htm&release=264.0.0&type=5 "Here's the fastest way to see how Builder Central works. Follow these steps to build, preview, test, and deploy your first app or agent.")
- [Starter Prompts to Try in Builder Central](https://help.salesforce.com/s/articleView?id=platform.builder_central_starter_prompts.htm&release=264.0.0&type=5 "For concrete starting points, try one of these prompts, and then adapt it to your needs.")
- [What You Need Before You Build](https://help.salesforce.com/s/articleView?id=platform.builder_central_what_to_bring.htm&release=264.0.0&type=5 "Builder Central builds for you, but the best results come from the context you provide. This context is optional, and you don't need it all up front. You share most of it as you describe and refine your app, not in your first prompt.")
- [Builder Central Limitations](https://help.salesforce.com/s/articleView?id=platform.builder_central_limitations.htm&release=264.0.0&type=5 "Builder Central is generally available, but Preview is a beta feature. Keep these limits in mind as you build.")