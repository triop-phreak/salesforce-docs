---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce09297034a228b068d28dc63ef0f64eedd7acfa41060680229e4591eb28bba6
title: Use Your Anthropic API Key in Agentforce Vibes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/agentforcevibes/guides/files/afv-byok.md
canonical_url: https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-byok.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 24805422f0b80928e390d0e69f494e2ca46a1286cd945562f7702cc504bb2eb2
products:
  - Agentforce
---
# Use Your Anthropic API Key in Agentforce Vibes

Use Bring Your Own Key (BYOK) to connect the Agentforce Vibes extension for Visual Studio Code (VS Code), or Agentforce Vibes IDE to your Anthropic account. Add an Anthropic application programming interface (API) key, then select a model from your account in Agentforce Vibes chat.

## How Bring Your Own Key Works

When you use your key, Agentforce Vibes sends model requests directly to Anthropic. Usage data for these requests, such as token counts and request volume, isn't reported to Salesforce. Other product telemetry is unchanged.

**important:** Anthropic's large language model and API are third-party services subject to your applicable terms. Requests with your key bypass the Salesforce large language model gateway and the Salesforce Trust Layer. As a result, Trust Layer features such as toxicity scoring, detection and masking of personally identifiable information (PII) are unavailable.

## Billing and Rate Limits

Anthropic bills your account directly for API requests made with your key. Anthropic’s API rate limits apply. Use the Claude Console to review your usage and limits. Agentforce Vibes also limits how many model calls a single chat turn can make. If you reach this limit, send a new message to continue or break your request into smaller steps.

## Prerequisites

**note:** The Anthropic API key option is available only outside Government Cloud.

### For Developers

- [Set up Agentforce Vibes](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-user-setup.md) in VS Code. Connect to a Salesforce org where your admin has assigned the [required access](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-entitlement-setup.md).
- Confirm that your admin turned on **Bring Your Own Key** for your org.
- Create a regular API key in the Anthropic Console. Agentforce Vibes rejects Anthropic Admin keys.

### For Salesforce Admins

In Setup in your production org, open **Agentforce Vibes Extension**. Review the disclosure and turn on **Bring Your Own Key**. The setting is off by default. It and can be turned on by an admin, or a user with `customize application` permission.

Sandboxes inherit the production setting when you create or refresh them. Scratch orgs inherit it when you create them. To apply a production change to existing development environments, refresh your sandboxes or create new scratch orgs.

## Connect Your Anthropic Account

1. In Agentforce Vibes, open **Settings** and go to **AI Provider**.
2. Expand **Anthropic (your API key)**. Expand the list of other providers if the card isn't visible.
3. Enter your key in **Anthropic API Key** and select **Activate**. If you're replacing a saved key, select **Save**.
4. After Agentforce Vibes checks the key, open the model selector in chat. Select an available Anthropic model. The selector identifies the connection with **Your key** or a key icon in a narrow window.

Agentforce Vibes sends your API key only to Anthropic to verify it and authenticate model requests. If your environment supports secure key storage, Agentforce Vibes saves your key between sessions. If secure storage is unavailable, Agentforce Vibes keeps the key in memory for the current session. After you reload or restart the editor in those environments, enter your key again in **AI Provider**.

To return to Salesforce routing, select **Salesforce Trust API** in **AI Provider** and activate it.

### Set, Import, or Clear a Key from the Command Palette

- **Agentforce: Set Anthropic API Key** saves a new key or replaces the saved key. Use **AI Provider** to activate Anthropic after saving.
- **Agentforce: Import Anthropic API Key from Claude Code Settings** copies a key from Claude Code's managed or user settings. Review the masked key and source path in the confirmation dialog, then select **Import**.
- **Agentforce: Clear Anthropic API Key** removes the key from VS Code secret storage. To revoke the key itself, manage it in the Anthropic Console.

## Troubleshoot the Connection

| What You See                                            | What to Do                                                                                                                                                                               |
| :------------------------------------------------------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The Anthropic card or key commands are missing.         | Confirm that you're connected to the intended Salesforce org and that your admin enabled **Bring Your Own Key**. Check your Agentforce Vibes access if the feature still doesn't appear. |
| Agentforce Vibes reports that there's no saved API key. | Add an API key in **AI Provider** settings.                                                                                                                                              |
| Anthropic rejects your API key.                         | Check that the key is valid and replace it in **AI Provider**. If you entered an Anthropic Admin key, use a regular API key.                                                             |
| Agentforce Vibes can't connect to Anthropic.            | Check your internet connection, then select **Reconnect** on the Anthropic card. If the problem continues, check whether your proxy or firewall allows the connection to Anthropic.      |
| The model selector lists no models.                     | Check that your Anthropic account has models available through its API. If you can't use a model from that account, select another provider in **AI Provider**.                          |
| The connection credential expires during a chat turn.   | Send your message again. You can keep using your current Anthropic API key.                                                                                                              |

## Considerations

- After 30 days without requests that use a saved key, Agentforce Vibes removes its saved copy. Add an API key again to continue using Anthropic models.
- If you switch orgs while Anthropic is active, check the provider in chat. When **Bring Your Own Key** is off in the new org, Agentforce Vibes displays a notice and uses **Salesforce Trust API**. If your admin turns off **Bring Your Own Key** while you’re using Anthropic, the change takes effect the next time you reload the VS Code window.
- Review and test model-generated code and metadata before deploying to a Salesforce org. For guidance, see [Trust and Verification](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-trust.md).
