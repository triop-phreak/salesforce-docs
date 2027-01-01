---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 724e3d7d1846d715d6dec94604d0386d31ef9c52fddc09208f4c390d680abf4d
title: Guest User and Site.com User Licenses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/users_license_types_sites.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.users_license_types_sites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 532303e63cd2162fe5c58d5fbc88583bcb0d58afc0fb0fb73fcc95c8e62d39c1
description: Sites and Site.com users can have Guest User or Site.com Only user licenses.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Guest User and Site.com User Licenses

Sites and Site.com users can have Guest User or Site.com Only user licenses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Edition requirements vary by user license type.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:14.499999999999998%">
          <col style="width:85.5%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <samp class="parmname">Guest User</samp>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Designed for public users who access your Site.com or Experience Cloud sites. If digital
                experiences are enabled, these users also have
                access to public pages in your Experience Cloud
                sites. Site visitors have access to any
                information made available in an active public
                site. Each site has a dedicated guest user
                profile. </p>
              <p>For Site.com, <strong>Developer</strong>,
                <strong>Enterprise</strong>, <strong>Unlimited</strong>, and
                <strong>Performance</strong> Editions each come with
                unlimited Guest User licenses.
              </p>
              <p>For
                Salesforce sites, <strong>Enterprise</strong>,
                <strong>Unlimited</strong>, and <strong>Performance</strong> Editions
                come with 100 Guest User licenses.
                <strong>Developer</strong> Edition comes with one Guest User
                license.
              </p>
              <ul>
                <li>You can't purchase additional Guest User
                  licenses for Salesforce sites.</li>
                <li>The Authenticated Website high-volume portal
                  user license is designed to be used with
                  Salesforce sites. Because it's designed for high
                  volumes, it's be a cost-effective option to use
                  with Salesforce sites.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <samp class="parmname">Site.com Only</samp>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Designed for <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Edition users who
                need access to Site.com but not to standard CRM functionality. Site.com Only users are
                entitled to the same rights as Lightning Platform - One App users, plus they have access to
                the Content app. However, they don't have access to the Accounts and Contacts objects. Users
                have access to an unlimited number of custom tabs but are limited to the use of one custom
                app, which is defined as up to 20 custom objects.</p>
              <p style="margin-bottom:0;"> Each Site.com Only user also needs
                either a Site.com Contributor or Site.com Publisher feature license to access
                Site.com.</p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [User Licenses](https://help.salesforce.com/s/articleView?id=platform.users_understanding_license_types.htm&release=264.0.0&type=5 "Every user requires a user license to access Salesforce. Depending on your product, edition, and add-ons, there are various types of user licenses available. See how user licenses work to ensure you’re allocating them appropriately and effectively.")