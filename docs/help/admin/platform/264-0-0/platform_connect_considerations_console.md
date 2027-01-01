---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f4599aa633175644c5abe9054ccdeee9a6bf0e35bfd1d6d4db748d2246ab3ac
title: Salesforce Connect Support for the Salesforce Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/platform_connect_considerations_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.platform_connect_considerations_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3fcb1bed575d76dc1b0d2629b08ad23e3ac90ec930d771a530f2c6c4c2d491da
description: You can access external objects from the Salesforce console only in Salesforce Classic. Other consoles, such as the Salesforce console in Lightning Experience, aren’t supported.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Salesforce Connect Support for the Salesforce Console

You can access external objects from the Salesforce console only in Salesforce Classic. Other consoles, such as the Salesforce console in Lightning Experience, aren’t supported.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience (not for high-data-volume
            external objects)</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <strong>Developer</strong> Edition</p>
            <p style="margin-bottom:0;">Available for an extra cost
              in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong>
              Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

External objects haven’t been fully adapted to a console and can cause unexpected behaviors. Unlike other objects that haven’t been fully adapted to a console, external objects aren’t marked with asterisks in the console setup area.

#### See Also

- [Salesforce Console in Salesforce Classic](https://help.salesforce.com/s/articleView?id=service.console2_classic_intro.htm&type=5&language=en_US)
- [Salesforce Classic Console Limitations](https://help.salesforce.com/s/articleView?id=service.console2_limitations.htm&type=5&language=en_US)
- [Salesforce Connect](https://help.salesforce.com/s/articleView?id=platform.platform_connect_about.htm&release=264.0.0&type=5 "Salesforce Connect provides seamless integration of data across system boundaries by letting your users view, search, and modify data that’s stored outside your Salesforce org. For example, perhaps you have data that’s stored on premises in an enterprise resource planning (ERP) system. Instead of copying the data into your org, you can use external objects to access the data in real time via web service callouts.")
- [Salesforce Platform Features Supported by Salesforce Connect](https://help.salesforce.com/s/articleView?id=platform.platform_connect_considerations.htm&release=264.0.0&type=5 "Salesforce Connect provides seamless integration with the Salesforce Platform and enables users to view, search, and modify external object data.")