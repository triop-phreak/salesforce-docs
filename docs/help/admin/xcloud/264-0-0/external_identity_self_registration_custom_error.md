---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e513f57c4011858a5c22e616689d83589131d416ae2d2e8bf25c58c251059b0
title: Create Custom Error Messages in the Configurable Self-Reg Handler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/external_identity_self_registration_custom_error.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.external_identity_self_registration_custom_error.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 785085aab4ad8c3176b18f88d3196ad4cff11afda8d36f1cbf1c4be08ea9be91
description: If a user makes a mistake when trying to self-register for your site, the Apex handler displays a generic error message. You can customize the error message that appears on the self-registration page and verify pages using the Auth.DiscoveryCustomErrorException exception.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Create Custom Error Messages in the Configurable Self-Reg Handler

If a user makes a mistake when trying to self-register for your site, the Apex handler displays a generic error message. You can customize the error message that appears on the self-registration page and verify pages using the `Auth.DiscoveryCustomErrorException` exception.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d43340e52">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43340e52 ">To access Experience Workspaces:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43340e52 ">
              <ul>
                <li>Access Experience Management OR Manage Experiences OR Create and Set Up
                  Experiences</li>
                <li>AND is a member of the Experience Cloud site</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43340e52 ">To create and edit Visualforce pages:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43340e52 ">Customize Application</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43340e52 ">To edit Apex classes:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43340e52 ">
              <ul>
                <li>Author Apex</li>
                <li> AND Customize Application</li>
              </ul>
            </td>
          </tr>
        </tbody>
      </table>

If you selected the Email or Text Message verification methods when you configured self-registration, custom error messages appear on the verify page. If you selected **None** for the verification method, the error message appears on the self-registration page.

1. From Setup, in the Quick Find box, enter Apex, and then select **Apex Classes**.
2. From the list of Apex classes, find the class that implements `Auth.ConfigurableSelfRegHandler`.
    
    You can find the name of the handlers on the Login & Registration page of the Administration workspace. If you haven’t renamed the handler, the name is similar to `AutocreatedConfigSelfReg1532475901849`
3. To add the custom error message, edit the Apex class using the `Auth.DiscoveryCustomErrorException` exception.
    
    For example, `throw new Auth.DiscoveryCustomErrorException('Custom error message defined by the admin.')`.
4. (Optional) Instead of entering the custom error message in the Apex class, you can create the error message as a custom label.
    
    Custom labels are custom text values that can be translated to the user’s native language. In this example, `CustomError` is a custom label.
    
    `throw new Auth.DiscoveryCustomErrorException(Label.CustomError)`
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_note.png)
    
    Note You create a custom error message from the Custom Labels Setup page. The error message can be up to 200 characters.