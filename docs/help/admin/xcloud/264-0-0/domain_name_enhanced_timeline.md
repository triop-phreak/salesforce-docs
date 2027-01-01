---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d0ed22e97d3a14195d57302892173d9c6d3744f0c7b3326c077897fdb93a237
title: Enhanced Domains Timeline
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/domain_name_enhanced_timeline.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.domain_name_enhanced_timeline.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b6debd61c8d5e7300e692ab7d979762b1caf40678d71b39e23043737b1da59d
description: To prevent disruption for your customers and users, review the enhanced domains timeline and prepare for upcoming changes. Redirections for legacy host names stopped in production and demo orgs in Spring ’26. And in Winter ’27, Salesforce ends support for API traffic that uses an incorrect instanced URL.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Enhanced Domains Timeline

To prevent disruption for your customers and users, review the enhanced domains timeline and prepare for upcoming changes. Redirections for legacy host names stopped in production and demo orgs in Spring ’26. And in Winter ’27, Salesforce ends support for API traffic that uses an incorrect instanced URL.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and<strong> Developer</strong> Editions</td></tr></tbody></table>

To check which release you’re running on and when you get the next release, see [Get Your Org Status and Upcoming Maintenance Dates with My Domain](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_get_system_info.htm&release=264.0.0&type=5 "Get information about system performance and availability from trust.salesforce.com. This trust page reports status information based on your Salesforce instance. If you don’t know your instance, use your My Domain name to look it up.").

## Summary of Recent and Upcoming Releases

Here’s the timeline for this release and future releases. For more details, see the section for each release.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:13.333333333333334%">
          <col style="width:33.33333333333333%">
          <col style="width:53.333333333333336%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87353e109">Release</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87353e112">Key Event</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87353e115">Your Options</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Release" class="slds-cell-wrap" style="vertical-align:top;" headers="d87353e109 ">Spring ’26</td>

            <td data-label="Key Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d87353e112 ">Redirections stop for legacy host names in production and demo orgs. </td>

            <td data-label="Your Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d87353e115 ">
              <p>After your org gets this release, your previous non-enhanced domains are no
                longer redirected.</p>
              <p style="margin-bottom:0;">Enable or disable incorrect instanced URLs in API
                traffic.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Release" class="slds-cell-wrap" style="vertical-align:top;" headers="d87353e109 ">Summer ’26</td>

            <td data-label="Key Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d87353e112 ">Testing available for incorrect instanced URLs in API traffic.</td>

            <td data-label="Your Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d87353e115 ">Test after June 18, 2026.</td>

          </tr>
          <tr class="">
            <td data-label="Release" class="slds-cell-wrap" style="vertical-align:top;" headers="d87353e109 ">Winter ’27</td>

            <td data-label="Key Event" class="slds-cell-wrap" style="vertical-align:top;" headers="d87353e112 ">Incorrect instanced URLs disabled in API traffic.</td>

            <td data-label="Your Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d87353e115 ">Support ends on a rolling basis shortly after your org gets Winter ’27. See
              <a href="https://help.salesforce.com/s/articleView?id=005228941&amp;type=1&amp;language=en_US" target="_blank">End-of-Support Schedule for Incorrect Instanced
                URLs in API Traffic</a>.
            </td>

          </tr>
        </tbody>
      </table>

To prevent disruption for your customers and users, enable redirection logging and update all references to your previous non-enhanced domains.

For more information, including the specific host name formats for legacy (non-enhanced) host names, see [Prepare for the End of Redirections for Non-Enhanced Domains](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_redirections_non_enhanced.htm&release=264.0.0&type=5 "After enhanced domains deployment, your previous non-enhanced host names were redirected. In Winter ’25, Salesforce stopped redirections for legacy (non-enhanced) My Domain URLs in Developer Edition orgs, patch orgs, scratch orgs, Trailhead Playgrounds, and existing sandboxes. Redirections for those legacy URLs stopped in Spring ’26 in all orgs, including production orgs. If your org was created before October 2020, Salesforce also stopped redirections for host names that contained your instance name but not your My Domain. And in Winter ’27, support ends for incorrect instanced URLs in API calls. Review the affected host names and how to test for the end of these redirections.").

