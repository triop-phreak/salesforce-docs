---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12b06c89df94d3171dbd7cd67e7108bd02f9b15e53e35d44270f591f05054a76
title: Troubleshoot Automated Setup Errors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_troubleshoot_automated_setup_errors.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_troubleshoot_automated_setup_errors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 058c0d1855a3cd94c52572662c142c7dfcd1366ceb6f54f6cd2fe8d4e714ed6a
description: If an automated setup or installation for multisite and tariff comparison fails on an existing org, use the reported error message to resolve the issue and then re-run the installation.
products:
  - Energy and Utilities
release: "264"
---
# Troubleshoot Automated Setup Errors

If an automated setup or installation for multisite and tariff comparison fails on an existing org, use the reported error message to resolve the issue and then re-run the installation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d25764e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25764e74 ">To create and manage decision tables:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25764e74 ">Salesforce Pricing Design Time</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25764e74 ">To manage procedure plan definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25764e74 ">
              <p>Procedure Plan Access</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Salesforce Pricing Design Time User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Resolve decision table editing errors.
    
    If the installation fails with `Can't edit an active Decision Table` error message.
    
    1. From the App Launcher, find and select **Lookup Tables**.
    2. Locate and delete the active table that is causing the error.
    3. Re-run the installation.
2. Resolve conflicting procedure plan definitions.
    
    If the installation fails with `A procedure plan definition with this primary object, process type, and subtype combination already exists` error message.
    
    1. From Setup, in the Quick Find box, enter Procedure Plan Definitions, and then select **Procedure Plan Definitions**.
    2. Delete or rename the conflicting procedure plan record.
    3. Re-run the installation.
3. Resolve inactive default workflow user errors.
    
    If the installation fails with `This flow runs as the default workflow user, but that user is inactive` error message.
    
    1. From Setup, in the Quick Find box, enter Process Automation Settings, and then select **Process Automation Settings**.
    2. For the default workflow user, select an active administrator user.
    3. Save your changes.
    4. Re-run the installation.