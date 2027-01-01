---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c015a1d1cb0cf0bfae54f82ef50a3449dd65091ecf628e58a788c6674a842643
title: Install the Consumer Goods Cloud Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_datakit_install.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_datakit_install.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1f2577295e430e81eec44a2a77183576d8f3f4fcfed3926e3bd13cf5c5f3a4d
description: Install the data kit package in your Salesforce org and deploy data streams to enable Consumer Goods Cloud data to flow into Data Cloud DMOs.
products:
  - Consumer Goods
release: "264"
---
# Install the Consumer Goods Cloud Data Kit

Install the data kit package in your Salesforce org and deploy data streams to enable Consumer Goods Cloud data to flow into Data Cloud DMOs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d101572e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d101572e58 ">To use Data Cloud for Consumer Goods Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d101572e58 ">
              <p>Salesforce org: Lightning Retail Execution Plus</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Cloud org:
                Data Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

Make sure that you’re logged in to the Salesforce org where you want to install the package. You must have both Consumer Goods Cloud and Data Cloud enabled in your org and the Salesforce Standard Data Model package of version 1.132 or later must be available in your org.

Read the [key considerations](https://help.salesforce.com/s/articleView?id=ind.cg_concept_key_considerations_for_consumer_goods_data_kit.htm&release=264.0.0&type=5 "Consumer Goods Cloud supports these data kits to install data model objects into Data 360.") before you start the installation.

1. In a browser, enter either of these URLs.
    - To install the Retail Execution Base data kit, enter [https://login.salesforce.com/packaging/installPackage.apexp?p0=04t8b000000uYHF](https://login.salesforce.com/packaging/installPackage.apexp?p0=04t8b000000uYHF).
    - To install the Retail Execution Enhanced data kit, enter [https://login.salesforce.com/packaging/installPackage.apexp?p0=04tHr000001GiMEIA0](https://login.salesforce.com/packaging/installPackage.apexp?p0=04tHr000001GiMEIA0).
2. Enter your username and password for the Salesforce org where you want to install the package, and then click **Log In**.
3. Select the audience for the installation.
    
    For example, **Install for Admins Only**.
4. Click **Install**.
    
    The installation takes a while. You can safely leave this page. You receive an email when the installation is complete.
5. Click **Done**.

To verify that the package was installed, go to Installed Packages in Setup, and look for the name of the package.