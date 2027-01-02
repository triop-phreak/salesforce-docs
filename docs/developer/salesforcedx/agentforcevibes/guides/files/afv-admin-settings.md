---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ca1dc4b1be830e44c0cd5bb4ecd8d65384882ccf344e77ddbaa38160ea8b3f6
title: Set Up Agentforce Vibes for Your Org
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/agentforcevibes/guides/files/afv-admin-settings.md
canonical_url: https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-admin-settings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 07a02800d9ce2f3bdd40ca1fc4cb287f9b7ac3c82c307907993e555682e93b54
products:
  - Agentforce
---
# Set Up Agentforce Vibes for Your Org

Enable and configure Agentforce Vibes for your Salesforce org. As an administrator, you control org-wide access, accept terms and conditions, and set policies that affect all developers.

## Required Editions

**Available in:** Developer, Enterprise, Partner Developer, Performance, and Unlimited Editions

**Inoperable in:** Group, Professional, and Essentials Editions

**Not available in:** EU Operating Zone

EU Operating Zone is a special paid offering that provides an enhanced level of data residency commitment. Agentforce Vibes is supported in orgs in the EU that aren't part of EU OZ, per standard product terms and conditions.

## Enable or Disable Agentforce Vibes

Agentforce Vibes is enabled by default in supported editions.

To enable or disable Agentforce Vibes:

1. Log in to your Salesforce org.
2. Click the Settings icon search for **Agentforce Vibes Extension**.
3. Toggle to enable or disable.

**note:** If you don't see Agentforce Vibes as an option under Setup, it isn't available in your org's edition.

## Enable Agentforce Vibes IDE

Agentforce Vibes IDE is available in sandboxes in supported editions. Once you accept the terms and conditions, the feature becomes available to developers in your org.

To access Agentforce Vibes:

1. Log in to your Salesforce org.
2. Click the Settings icon and select **Agentforce Vibes**.
3. Review and accept the terms and conditions.

The Agentforce Vibes interface is now available from the Settings menu for users in your org.

## Enable Einstein

From Setup, in the Quick Find box, enter `Einstein Setup`, and then select **Einstein Setup**. Make sure that Einstein is enabled. If it isn't, select **Turn on Einstein**.
Einstein is the org-level toggle required for every AI feature. Nothing downstream works until it’s on.

## Assign Licenses

See [Assign Licenses for Agentforce Vibes](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-entitlement-setup.md) for more information.

## Set Telemetry Policy

Telemetry helps monitor and audit Salesforce Generative AI functionality across your org. Review your organization's data collection and privacy policies to determine whether telemetry should be enabled.

Developers must enable telemetry to use the Agentforce Vibes extension. After enabling the extension, they can disable telemetry if your organization's policy permits.

See [Salesforce CLI data collection and metrics](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup/sfdx_dev_cli_telemetry.htm) for details about what data is collected and how it's used.

## Considerations and Limitations

- **Edition Restrictions:** Some Salesforce org editions don't support Agentforce Vibes.
- **Data Residency:** Agentforce Vibes isn't available in EU Operating Zone and Government Cloud due to data residency requirements.
- **AI-Powered Feature:** Code generation and suggestions are powered by AI models. Establish code review policies to ensure generated code meets your organization's quality and security standards.
- **Human Review:** All AI-generated code should be reviewed before deployment to production.
- **Compliance:** Review your organization's AI usage policies and data governance requirements before enabling this feature.
