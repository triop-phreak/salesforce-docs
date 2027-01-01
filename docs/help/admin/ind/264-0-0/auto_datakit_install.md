---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b7797765014b1d8d6597c963579d9e05e1e80c73654ef26dfd2ffb825deecf3
title: Install the Automotive Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_datakit_install.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_datakit_install.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd0bdd690da288b1a55b48c0dc713e99147064ba4b9c060256a70389011a4e01
description: A data kit helps you easily package Data Cloud components such as data model objects, data streams, and calculated insights, and then readily deploy the components in an org of your choice. You can install the Datakit Package for Automotive Cloud in your org, deploy the data streams, and activate the calculated insights.
products:
  - Automotive
release: "264"
---
# Install the Automotive Data Kit

A data kit helps you easily package Data Cloud components such as data model objects, data streams, and calculated insights, and then readily deploy the components in an org of your choice. You can install the Datakit Package for Automotive Cloud in your org, deploy the data streams, and activate the calculated insights.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d133075e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d133075e63 ">To use Data Cloud for Automotive Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d133075e63 ">
              <p>Salesforce org: Automotive Cloud Foundation User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Cloud org: Data
                Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

Make sure that you’re logged in to the Salesforce org where you want to install the package. You must have both Automotive Cloud and Data Cloud enabled in your org and the Salesforce Standard Data Model package of version 1.46 or later must be available in your org.

1. In a browser, enter the installation URL: [https://sf-industries.my.salesforce-sites.com/autoclouddatakitv2](https://sf-industries.my.salesforce-sites.com/autoclouddatakitv2).
2. Enter your username and password for the Salesforce org where you want to install the package, and then click **Log In**.
3. Select the audience for the installation.
    
    For example, **Install for Admins Only**.
4. Click **Install**.
    
    The installation takes a while. You can safely leave this page. You receive an email when the installation is complete.
5. Click **Done**.

To verify that the package was installed, go to Installed Packages in Setup, and look for the name of the package.