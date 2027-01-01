---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d1ced1b412103821f4cb82f0a83c77db108a485a5254e41bc90fe3141b515ac
title: Login Page Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/external_identity_login_discovery_login_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.external_identity_login_discovery_login_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4f23b96d4bba4ae9fba0dbcc95b4062a57b7184ab3c0d366781f7715fd28de0
description: When you create an Experience Cloud site with a template, Salesforce takes care of the login process. You can choose from a few login page types to control the login experience for your site.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Login Page Types

When you create an Experience Cloud site with a template, Salesforce takes care of the login process. You can choose from a few login page types to control the login experience for your site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d53838e49">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53838e49 ">To access Experience Workspaces:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53838e49 ">
              <ul>
                <li>Access Experience Management OR Manage Experiences OR Create and Set Up
                  Experiences</li>
                <li>AND is a member of the Experience Cloud site</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53838e49 ">To create and edit Visualforce pages:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53838e49 ">Customize Application</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53838e49 ">To edit Apex classes:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53838e49 ">
              <ul>
                <li>Author Apex</li>
                <li> AND Customize Application</li>
              </ul>
            </td>
          </tr>
        </tbody>
      </table>

You choose the login page type on the Login & Registration page of the Administration workspace.

Here's a summary of each page type and its purpose.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d53838e86">Login Page Type</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d53838e88">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Login Page Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d53838e86 ">Default Page</td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d53838e88 ">Use the Default Page as a starting point for your login page customizations.
                You get a simple login page with basic styling. And you get complete control over
                its look and behavior with Visualforce and Apex.</td>
            </tr>
            <tr class="">
              <td data-label="Login Page Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d53838e86 ">Login Discovery Page</td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d53838e88 ">
                <p>Use this login page to help you configure passwordless login. With
                  passwordless login, you can let users log in with their email address or phone
                  number.</p>
                <p style="margin-bottom:0;">With this option, the look of your page takes a backseat. You get a
                  basic page that's branded according to options you set on the Login &amp;
                  Registration page, saving you from creating a custom page.</p>
              </td>
            </tr>
            <tr class="">
              <td data-label="Login Page Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d53838e86 ">Experience Builder Page</td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d53838e88 ">
                <p>Use the Experience Builder Page to quickly create and style a page that
                  matches your company's brand. With the user-friendly Experience Builder design
                  tool, you can drag page components, match the page to your site's theme, and more.
                  For more information, see <a href="https://help.salesforce.com/s/articleView?id=sf.community_designer_customize_templates.htm&amp;language=en_US" target="_blank">Customize Sites with
                    Experience Builder</a> in <em>Salesforce Help</em>.</p>
                <p>Unlike the other page
                  types, the Experience Builder page limits users to logging in with a username
                  and password.</p>
                <p style="margin-bottom:0;">To use the Experience Builder page, you must first publish
                  your site.</p>
              </td>
            </tr>
            <tr class="">
              <td data-label="Login Page Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d53838e86 ">Visualforce Page</td>
              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d53838e88 ">
                <p>Use the Visualforce Page if you want to develop a custom page from scratch.
                  Like the Default Page, it gives you complete control over the look and behavior of
                  self-registration.</p>
                <p style="margin-bottom:0;">You can only use this option for LWR sites configured to
                  use a Visualforce Page before Summer ’23 and Aura sites.</p>
              </td>
            </tr>
          </tbody>
        </table>