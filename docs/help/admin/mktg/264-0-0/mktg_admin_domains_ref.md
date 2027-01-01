---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9ba28dfbc249d16a73436185076fd3b05859a61f748cad292e502f0a1d1492c
title: Domain Settings in Marketing Cloud Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_admin_domains_ref.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_domains_ref.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d69396c7bb9c9110e5e51d01fa68242d03b9def6da4129597abd22a770cf6f9
description: Depending on your business needs, you can configure one or more domains to handle different jobs. You can choose My Domain to use a Salesforce subdomain or configure your own custom domain for hosting content. You can also create a tracking domain if you plan to use SMS messaging. Configuring DKIM (DomainKeys Identified Mail) authentication for sending emails is required.
products:
  - Marketing
release: "264"
---
# Domain Settings in Marketing Cloud Next

Depending on your business needs, you can configure one or more domains to handle different jobs. You can choose My Domain to use a Salesforce subdomain or configure your own custom domain for hosting content. You can also create a tracking domain if you plan to use SMS messaging. Configuring DKIM (DomainKeys Identified Mail) authentication for sending emails is required.

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

## Default Domains

Marketing Cloud Next provides some default domains that support various content assets. This table outlines the default values that are used. Values in brackets indicate a variable that a marketing admin can configure. For further control over these URLs, you can configure custom domains for each usage type.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d64507e59">Usage</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d64507e62">Domain Type</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d64507e65">Default Values</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Usage" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d64507e59 ">Salesforce login URL</td>

            <td data-label="Domain Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d64507e62 ">My Domain</td>

            <td data-label="Default Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d64507e65 ">
              <p>[mydomain].salesforce.com</p>
              <p style="margin-bottom:0;">After an admin configures the preferred My Domain for your org, its <a href="https://help.salesforce.com/s/articleView?id=xcloud.domain_name_brand_your_org.htm&amp;type=5&amp;language=en_US" target="_blank">used in many locations</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Usage" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d64507e59 ">Email Links</td>

            <td data-label="Domain Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d64507e62 ">Tracker Domain</td>

            <td data-label="Default Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d64507e65 ">cdp3.tracking.e360.salesforce.com</td>

          </tr>
          <tr class="">
            <td data-label="Usage" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d64507e59 ">Email Images</td>

            <td data-label="Domain Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d64507e62 ">My Domain</td>

            <td data-label="Default Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d64507e65 ">https://[mydomain].cdn.salesforce-experiences.com</td>

          </tr>
          <tr class="">
            <td data-label="Usage" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d64507e59 ">Email Preference Center</td>

            <td data-label="Domain Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d64507e62 ">My Domain</td>

            <td data-label="Default Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d64507e65 ">https://[mydomain].salesforce.com</td>

          </tr>
          <tr class="">
            <td data-label="Usage" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d64507e59 ">Landing Pages</td>

            <td data-label="Domain Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d64507e62 ">Custom Domain</td>

            <td data-label="Default Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d64507e65 ">https://[mydomain].cdn.salesforce-experiences.com</td>

          </tr>
          <tr class="">
            <td data-label="Usage" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d64507e59 ">SMS Links</td>

            <td data-label="Domain Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d64507e62 ">Tracker Domain, Shortener</td>

            <td data-label="Default Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d64507e65 ">https://[a].sfmsg.co</td>

          </tr>
        </tbody>
      </table>

Email sending domains for Marketing Cloud Next aren't provided by default.

## My Domain

My Domain allows you to showcase your company’s brand with a custom subdomain name in your Salesforce org login, application URLs, and [some other locations](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_brand_your_org.htm&type=5&language=en_US).

An admin can access My Domain setup pages here: **Salesforce Setup** | **Company Settings** | **My Domain** .

## Tracker Domain

A tracking domain monitors opens and link clicks in emails and SMS messages. The default tracking domain is owned by Salesforce, but you can configure a branded domain that your organization manages.

This process is sometimes called link rewriting, because we "rewrite" the original URLs in your message with the tracker domain. The page loads quickly through that domain where we capture the engagement, and then forwards them to the target URL.

To use tracking, an admin must configure the domains on these pages, and then marketers can enable tracking on individual messages.

- Email: **Salesforce Setup** | **Unified Messaging** | **Email** | **Email Links**
- SMS: **Salesforce Setup** | **Unified Messaging** | **Branded Domain** | **URL Shortening Domain**

Separately, marketers can create a Marketing Tracked Link in the Content tab. These marketing links also support UTM parameters. See [Create and Manage a Custom Tracked Link](https://help.salesforce.com/s/articleView?id=mktg.mktg_tracking_custom_link_create.htm&release=264.0.0&type=5 "A custom tracked link reports clicks from content that you manage outside of Marketing Cloud Next, such as an ad, that points to a connected external website.").

## Email Sending Domain

You can use a custom domain to use for email sending, as long as you have access to the web registrar. Add the domain in Unified Messaging Setup, and then work with a IT or web administrator to apply DKIM and DMARC authentication methods to the DNS records. The authenticated sending domain is also used in your From email addresses and reply mail management.

DKIM (DomainKeys Identified Mail) is a method of email authentication that protects email recipients from messages that use spoofed email addresses. It can improve the deliverability of your emails by defining you as a legitimate sender.

DMARC (Domain-Based Message Authentication, Reporting & Conformance) is a toolset that tells receiving message servers how to handle messages that have failed authentication checks. An admin can get started here:

- **Salesforce Setup** | **Unified Messaging** | **Email** | **Authenticated Domains**

## Custom Domains

For control over the page and asset URLs that appear to customers, configure a custom domain. Then, you can use it with subdomains for various purposes throughout Marketing Cloud Next. If you configure email link tracking, SMS, and landing pages, you must authenticate a different domain or subdomain for each use case.

If you plan to use a custom domain with marketing landing pages, you must select serving content with the Salesforce Content Delivery Network (CDN) during setup. To track activity on a landing page that uses a custom domain, add a custom URL for that domain in Setup and define the path as `/lp.`

To configure a custom domain for landing pages, visit **Salesforce Setup** | **User Interface** | **Sites and Domains** | **Domains**.

#### See Also

- [_Salesforce Help_: Authenticate and Configure Domains in Unified Messaging](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_authenticate_and_configure_domains_in_unified_messaging.htm&language=en_US)