---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6183f7c3959b2ff566929d77ef09bdddf537fe961f28e225f87050a3fd325d36
title: Create an Email Action Example with Specified Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_an_email_action_example_with_specified_fields_52234.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_email_action_example_with_specified_fields_52234.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 990a4f0712d620a7cd5e256f1695c59df2e336f86bcf7d1cd5b0ed4419b1b302
description: In this example, an Integration Procedure accepts email, ccemail, subject, and message input parameters and uses them to compose and send an email.
products:
  - Omnistudio
release: "264"
---
# Create an Email Action Example with Specified Fields

In this example, an Integration Procedure accepts `email`, `ccemail`, `subject`, and `message` input parameters and uses them to compose and send an email.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note

- Importing Omnistudio for Managed Packages data packs into Omnistudio orgs is supported, and conversion is automatic.
- Importing Omnistudio DataPacks into Omnistudio for Managed Packages orgs isn't supported.

To build this Integration Procedure:

1. From the App Launcher, find and select **Omnistudio Integration Procedures**.
2. Click **New**.
3. Enter a unique name, type, and subtype for your Integration Procedure.
4. Enter a description for your Integration Procedure.
5. Save your changes. The Integration Procedure canvas opens.
6. Add an Email Action component.
    - To open the Elements panel, click **+**, select **Email**, click ![Three dots](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/threedots_60.png), and select **Details**.
    - If you’re using the designer on a managed package, open the Available Components panel, and drag Email Action to the Structure panel.
7. In the Email Action Properties tab:
    1. Deselect **Use Template**.
    2. Add these properties:
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:33.33333333333333%">
                  <col style="width:66.66666666666666%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d63189e168">
                      <p style="margin-bottom:0;">Property</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d63189e174">
                      <p style="margin-bottom:0;">Value</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d63189e168 ">
                      <p style="margin-bottom:0;">TO EMAIL ADDRESS LIST</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d63189e174 ">
                      <p style="margin-bottom:0;">Click <strong class="uicontrol">Add Recipient</strong> and enter
                        <code>%email%</code>.
                      </p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d63189e168 ">
                      <p style="margin-bottom:0;">CC EMAIL ADDRESS LIST</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d63189e174 ">
                      <p>Click <strong class="uicontrol">Add Recipient</strong> and enter
                        <code>%ccemail1%</code>.
                      </p>
                      <p style="margin-bottom:0;">Click <strong class="uicontrol">Add Recipient</strong> again and
                        enter <code>%ccemail2%</code>.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d63189e168 ">
                      <p style="margin-bottom:0;">Email Subject</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d63189e174 ">
                      <p style="margin-bottom:0;">Enter <code>%subject%</code>.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d63189e168 ">
                      <p style="margin-bottom:0;">Email Body</p>
                    </td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d63189e174 ">
                      <p style="margin-bottom:0;">Enter <code>%message%</code>.</p>
                    </td>

                  </tr>
                </tbody>
              </table>
8. To enter values for the input parameters, open the Email Action Preview tab.
    
    Under Input Parameters in the Preview tab, toggle between **Edit as Params** and **Edit as JSON** to specify the input parameters either in fields or as JSON.
    
    - To use **Edit as Params**, click **Add New Key/Value Pair** five times and add these input parameters in the Key and Value fields:
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:33.33333333333333%">
                <col style="width:66.66666666666666%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d63189e317">
                    <p style="margin-bottom:0;">Key</p>
                  </th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d63189e323">
                    <p style="margin-bottom:0;">Value</p>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d63189e317 ">
                    <p style="margin-bottom:0;">email</p>
                  </td>

                  <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d63189e323 ">
                    <p style="margin-bottom:0;">
                      <var>your_email_address</var>
                    </p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d63189e317 ">
                    <p style="margin-bottom:0;">ccemail1</p>
                  </td>

                  <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d63189e323 ">
                    <p style="margin-bottom:0;">
                      <var>first_ccemail_address</var>
                    </p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d63189e317 ">
                    <p style="margin-bottom:0;">ccemail2</p>
                  </td>

                  <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d63189e323 ">
                    <p style="margin-bottom:0;">
                      <var>second_ccemail_address</var>
                    </p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d63189e317 ">
                    <p style="margin-bottom:0;">subject</p>
                  </td>

                  <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d63189e323 ">
                    <p style="margin-bottom:0;">Test Email</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d63189e317 ">
                    <p style="margin-bottom:0;">message</p>
                  </td>

                  <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d63189e323 ">
                    <p style="margin-bottom:0;">This email is a test.</p>
                  </td>

                </tr>
              </tbody>
            </table>
    - To use **Edit as JSON**, add these input parameters as key-value pairs in a JSON object:
        
        ```
        {
          "email": "your_email_address",
          "ccemail1": "first_ccemail_address",
          "ccemail2": "second_ccemail_address",
          "subject": "Test Email",
          "message": "This email is a test."
        }
        ```
9. Click **Execute**. In a few minutes, the test email is sent from your org to the specified recipients.