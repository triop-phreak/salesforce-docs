---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f83c5297dc2abb9065a0630ac92015e95213384a7335a24bae99fdb435248141
title: Customize Code for Lightning Components on Login Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_custom_login_self_reg_lightning.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_custom_login_self_reg_lightning.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed74cd607bf423f26bd589c90072622f4fe0463728243d82fca4f1366df2e9d5
description: To add custom logic to the Login pages in Experience Builder sites, customize the Lightning component for those pages.
products:
  - Experiences
release: "264"
---
# Customize Code for Lightning Components on Login Pages

To add custom logic to the Login pages in Experience Builder sites, customize the Lightning component for those pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d120168e70">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d120168e70 ">To create and edit Lightning components:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d120168e70 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Each site has these default Login pages: Check Password, Forgot Password, Login, Login Error, and Register. And each Login page has a standard Lightning component that drives this functionality. If your company or site has any usability, security, or accessibility requirements that aren't supported by preconfigured login components, you can customize the login experience by creating custom components and adding code logic.

1. From Setup, in the Quick Find box, enter Lightning Components, and then select **Lightning Components**.
2. To customize a component, click the one that you want. For example, to customize the login experience, click loginForm.
    
    ![List of Lightning components](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/lightning_components.png)
3. On the Lightning component detail page, click **Developer Console**.
4. In the Developer Console workspace, add `implements="forceCommunity:availableForAllPageTypes"` to the `<aura:component>` tag. Implementing the `forceCommunity:availableForAllPageTypes` interface exposes the component in Experience Builder.
5. Add custom code logic and save your changes as a new custom component.
6. Go back to Experience Builder in your site and bring up the Login page from the list of pages. The custom component you created appears on the list of components.
    
    ![Custom Lightning component in Experience Builder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/networks_lightning_custom_component.png)