---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d96815c6959bdf0c43a60eb9c6054849b3ce22352fcff332a99aa35a1f615005
title: Self-Registration Page Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/external_identity_login_discovery_self_reg_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.external_identity_login_discovery_self_reg_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89294a7e03a8046a0b0b5732aa544fb98ee103e46c8c04990fa41044d8161f4e
description: Depending on your business needs, you can choose from a few page types to implement self-registration for your site. For example, choose a self-registration page type that lets your users register with an email address or phone number.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Self-Registration Page Types

Depending on your business needs, you can choose from a few page types to implement self-registration for your site. For example, choose a self-registration page type that lets your users register with an email address or phone number.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8384e49">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8384e49 ">To access Experience Workspaces:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8384e49 ">
              <ul>
                <li>Access Site Management OR Manage Sites OR Create and Set Up Sites</li>
                <li>AND is a member of the site</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8384e49 ">To create and edit Visualforce pages:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8384e49 ">Customize Application</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8384e49 ">To edit Apex classes:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8384e49 ">
              <ul>
                <li>Author Apex</li>
                <li> AND Customize Application</li>
              </ul>
            </td>
          </tr>
        </tbody>
      </table>

You choose the self-registration page type on the Login & Registration page of the Administration workspace. Here's an overview of each page type and its advantages.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8384e84">Page Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8384e86">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Page Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d8384e84 ">Default Page</td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8384e86 ">Use the Default Page as a starting point for your self-registration
              customizations. You get a simple self-registration page with basic styling. And you
              get complete control over its look and behavior with Visualforce and Apex.</td>
          </tr>
          <tr class="">
            <td data-label="Page Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d8384e84 ">Visualforce Page</td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8384e86 ">Use the Visualforce Page if you want to develop a custom page from scratch.
              Like the Default Page, it gives you complete control over the look and behavior of
              self-registration.</td>
          </tr>
          <tr class="">
            <td data-label="Page Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d8384e84 ">Configurable Self-Reg Page</td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8384e86 ">
              <p>If you're more focused on customizing your functionality than the look of your
                page, use the Configurable Self-Reg Page. This page type generates a handler that
                you can modify for more flexibility over self-registration features. Make it easy
                for guests to join your site by letting them register with their email address,
                phone number, or username. You can also choose whether to require guests to verify
                their identity, and you can decide which information to collect when they register.
              </p>
              <p style="margin-bottom:0;">With this option, the look of your page takes a backseat. You get a basic page
                that's branded according to options you set on the Login &amp; Registration page,
                saving you from creating a custom page.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Page Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d8384e84 ">Experience Builder Page</td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d8384e86 ">
              <p>If you're all about branding, use the Experience Builder page to quickly create
                and style a page that matches your company's brand. With the user-friendly
                Experience Builder design tool, you can drag and drop page components, match the
                page to your site's theme, and more. For more information, see <a href="https://help.salesforce.com/s/articleView?id=sf.community_designer_customize_templates.htm&amp;language=en_US" target="_blank">Customize Sites with
                  Experience Builder</a> in <em>Salesforce Help</em>.</p>
              <p style="margin-bottom:0;">Unlike the other page
                types, the Experience Builder page limits users to registering with a username and
                password, instead of other identifiers such as an email address. If you decide you
                want to use a page type with more self-registration functionality, you can still
                use Experience Builder to manage the rest of your site.</p>
            </td>
          </tr>
        </tbody>
      </table>

When you decide which page type is best for your company's needs, set up self-registration.