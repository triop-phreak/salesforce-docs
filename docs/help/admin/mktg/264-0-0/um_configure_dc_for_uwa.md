---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c40b81b8a0a9cd7dfdfeae114fca15bc44736902c7ab127218fc160a6e35fe3b
title: Configure Data Cloud for Unified WhatsApp
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_configure_dc_for_uwa.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_configure_dc_for_uwa.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75797cf006251d82c5fdd2a55ccb44be7112b43cf8119c24d25d2f53195c6e9b
description: Data Cloud helps you store consent and engagement data for Unified WhatsApp conversations.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Configure Data Cloud for Unified WhatsApp

Data Cloud helps you store consent and engagement data for Unified WhatsApp conversations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: </p>
              <ul>
                <li><strong>Enterprise</strong> and <strong>Unlimited</strong> Editions for Service Cloud</li>

                <li><strong>Growth</strong> or <strong>Advanced</strong> Editions Marketing Cloud Next</li>

                <li><strong>Pro+</strong>, <strong>Corporate+</strong>, and <strong>Enterprise+</strong> Editions for Marketing
                  Cloud Engagement</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d19336e92">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19336e92 ">To set up Data Cloud</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19336e92 ">Data Cloud Architect Permission Set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-unified_messaging-264-0-0-production-enus/b99c6e61-18ca-4a1a-bfc5-4998557cc782/images/icon_note.png)

Note WhatsApp in Unified Messaging requires the Salesforce Standard Data Model package version 1.69 or later and the UnifiedMessagingConsent package version 1.3 or later. If your account uses earlier versions, you can upgrade them without losing your existing consent data.

## Activate Data Cloud

Turn on Data Cloud if you haven't already.

1. On the app launcher, select **Data Cloud**.
2. Make sure that Data Cloud is activated. If not, click **Get Started**, and wait for setup to complete, which takes about 30 minutes.

## Install Your Data Kits

Complete this one-click installation of data kits, which allow you to manage the required data streams for Unified WhatsApp.

1. In Setup, in the Quick Find box, enter Your Numbers, and select **Your Numbers**.
2. Under Channel Setup, click **Install**. This process installs your required data kits for Unified WhatsApp, and it takes 5-10 minutes to complete.

## Install Your Data Streams

A data stream brings raw data from various sources into Salesforce Data Cloud, transforms it into a standardized format, and keeps it updated for immediate use. Install the four data streams that inform Unified WhatsApp.

1. Return to the Data Cloud app in the app launcher, and select the **Data Streams** tab.
2. Click **New**.
3. Click **Installed Data Kits & Packages**, and click **Next**.
4. Deploy the UnifiedWhatsAppPackage Data Stream.
    1. On the Installed Packages tab, select **UnifiedWhatsAppPackage**.
    2. In the list of packages, select **WhatsappEngagement**, and click **Next**.
    3. Deploy the data stream.
5. Deploy the Consent Audit Trail Data Stream.
    1. Back on the Data Streams tab, click **New**.
    2. Under Other Sources, select **Installed Data Kits & Packages**, and click **Next**.
    3. On the Installed Packages tab, select **UnifiedMessagingConsent**.
    4. In the list of packages, select the item containing the text ConsentAuditTrail, and click **Next**.
    5. Deploy the data stream.
6. Deploy the Messaging Consent Data Stream.
    1. Back on the Data Streams tab, click **New**.
    2. Under Other Sources, select **Installed Data Kits & Packages**, and click **Next**.
    3. On the Installed Packages tab, select **UnifiedMessagingConsent**.
    4. In the list of packages, select the item containing the text MessagingConsent, and click **Next**.
    5. Deploy the data stream.
7. Deploy the Unified Messaging Consent Data Stream.
    1. Back on the Data Streams tab, click **New**.
    2. Under Connected Sources, select **Salesforce CRM**, and click **Next**.
    3. Under Custom Data Bundles, select **UnifiedMessagingConsent**, and click **Next**.
    4. Review the list of objects and fields in the bundle, and then click **Next**.
    5. If a message warns you about conflicts, click **Proceed**.
    6. Deploy the data stream.
8. On the Data Streams tab, verify that the value in the Data Stream Status column is **Active** for each data stream.

## Prepare Your Users for Data 360

To let marketing or service reps access Unified WhatsApp data, consider giving them one of the [user permission sets for Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5&language=en_US).