---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6576bb35e714075e44ff820fd2a5f06b2d0aa1dd774ec9eea36df8b67fcfb2d5
title: Troubleshooting Quick and Custom Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_quick_action_management_troubleshooting.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_quick_action_management_troubleshooting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6fa8c16d538bec93601b8f09dda355d4cb0ce5459130aafca8b1623c2acf07c0
description: Reference for diagnosing and resolving common Quick Action and Custom Action issues in Life Sciences Cloud.
products:
  - Life Sciences
release: "264"
---
# Troubleshooting Quick and Custom Actions

Reference for diagnosing and resolving common Quick Action and Custom Action issues in Life Sciences Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Action Appears on the Record Page but Not on the Home Page, Calendar, or Search

The Admin Console controls these locations, not page layouts. Add a Quick Action or Custom Action record with the appropriate Location field set.

## Configured Actions Don't Appear on an Object

To turn on dynamic actions, from the Admin Console, select **Mobile**, then select **Application Settings**, then select **Enable Dynamic Actions**.

- If dynamic actions are on, only actions configured on the object's Lightning record page appear. Add actions to the Highlights Panel component on the Lightning record page.
- If dynamic actions are off, only actions configured in the object's page layouts appear.

Generate a new metadata cache after you make configuration changes.

## Configured Custom Action Doesn't Appear on a Record Page

Custom actions require a corresponding standard action counterpart to appear on record pages. Create a standard action in Salesforce (Buttons, Links, and Actions), and add it to the object's page layout or Lightning record page.

Custom actions on custom pages, such as the home page and Next Best Customer, don't require a standard action counterpart.

## Inline LWC Component Doesn't Appear in Record Page Tabs on iPad

Inline LWC components embedded in record page tabs require a Quick Action defined on the object in Object Manager. The Quick Action's **Name** field must match the component name exactly. For example, a component named `lscMobileInline_HelloWorld` requires a Quick Action with the name `lscMobileInline_HelloWorld`. You don't need to add the action to a page layout. This requirement applies to any object where the component is deployed and doesn't apply to LWC quick actions or components on the Home Page.

To resolve this:

1. From Setup, open **Object Manager**, select your object, click **Buttons, Links, and Actions**, and click **New Action**.
2. Set **Action Type** to **Lightning Web Component**, select your component, and set the **Name** field to match the component name exactly (for example, `lscMobileInline_HelloWorld`).
3. From the Admin Console, generate a new metadata cache.

## Configuration Changes Don't Appear in the App

All configuration changes—quick actions, custom actions, and page layouts—require a new metadata cache to take effect. From the Admin Console, select **Mobile**, select **Metadata Cache**, and then select **Create New Cache**.

## Custom Action Label Fails to Translate

Custom actions that appear on custom pages, such as the home page and Next Best Customer, use the MasterLabel as a custom label key (this behavior is a Summer '26 change). Create a matching custom label to provide a translation.

Custom actions that appear on record pages use the standard action's translated label instead. Configure the translation on the standard action counterpart.

## LWC Action Doesn't Go to the Record Detail After Creation

This behavior is a current limitation of LWC in the Life Sciences Cloud mobile app. Because the server creates records directly, the app requires a round-trip sync before the record appears.

## Translate a Quick Action Label for the Salesforce Mobile App

Create or use an existing custom label in your org whose API name matches the MasterLabel of the quick action record. The translated custom label appears automatically after a metadata sync.

The key used in the Life Sciences Cloud mobile app (MasterLabel) can differ from the key used on the desktop site (SObject + Action Name), so configure both separately.