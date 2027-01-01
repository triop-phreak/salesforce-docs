---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57dd7615238450ed62cb56b8d07eff0486ff51de4939a956da7b2fa367eea79f
title: Automate Browser-Based Tasks With Bridget
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_bridget_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_bridget_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dfbd9d239b24b21595a1f85807523349bb118997f24ab705ad635e2e0671572b
description: Use Bridget to repeat work in browser-based systems when an existing integration can't complete it.
products:
  - Cross Cloud
release: "264"
---
# Automate Browser-Based Tasks With Bridget

Use Bridget to repeat work in browser-based systems when an existing integration can't complete it.

Bridget is generally available in AMER. It learns a task by watching you complete it in a safe test environment. After you review and approve the task, Bridget repeats those steps whenever your workflow reaches that point.

## When to Use Bridget

Use Bridget for repeatable work with clear business rules in target systems, such as creating a supplier record after someone approves the supplier. Use Bridget when an existing integration can't complete the work for you.

The target system is the website where Bridget completes the work. It must be available in a browser at one URL. Use a sandbox and sign-in to teach Bridget the task. Desktop applications aren't supported.

A Bridget recording works with one browser-based system. To automate work across multiple systems, configure a separate Bridget task for each system and connect the tasks in a blueprint.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-agentforce_operations-264-0-0-production-enus/5deff087-c30e-4bac-914d-a5e32d5960a8/images/icon_note.png)

Note Bridget isn't a prebuilt integration and learns to complete tasks based on your instructions. When an existing integration API can complete the work, use that integration API instead.

## How Bridget Works

Teach Bridget

Record yourself completing a task in a test environment. You can also add guided instructions or use exploration.

Review and use the task

Review what Bridget learned, test the task, and add the approved task to a blueprint.

Handle website changes

When a website changes, Bridget can identify and try to repair the affected task step.

## Browser-Based Target Systems

Before you add a Bridget task, ask an administrator to configure and approve a connection to the target system. Approved systems appear under **Validated** in Bridget **Systems**.

Desktop applications aren't supported.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-agentforce_operations-264-0-0-production-enus/5deff087-c30e-4bac-914d-a5e32d5960a8/images/icon_important.png)

Important It's you responsibility to configure and use Bridget in accordance with the target system's terms of service. Bridget behaves similarly to Robotic Process Automation (RPA) and navigates the target system through the UI. If your target system doesn't allow RPA or bots, don't use Bridget.

## Runner and Credentials

The Bridget runner runs in your environment and is the only Bridget component that signs in to target systems, reads records, or drives browser screens. The runner opens an outbound-only connection to Salesforce. Salesforce can't initiate a connection to the runner, so Bridget doesn't require inbound firewall rules.

The runner runs as a Docker container in your environment and uses dedicated service accounts to access approved target systems. Salesforce stores target-system credentials in Salesforce Key Management System. The Salesforce control plane decrypts credentials before the runner uses them to access an approved target system. Bridget doesn't support a customer-provided vault. Bridget records each action and its result.

## Authentication Requirements

For each target system, we recommend that you create a dedicated service account and give it only permissions needed for its automated tasks. Bridget supports time-based one-time password (TOTP) multi-factor authentication and mutual TLS (mTLS). CAPTCHA challenges aren't supported.

Don't share runner credentials with blueprint editors. Review service-account permissions regularly, and update or remove a connection when its target system, credentials, or access requirements change.

## AI Repair and Data Handling

Before you use Bridget, review data shown on target-system pages. During UI repair, Bridget can send screenshots, metadata, document object model (DOM) content, accessibility information, and the original UI-operating script to a large language model (LLM). Business-data masking isn't available.

Bridget uses AI to learn and repair tasks. A production run uses an approved, deterministic script. If Bridget can't complete a step, it can send a screenshot to an LLM to repair the step. Learning takes place in a sandbox or non-production tenant. You configure AI repair per task and you can turn it off for sensitive integrations.

Credentials are removed from screenshots and DOM content before they leave the runner. UI repair is disabled for sign-in flows.

## Security Documentation

For security documentation used in customer diligence, contact Salesforce support at [agentsupplychain@salesforce.com](mailto:agentsupplychain@salesforce.com).

## Limits

A Regrello process can include up to five Bridget tasks, including tasks in linked child blueprints. You can't add more than five Bridget tasks to a blueprint or publish more than five total Bridget tasks across a parent blueprint and its child blueprints.

## Before You Begin

Work with an Admin to set up Bridget and approve a target-system connection. The Bridget runner is the secure Bridget service that connects to your target systems. Then create and test a Bridget task in a sandbox and draft blueprint before you publish the blueprint.

## Next Steps

- **[Set Up the Bridget Runner](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_bridget_runner.htm&release=264.0.0&type=5)**  
    Install the Bridget runner once on a Linux virtual machine so Bridget can reach your target systems. Provision the virtual machine, create runner credentials, load the Docker image, start the runner, and confirm that it is online.
- **[Set Up Bridget for Your Workspace](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_bridget_setup.htm&release=264.0.0&type=5)**  
    Add a Bridget integration so blueprint editors can use an approved browser-based system in Bridget tasks.
- **[Record a Task for Bridget](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_bridget_record_task.htm&release=264.0.0&type=5)**  
    Show Bridget how to complete one repeatable task by recording yourself completing it in a test environment.
- **[Create and Test a Bridget Task](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_bridget_create_test_task.htm&release=264.0.0&type=5)**  
    Create a Bridget task by recording work you already know how to do, reviewing what Bridget learned, and testing it before you use it in a live workflow.
- **[Configure Automatic Repair for a Bridget Task](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_bridget_automatic_repair.htm&release=264.0.0&type=5)**  
    Choose what Bridget can do when a browser step fails. Automatic repair is the saved default for a task's integration.
- **[Troubleshoot Bridget](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_bridget_troubleshooting.htm&release=264.0.0&type=5)**  
    Fix common problems when you set up, teach, or run Bridget tasks.