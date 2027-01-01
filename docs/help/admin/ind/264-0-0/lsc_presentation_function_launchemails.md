---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d86b26152cda7a3a919eeffa4598ebf868d522ac29a680d18cbb18936693e9fc
title: launchEmails Function
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_presentation_function_launchemails.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_function_launchemails.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ea2c54a057b87fce89d2a5fabb2cc2837d0083837657dfb3ebbc2576edd2ac5
description: Opens the Send Email window with the email templates that are available to the user.
products:
  - Life Sciences
release: "264"
---
# launchEmails Function

Opens the Send Email window with the email templates that are available to the user.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Syntax

```
PresentationPlayer.launchEmails(templates)
```

## Arguments

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85417e81">Argument</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85417e84">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Argument" class="slds-cell-wrap" style="vertical-align:top;" headers="d85417e81 "><code>templates</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d85417e84 ">
              <p>A comma-separated list of email template names to include in the Send Email
                window.</p>
              <p style="margin-bottom:0;">If left blank, users see all templates that are available for the selected
                territory.</p>
            </td>

          </tr>
        </tbody>
      </table>