## Spring ’26: Legacy Host Name Redirections Stop

Spring ’26 deployment starts in January 2026 for production and demo orgs. In this release, Salesforce disables redirections for legacy (non-enhanced) host names in production orgs and demo orgs. With that enforcement, those redirections can’t be reenabled in any org.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note The end of redirections for legacy (non-enhanced) host names is enforced through a release update. Release updates are completed gradually after the major release. Usually the enforcement processes finishes within a few hours after you get the release, but it can take up to 24 hours. To control the timing of when legacy host name redirections stop in your production or demo org, disable legacy host name redirections before your org gets Spring ’26.

## Summer ’26: Testing Available for Incorrect Instanced URLs in API Traffic

Summer ’26 deployment starts in April 2026 for sandboxes and in May 2026 for production orgs. Starting June 19, 2026, you can test the end of support for instanced URLs in API traffic. In Setup, find and select **My Domain**, then enable **Block API traffic that uses an incorrect instanced URL** in the Redirections section of the My Domain page in Setup.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_warning.png)

Warning If you enable “Block API traffic that uses an incorrect instanced URL” before the related [known issue](https://help.salesforce.com/s/issue?id=a02Ka00000jhXdQ) is resolved, SOAP login URLs via Visualforce pages can return a 400 Bad Request error. Salesforce plans to deploy a fix for that issue June 16–18, 2026, so we recommend that you test this change after June 18, 2026.

For more information, see [End-of-Support Schedule for Incorrect Instanced URLs in API Traffic](https://help.salesforce.com/s/articleView?id=005228941&type=1&language=en_US).

## Winter ’27: Support Ends for Incorrect Instanced URLs in API Traffic

Winter ’27 deployment starts in August 2026 for sandboxes and in Septembmer 2026 for production orgs. Shortly after your org gets this release, API traffic that uses an incorrect instanced URL is no longer supported.

This change is enforced on a rolling basis. For specific dates, see [End-of-Support Schedule for Incorrect Instanced URLs in API Traffic](https://help.salesforce.com/s/articleView?id=005228941&type=1&language=en_US).

To control the timing of when API traffic that uses an incorrect instanced URL stops working in your org, disable that traffic before that change is enforced in your org. Disable the **Block API traffic that uses an incorrect instanced URL** My Domain setting.

## Previous Releases and Milestones

- Winter ’26—Release deployment started in September 2025 for production and demo orgs. In those orgs , customers retained the ability to enable and disable redirections for legacy (non-enhanced) host names. To test that change in a sandbox, customers could create a sandbox from a production org with the “Redirect previous My Domain URLs to your current My Domain" My Domain setting enabled.
    
    Legacy host name redirections remained disabled in all other orgs. To prevent Salesforce from disabling legacy redirections with this release, customers could enable a My Domain setting before their org got that release.
    
    Also in this release, customers could test the end of support for instanced URLs in API traffic via a My Domain setting.
- Summer ’25—Release deployment started in May 2025 for production and demo orgs. In those orgs, customers retained the ability to enable and disable redirections for legacy (non-enhanced) host names. Legacy host name redirections remained disabled in all other orgs. To prevent Salesforce from disabling legacy redirections with this release, customers could enable a My Domain setting before their org got that release.
    
    Also in Summer ’25, Salesforce introduced the “Use Your Org’s My Domain Login URL in API Calls” release update, which is enforced in Summer ’26. With that release update, you can test disabling incorrect instanced URLs in API traffic.
- Spring ’25—Release deployment started in January 2025 for production and demo orgs. In those orgs, customers retained the ability to enable and disable redirections for legacy (non-enhanced) host names. Customers could prevent Salesforce from disabling legacy redirections when those orgs got Summer ’25. Legacy host name redirections remained disabled in all other orgs.
- Winter ’25—Release deployment started in August 2024 (sandboxes) and September 2024 (production). In this release, redirections for legacy (non-enhanced) domains stopped in sandboxes, Developer Edition orgs, patch orgs, scratch orgs, and Trailhead Playgrounds. Those redirections remained in place only for production and demo orgs.
- Winter ’24—Release deployment started in August 2023 (sandboxes) and September 2023 (production). In this release, the Deploy Enhanced Domains release update was enforced. With that enforcement, enhanced domains were deployed in all remaining orgs, and the feature can’t be disabled in any org.
- Summer ’23—Release deployment started in May 2023 (sandboxes) and June 2023 (production). With this release, Salesforce deployed enhanced domains in all orgs that didn’t have enhanced domains yet. Customers retained the ability to disable and enable enhanced domains in this release.
- Spring ’23—Release deployment started in January 2023 (sandboxes) and February 2023 (production). With this release, Salesforce deployed enhanced domains in all remaining orgs, including production orgs, unless you opted out of that deployment before the release. Customers retained the ability to disable and enable enhanced domains in this release.
- Winter ’23—Release deployment started in August 2022 (sandbox) and October 2022 (production). With this release, Salesforce deployed enhanced domains in sandboxes and non-production orgs unless you opted out before the release. Non-production orgs include Developer Edition, demo, free, patch, and scratch orgs, plus Trailblazer Playgrounds. Production orgs were unaffected. Customers retained the ability to disable and enable enhanced domains in this release.
- Summer ’22—In this release, enhanced domains were available in all orgs, including orgs without Hyperforce or Salesforce Edge Network. In June 2022, a few customer-specific orgs were the last group of orgs to get the ability to enable enhanced domains. Starting in early July 2022, enhanced domains were enabled by default in new orgs.
- Spring ’22—Release deployment started in January 2022 (sandboxes) and February 2022 (production). With this release, enhanced domains were available in all sandbox orgs except a few customer-specific sandboxes. For production orgs, enhanced domains were available in Hyperforce orgs and in orgs with a deployed My Domain routed through Salesforce Edge Network.
- Winter ’22—Release deployment started in August 2021 (sandboxes) and September 2021 (production). With this release, enhanced domains were available in Hyperforce orgs and in orgs with a deployed My Domain routed through Salesforce Edge Network, including scratch orgs and Developer Edition orgs.
- Summer ’21—Release deployment started in May 2021 (sandboxes) and June 2021 (production). With this release, enhanced domains were available in Hyperforce orgs and in orgs with a deployed My Domain routed through Salesforce Edge Network. They weren’t available in scratch orgs or in Developer Edition orgs.

#### See Also

- [My Domain](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_overview.htm&release=264.0.0&type=5 "Showcase your company’s brand with a customer-specific subdomain name in your Salesforce org URLs. With My Domain, you can include your company name in your URLs, for example, https://mycompany.my.salesforce.com. With these org-specific URLs, you can set up a custom login page, set a custom login policy, offer single sign-on, and allow users to log in with a social account. My Domain also allows you to work in multiple Salesforce orgs in the same browser at the same time.")
- [Enhanced Domains](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_enhanced.htm&release=264.0.0&type=5 "Enhanced domains are the current version of My Domain that meets the latest browser requirements. With enhanced domains, all URLs across your org contain your company-specific My Domain name, including URLs for your Experience Cloud sites, Salesforce Sites, Visualforce pages, and content files. This feature changed domain suffixes (the part after the My Domain name) to meet the latest security standards. With no instance names, enhanced My Domain URLs are easier for users to remember and don’t change when your org is moved to another Salesforce instance. Because enhanced domains meet the latest browser requirements, this feature was enforced in Winter ’24.")
- [Plan for a My Domain Change](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_plan.htm&release=264.0.0&type=5 "Whether you change your My Domain to update your brand, to adopt enhanced domains, or to enable partitioned domains, the URLs that Salesforce hosts for your org change. Those changes can have a large impact, and making the required updates can seem like a daunting project. To make the process as smooth as possible for you, your users, and your customers, review the high-level steps, the recommended practices, and how to reduce the impact on your users and customers.")
- [My Domain Redirections](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_redirections.htm&release=264.0.0&type=5 "When you deploy a change to your My Domain, Salesforce redirects multiple host names automatically. Learn about the types of redirections, how to log redirections for the host names that Salesforce hosts for your org, and how you can control these redirections.")