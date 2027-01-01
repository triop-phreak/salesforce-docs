---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 10052d7937a0cf7adda4ea78e9520ab19e2680c662e156615f0129bb8351f854
title: Enable Debug Mode for Lightning Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/aura_debug_mode.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.aura_debug_mode.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5fe2c05afea6b934e388453d03318f9597675222ba6ae3e16ccc53980879a99
description: Enable debug mode to make it easier to debug JavaScript code from Lightning components. Only enable debug mode for users who are actively debugging JavaScript. Salesforce is slower for users who have debug mode enabled.
products:
  - Salesforce Platform
release: "264"
---
# Enable Debug Mode for Lightning Components

Enable debug mode to make it easier to debug JavaScript code from Lightning components. Only enable debug mode for users who are actively debugging JavaScript. Salesforce is slower for users who have debug mode enabled.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic (<a href="https://help.salesforce.com/s/articleView?id=xcloud.overview_edition_lex_only.htm&amp;type=5&amp;language=en_US" target="_blank">not available in all
                orgs</a>) and Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available for use in: <span id="aura_debug_mode__aura_editions_text"><a name="aura_debug_mode__aura_editions_text"><!-- --></a><strong>Contact Manager</strong>,
                  <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>,
                  <strong>Unlimited</strong>, and <strong>Developer</strong>
                  Editions</span></p>
              <p style="margin-bottom:0;">Create
                Lightning components using the UI in <span id="aura_debug_mode__editions_create_components"><a name="aura_debug_mode__editions_create_components"><!-- --></a><strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>
                  Editions, or a sandbox</span>.</p>
            </td>

          </tr>
        </tbody>
      </table>

The Lightning Component framework executes in one of two modes: production and debug.

- **Production Mode**: By default, the framework runs in production mode. This mode is optimized for performance. Framework code is optimized and “minified” to reduce the size of the JavaScript code. As a result of this process, the JavaScript code served to the browser is obfuscated. Optimization and minification are performed on framework code only. Custom component code is not minified or obfuscated. Untouched custom component code includes both components you create yourself, and components installed as part of a managed package.
    
    Minification is a performance optimization, not intellectual property protection. Code that’s minified is hard to read, but it’s not encrypted or otherwise prevented from being viewed.
- **Debug Mode:** When you enable debug mode, framework and component JavaScript code isn’t minified and is easier to read and debug. Debug mode also adds more detailed output for some warnings and errors.
    
    Debug mode has a significant performance impact. Salesforce is slower for any user who has debug mode enabled. For this reason, we recommend using it only when actively debugging JavaScript code, and only for users involved in debugging activity. Don’t leave debug mode on permanently. Users who have debug mode enabled see a banner notification once a week while it’s enabled.

To enable debug mode for users in your org:

1. From Setup, enter Debug Mode in the Quick Find box, then select **Debug Mode Users**.
    
    Users with debug mode enabled have a check mark in the Debug Mode column.
2. In the user list, locate any users who need debug mode enabled. If necessary, use the standard list view controls to filter your org’s users.
3. Enable the selection checkbox next to users for whom you want to enable debug mode.
4. Click **Enable**.

To disable debug mode for a user, follow the preceding steps and click **Disable** instead of **Enable**.

#### See Also

- [Lightning Component Framework](https://help.salesforce.com/s/articleView?id=platform.aura_overview.htm&release=264.0.0&type=5 "The Lightning Component framework is a UI framework for developing single-page web apps for mobile and desktop devices.")
- [Lightning Aura Components Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/)