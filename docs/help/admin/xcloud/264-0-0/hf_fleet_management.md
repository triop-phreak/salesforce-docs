---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d666549d302c58955d9abb9798283885927775b849d4ab359db75944b2489be0
title: What to Expect During Hyperforce Fleet Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/hf_fleet_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.hf_fleet_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5eddc7fc4db70707ba2acb6e112e04175e8cbbf16dfdc2f050209d239ef4e892
description: Learn what happens when Salesforce migrates your org from one Hyperforce instance to another during Hyperforce fleet management, and how to prepare.
products:
  - Cross Cloud
release: "264"
---
# What to Expect During Hyperforce Fleet Management

Learn what happens when Salesforce migrates your org from one Hyperforce instance to another during Hyperforce fleet management, and how to prepare.

**You may be in the wrong article.**

This article is for Core org migrations between Hyperforce instances. If your Core org is upgrading from Salesforce managed first-party data centers to Hyperforce, see [How to Prepare for a First-Party to Hyperforce Salesforce Core Org Migration](https://help.salesforce.com/s/articleView?id=000386897&type=1&language=en_US).

To maintain infrastructure health, provide a resilient and available platform, and meet performance standards for evolving workloads, Salesforce occasionally performs scheduled maintenance called Hyperforce fleet management. This maintenance migrates your Core org from one Hyperforce instance to another.

The migration doesn’t change the org ID, but it does change the instance name. Salesforce sometimes migrates orgs to a different public cloud [region](https://help.salesforce.com/s/articleView?id=xcloud.hf_where_is_my_instance.htm&release=264.0.0&type=5 "Learn how Salesforce hosts orgs on first-party and Hyperforce infrastructure, and find the countries, public cloud providers, and regions where Hyperforce instances are located.").

If you consistently follow our recommended practices, this maintenance requires no preparation.

**NOTE:** _This document is for informational purposes only, and is not part of any legal or otherwise binding agreement. The policies and practices described in this document are subject to change at Salesforce's sole discretion._

## Zero Preparation Required When Following Recommended Practices

You can ensure that Hyperforce fleet management has no additional impact on your org, except for the scheduled read-only period, by consistently following Salesforce recommended practices.

- Don’t hard-code instance references
- Don’t hard-code IP allowlists
- Don’t pin certificates

Consistently following these recommendations keeps your org continuously ready for maintenance without extra preparation, beyond readiness for the read-only period, which generally occurs during [standard maintenance windows](https://help.salesforce.com/s/articleView?id=000386064&type=1&language=en_US).

## Recommended Practices Detail

**Don’t Hard-Code Instance References**

Because instance names change during routine maintenance, Salesforce recommends that you use your [My Domain](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_overview.htm&type=5&language=en_US) login URL to access your org with code and customizations.

By using My Domain, you ensure that the instance-name change that occurs during Hyperforce fleet management doesn’t impact your org.

**Don’t Hard-Code IP Allowlists**

Because IPs are frequently added and changed, and can be region-specific, Salesforce recommends implementing modern alternatives such as mTLS. Read more in [Preferred Alternatives to IP Allowlisting](https://help.salesforce.com/s/articleView?id=xcloud.hf_ip_allowlisting_alternatives.htm&release=264.0.0&type=5 "Hyperforce runs on public cloud infrastructure, so IP addresses change often. Mutual TLS, Private Connect, and domain allowlisting stay valid when those addresses change.").

If you allow Salesforce domains, be sure to allow _all_ the domains in [Allow the Required Domains](https://help.salesforce.com/s/articleView?id=xcloud.setup_domains.htm&type=5&language=en_US).

For email, implement modern security methods such as TLS, SPF, DKIM, and DMARC. Read more in [Email Security Mechanisms](https://help.salesforce.com/s/articleView?id=xcloud.emailadmin_security_mechanisms.htm&type=5&language=en_US).

**Don’t Pin Certificates**

Pinning Hyperforce certificates isn’t supported.

Because each Hyperforce instance has unique certificates, when your org migrates to a new instance, pinned certificates from the old instance aren’t valid. In addition, because Hyperforce employs SSL/TLS and rotates its certificates regularly, pinning risks outages whether or not the org is migrating.

## Custom Configurations Require Additional Preparation

**Additional Preparation to Remove Hard-Coded References**

Salesforce strongly advises against using hard-coded references.

Maintenance operations such as Hyperforce fleet management change the org’s instance. If your org has hard-coded references to URLs with your old instance name within integrations, email templates, knowledge articles, API calls, configurations, or customizations, then interruptions can occur when your instance name changes. For example, integrations can break, emails may contain broken links and images, and a custom domain that serves your Experience Cloud site content can stop working.

To locate and update hard-coded references, follow the instructions in [Updating Hard-Coded References](https://help.salesforce.com/s/articleView?language=en_US&type=1&id=Updating-Hard-Coded-References-FAQ).

**Additional Preparation for Users of IP Allowlists**

Salesforce strongly advises against using hard-coded IP allowlists, including for email.

When IPs are added or changed, orgs can experience connection interruptions until allowlist databases are updated. Hyperforce fleet management sometimes moves orgs to a new region in the same country. If you constrain your IPs by region, you must add IPs for the new region before the migration, or risk losing connectivity.

By implementing [modern alternatives](https://help.salesforce.com/s/articleView?id=xcloud.hf_ip_allowlisting_alternatives.htm&release=264.0.0&type=5 "Hyperforce runs on public cloud infrastructure, so IP addresses change often. Mutual TLS, Private Connect, and domain allowlisting stay valid when those addresses change.") to allowlisting, such as mTLS, you can ensure that Hyperforce fleet management doesn’t impact your org.

If you choose to use IP allowlists, it is your responsibility to establish techniques to frequently and consistently review and update them. Salesforce doesn’t guarantee notification for IP changes.

To learn more, read these articles.

- [Hyperforce IP Ranges to Allow](https://help.salesforce.com/s/articleView?id=xcloud.hf_ip_ranges_to_allow.htm&release=264.0.0&type=5 "Download the published Hyperforce IP ranges, allow the full set for your provider, and watch for updates. Salesforce publishes new ranges at least 30 days before they carry traffic.")
- [Salesforce Core Services - IP Addresses and Domains to Allow](https://help.salesforce.com/s/articleView?id=000384438&type=1&language=en_US)

**_Email and Sender-Policy Framework_**

Because Salesforce sends email from an ever-growing list of IP addresses, we recommend relying on standard email security protocols—[TLS, SPF, DKIM, and DMARC](https://help.salesforce.com/s/articleView?id=xcloud.emailadmin_security_mechanisms.htm&type=5&language=en_US)—instead of IP allowlists to ensure that your org’s users receive all Salesforce emails.

If you use allowlisting for email, see [Email IPs and Authentication for Hyperforce](https://help.salesforce.com/s/articleView?id=xcloud.hf_email_ips_authentication.htm&release=264.0.0&type=5 "Prefer TLS, SPF, DKIM, and DMARC over an email IP allowlist. Salesforce sends mail from a growing set of addresses; blocking any of them can stop delivery to your users.").

Sender Policy Framework (SPF) is a simple email validation system designed to detect email spoofing. If you have specific Salesforce IP addresses listed in the SPF, prepare to change them, or include Salesforce SPF records that cover all IP ranges. See [Sender Policy Framework and Salesforce SPF Records](https://help.salesforce.com/s/articleView?id=000382664&type=1&language=en_US).

**Additional Preparation for Users Who Pin Certificates**

Pinning Hyperforce certificates isn’t supported.

If you pin certificates in the mobile app, disable the pin by following the instructions in [Configure Authentication Server Certificate Pin](https://help.salesforce.com/s/articleView?id=sf.mobile_security_mam_server_cert_pin.htm&type=5&language=en_US). If you pin another way, discontinue the practice. If you must pin a certificate, create a pinset that contains the entire [Mozilla Server Authentication (SSL/TLS) Root Certificates](https://www.ccadb.org/resources) list.

Customer certificates stored with the org migrate with the org and remain unchanged.

## What to Expect

**Notifications**

Salesforce sends a [Product & Service Notification](https://help.salesforce.com/s/articleView?id=Product-Service-Notifications&type=1&language=en_US) email to org admins before Hyperforce fleet management.

**Behavior**

During its maintenance window, Salesforce places your production or sandbox org in read-only mode. While in read-only mode, you can access your data, but you can’t make any changes. For more information, see the [Read-Only Mode Overview](https://help.salesforce.com/s/articleView?language=en_US&type=1&id=Read-Only-Mode-Overview).

After the org migration, your org ID, record IDs, Salesforce IDs, and root-relative URIs all remain the same. Only the instance name changes.

**Post-Migration Maintenance**

- If you experience connectivity issues after maintenance, refresh your integrations.
- If you see a “Maintenance in Progress” alert on your login page after the maintenance window ends, refresh your DNS cache.

**Confirming Your Migration**

To confirm that an org migration is complete, verify that your org has a new instance name by checking Company Information. From Setup, in the Quick Find box, enter Company Information, and then select **Company Information**.

See [View Instance Information for Your Salesforce Organization](https://help.salesforce.com/s/articleView?id=xcloud.hf_view_instance_information.htm&release=264.0.0&type=5 "Find your Salesforce instance name in Company Information or on the Salesforce Status site, and learn how to tell whether your instance is on Hyperforce.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-hyperforce-264-0-0-production-enus/d8facb9f-0261-4c17-a617-c652c638029d/images/icon_note.png)

Note The status.salesforce.com search tool can take several hours to update with the correct instance for your My Domain. Use the preceding steps for immediate confirmation.

## Special Considerations

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d387e353">Common Questions</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d387e356">Answers</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d387e353 ">What are the considerations for Live Agent custom endpoints?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d387e356 ">
              <p>During an org migration, your org's instance name changes, which alters the URL
                used to access Live Agent and SOS. Salesforce-supplied chat clients and deployment
                code automatically forward HTTP requests to the new endpoint. However, custom
                apps—including Live Agent custom REST clients—don't automatically redirect
                requests, causing these apps to fail because they can't locate your account on the
                previous instance.</p>
              <p>To minimize impact to your Live Agent and SOS implementation, make sure that your
                custom REST client redirects requests to the new Live Agent instance after any
                maintenance that moves the org. To avoid issues with custom clients, handle the
                <a href="https://developer.salesforce.com/docs/atlas.en-us.live_agent_rest.meta/live_agent_rest/live_agent_rest_response_bodies.htm#SwitchServer" target="_blank">SwitchServer</a> response. Use the newUrl
                property for the request that returned this response and for all subsequent
                requests. After migration, replace the Live Agent deployment code and button
                snippets on your sites using new code generated in Live Agent Setup, and then test
                Live Agent. For details on updating and testing your custom client, see <a href="https://help.salesforce.com/s/articleView?id=000232497&amp;type=1&amp;language=en_US" target="_blank">How to update your Live Agent custom client when
                  your org instance changes</a>. This approach prevents issues after fleet
                management and provides time to update the endpoint later.
              </p>
              <p style="margin-bottom:0;">For more information about Live Agent endpoints and hard-coded references, see
                <a href="https://help.salesforce.com/s/articleView?id=Live-Agent-server-endpoint-URL-has-changed-and-now-Live-Agent-Chat-is-no-longer-working&amp;type=1&amp;language=en_US" target="_blank">Live Agent server (endpoint URL) has changed and
                  now Live Agent Chat is no longer working</a>.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d387e353 ">What steps are needed if my org uses High Volume Platform Events and Change
              Data Capture?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d387e356 ">
              <p>Hyperforce fleet management org migrations move your org to a different
                Hyperforce instance. Due to the distributed, asynchronous nature of the <a href="https://developer.salesforce.com/docs/platform/pub-sub-api/guide/event-message-durability.html" target="_blank">Event Bus</a>, Salesforce doesn’t migrate
                events that were published before the org migration.</p>
              <p>The org migration doesn’t affect real-time event delivery before or after
                maintenance. However, Salesforce doesn’t retain the 72-hour retention window for
                events. <a href="https://developer.salesforce.com/docs/platform/pub-sub-api/guide/event-message-durability.html" target="_blank">ReplayIDs</a> uniquely identify when an event
                was published. Because your org is in a new location, ReplayID values for new
                events have no relation to events published before the migration.</p>
              <p>Subscribers to platform events and change events include Streaming API (CometD)
                clients, empApi Lightning components, Pub/Sub API clients, event relays, Apex
                triggers, and flows.</p>
              <p>Before the communicated migration window:</p>
              <ul>
                <li>Pause Platform Events publishing long enough to process all pending events on
                  the Event Bus.</li>

                <li>Optionally, to retain events, retrieve them from the Event Bus using the <a href="https://developer.salesforce.com/docs/platform/pub-sub-api/overview" target="_blank">Pub/Sub API</a> and store them in an
                  external system.</li>

              </ul>
              <p>After maintenance:</p>
              <ul>
                <li>Reconnect your subscriber client, and make sure that it tracks and retains new
                  ReplayIDs.</li>

                <li>After the client resubscribes to real-time events, resume event
                  publishers.</li>

              </ul>
              <p><strong>See Also:</strong></p>
              <p><em>Platform Events Developer Guide</em>: <a href="https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_considerations.htm#publish_considerations" target="_blank">Publishing Events in Read-Only Mode</a></p>
              <p><em>Platform Events Developer Guide</em>: <a href="https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_intro_emp.htm" target="_blank">Enterprise Messaging Platform Events</a></p>
              <p style="margin-bottom:0;"><em>Change Data Capture Developer Guide</em>: <a href="https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_intro.htm" target="_blank">Change Data Capture</a></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d387e353 ">How does Hyperforce fleet management affect Salesforce for Outlook
              (SFO)?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d387e356 ">
              <p style="margin-bottom:0;">After migration, SFO automatically logs users out and prompts them to log back in
                using the Setup wizard. If issues occur when logging back in, follow the steps in
                <a href="https://help.salesforce.com/s/articleView?language=en_US&amp;type=1&amp;id=Salesforce-for-Outlook-Oauth-re-authentication" target="_blank">Salesforce for Outlook OAuth
                  reauthentication</a>. To confirm connectivity after logging in, try adding an
                email to Salesforce from Outlook by selecting Add Email, and test Office and
                Offline Edition if applicable. For help with SFO, go to the <a href="https://success.salesforce.com/_ui/core/chatter/groups/GroupProfilePage?g=0F9300000009M90&amp;r=1&amp;s=admin" target="_blank">Salesforce for Outlook &amp; Email
                  Connect</a> Trailblazer Community group.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Common Questions" class="slds-cell-wrap" style="vertical-align:top;" headers="d387e353 ">Are there post-migration steps for Einstein Bots?</td>

            <td data-label="Answers" class="slds-cell-wrap" style="vertical-align:top;" headers="d387e356 ">
              <p>If your org uses Einstein Bots, your bots continue to function, but you may need
                to verify settings after Hyperforce fleet maintenance. After an org migration,
                complete these steps so your bots run as expected:</p>
              <ul>
                <li>In <strong>Setup</strong>, verify that the <strong>Einstein Bots</strong> setting is turned
                  on.</li>

                <li>After turning on the setting, reconnect bots to their deployed channels, such
                  as Chat or Messaging.</li>

              </ul>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-hyperforce-264-0-0-production-enus/d8facb9f-0261-4c17-a617-c652c638029d/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Bot session event log data and bot session object data don’t move during an
                    org migration.</div>
                </div>
              </div>
            </td>

          </tr>
        </tbody>
      </table>

## Additional Resources

[How to Prepare for a First-Party to Hyperforce Salesforce Core Org Migration](https://help.salesforce.com/s/articleView?id=000386897&type=1&language=en_US)

[Hyperforce Known Issues](https://sfdc.co/HyperforceKnownIssues)

[Salesforce Hyperforce Migration Handling Guide for Mulesoft](https://help.salesforce.com/s/articleView?id=001117059&type=1&language=en_US)

[Impact on Salesforce Order Management, Omni-Channel and B2C Commerce SFRA Integration during an Org Migration](https://help.salesforce.com/s/articleView?id=000394832&type=1&language=en_US)