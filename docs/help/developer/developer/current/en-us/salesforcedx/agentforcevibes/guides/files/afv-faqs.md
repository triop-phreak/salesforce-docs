---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b6b706f6bfa6a7f6876fd6eadb118494ac521639e2603e8fdfdb9c3349efdb4f
title: Frequently Asked Questions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/agentforcevibes/guides/files/afv-faqs.md
canonical_url: https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-faqs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56f1985d6a5ecc933d5ee885cd6b589073b5639d8461b7e9d275476aae9acfa1
products:
  - Agentforce
---
# Frequently Asked Questions

## Setup and Access

**I'm connected to Agentforce Vibes but my prompts get no response. What's wrong?**

The most likely cause is a missing permission set. When no models appear in the model selector, or you can't select any model, your user hasn't been assigned the license or permission set required to use Agentforce Vibes.

Ask your admin to assign one of the following:

- Unmetered access
- Metered access via Flex Credits

After the admin assigns the correct permissions, restart VS Code and try again. See [Usage and Billing](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-admin-billing.md).

**The model selector shows no models. What does that mean?**

No models in the selector means either your AI provider isn't configured yet, or your user doesn't have the required permission set license. Complete AI provider setup first, then confirm your permissions with your admin.

**Agentforce Vibes isn't visible in my org's Setup. Is it supported in my edition?**

Agentforce Vibes isn't available in Group, Professional, or Essentials Editions, or in EU Operating Zone and Government Cloud. If you don't see it in Setup, confirm your org's edition with your admin.

Supported editions: Developer, Enterprise, Partner Developer, Performance, and Unlimited.

**Can I use Agentforce Vibes in a scratch org?**

Yes. See [Use Agentforce Vibes in a Scratch Org](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-scratch-orgs.md).

## Usage and Billing

**I've hit my premium usage limit in unmetered mode. What are my options?**

Agentforce Vibes enforces limits depending on your usage type. To continue after hitting a limit, switch to the default unmetered model, or upgrade to a metered Flex Credits license, or contact your Salesforce account team. See [Billing and Licensing](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-admin-billing.md) for more information.

**Do flex credits have a daily limit?**

No. They are consumption based with no daily limits.

## Troubleshooting

**I'm getting unexpected or inconsistent code suggestions. Could another extension be interfering?**

Yes. Multiple AI-enabled extensions running simultaneously in VS Code can produce unexpected results. Disable all other AI-enabled extensions while using Agentforce Vibes:

1. Click the Extensions icon in the Activity Bar.
2. Search for each AI extension by name.
3. Click **Disable** on each one.
4. Reload VS Code.

**The agent asks for approval on every action. How do I reduce the interruptions?**

Your permission mode is set to **Ask every time**. Switch to **Run safe defaults** to allow the agent to execute allowlisted operations—file reads, Git reads, Salesforce reads, and build/test/lint commands—without prompting.

To change the mode, open Agentforce Vibes Settings and update **Default Session Mode**. You can also configure the command allowlist to add specific commands the agent can run automatically. See [Permissions and Safety](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-permissions-safety.md).

**The Agentforce Vibes extension updated and something stopped working. What should I do?**

Check that your VS Code version meets the minimum supported version. Go to **Help > Check for Updates** (Linux and Windows) or **Code > Check for Updates** (macOS) to update VS Code.

Also confirm that your Salesforce CLI version is V2.91.5 or higher:

```bash
sf --version
```

If the issue persists, disable and re-enable the extension from the VS Code Extensions view, then reload the window.

## Data Privacy and Security

**Will my code be shared outside Salesforce?**

No. Salesforce treats your code as confidential under your Master Subscription Agreement (MSA). Salesforce doesn't use your code to train the global LLM or improve the product. Generated outputs may resemble training data due to the nature of machine learning, but your code isn't retained or shared.

**What data is transmitted when I use Agentforce Vibes?**

Only data you explicitly provide is transmitted to the LLM (Large Language Model):

- Your prompt text
- Code snippets or metadata you select or include
- Session context for continuity
- IDE environment metadata such as language and file type

Code you don't include in a prompt isn't transmitted. All data is handled within Salesforce's trust boundary and isn't stored after the session ends.

**Are my user or org details sent to the LLM?**

No. User or org IDs may be logged to support session continuity and rate limiting, but they aren't transmitted to LLMs. Customer-specific record data and secrets are never shared unless you explicitly include them in a prompt.

Don't include production credentials, API tokens, or sensitive record data in prompts.

**How does Salesforce protect my code before it reaches a model?**

Before processing, Salesforce scrubs personally identifiable information (PII) and secrets from your code, including names, phone numbers, and hard-coded API tokens. Data is encrypted at rest using customer-managed keys. Only Salesforce employees—not contractors—handle your code.

**Is Agentforce Vibes available in the EU?**

Agentforce Vibes isn't available in the EU Operating Zone. It's supported in EU orgs that aren't part of EU Operating Zone, per standard product terms and conditions.
