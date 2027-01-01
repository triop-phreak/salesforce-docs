---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 334050855a1c4bd6ee88f4c080ae5716007d3d231ae7373c5089a1bc7e591acc
title: Install Identity Connect
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/identityconnect_install.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.identityconnect_install.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8abd1f58dd4b7afd7a573231bdd90877babe4cf23376dc5432ca1b0a358dada1
description: Identity Connect is installed on a server for all your licensed users to access. Before installing Identity Connect, create an Identity Connect integration user record in Salesforce. This user record isn’t actually a user, but instead, it’s used by Identity Connect to integrate AD user account updates with Salesforce user records. We recommend using the Identity Connect integration user solely for Identity Connect integrations.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Install Identity Connect

Identity Connect is installed on a server for all your licensed users to access. Before installing Identity Connect, create an Identity Connect integration user record in Salesforce. This user record isn’t actually a user, but instead, it’s used by Identity Connect to integrate AD user account updates with Salesforce user records. We recommend using the Identity Connect integration user solely for Identity Connect integrations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. <strong>Developer</strong> Edition includes 10 Identity Connect permission set licenses.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17630e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17630e72 ">To install Identity Connect:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17630e72 ">Manage Users</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17630e72 ">To integrate AD user accounts with Salesforce user accounts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17630e72 ">Identity Connect 3 Integration</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_important.png)

Important As of the Winter ’22 release, Identity Connect 2.1 and Identity Connect 3.0.1.2 aren't available or supported. For improved security, download Identity Connect 7.1.6. Identity Connect 7.1.6 adds to the extensive security improvements introduced in Identity Connect 7.1.1. Before downloading, make sure that you have the latest version of the Identity Connect managed package installed.

To install Identity Connect, you must have at least one Identity Connect license. Contact Salesforce to purchase Identity Connect. Identity Connect doesn’t appear in Setup until Salesforce adds the feature.

1. From Setup, in the Quick Find box, enter Identity Connect, and then select **Identity Connect**.
2. Click the download link that corresponds to your operating system.
3. Install Identity Connect. For help, see [Salesforce Identity Connect Implementation Guide](https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/identity_connect_impl_guide_v7.1.5.pdf).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_note.png)

Note To request information on how to obtain the underlying source code in Identity Connect, which is licensed under the Common Development and Distribution License, contact your Salesforce representative.