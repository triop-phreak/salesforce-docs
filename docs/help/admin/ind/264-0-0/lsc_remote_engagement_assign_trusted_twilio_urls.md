---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 666e45840294cb83652b41eb6e0cbc7d680b0eda981cd2763c5f2f0e2e4c5d32
title: Set Up Trusted Twilio URLs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_remote_engagement_assign_trusted_twilio_urls.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_assign_trusted_twilio_urls.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd8b5df205cd94abaf66e41ad5b239d5c8aa01e8fdbd90510db48870629512a2
description: To support video calls, add Twilio WSS endpoints as trusted URLs in your Salesforce org. These trusted URLs allow attendees to join video calls and reps to start video calls from Salesforce.
products:
  - Life Sciences
release: "264"
---
# Set Up Trusted Twilio URLs

To support video calls, add Twilio WSS endpoints as trusted URLs in your Salesforce org. These trusted URLs allow attendees to join video calls and reps to start video calls from Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d54241e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54241e68 ">To create, read, update, and delete trusted URLs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54241e68 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Modify All Data</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note If your org already has trusted URLs for Twilio with CSP Context set to **Experience Builder Sites**, don't delete them. To add support for starting video calls, either update the CSP Context on those entries to **All**, or create entries for both endpoints with CSP Context set to **Lightning Experience Pages**.

Create a trusted URL entry for each of the following combinations. Trusted URLs with the CSP Context set to **Experience Builder Sites** allow attendees to join video calls. Trusted URLs with the CSP Context set to **Lightning Experience Pages** allow sales reps to start video calls from Salesforce.

 
| URL | CSP Context |
| --- | --- |
| wss://global.vss.twilio.com | **Experience Builder Sites** |
| wss://global.vss.twilio.com | **Lightning Experience Pages** |
| wss://sdkgw.us1.twilio.com | **Experience Builder Sites** |
| wss://sdkgw.us1.twilio.com | **Lightning Experience Pages** |

1. From Setup, in the Quick Find box, search for and select **Trusted URLs**.
2. Select **New Trusted URL**.
3. Enter an API name.
4. Set the URL to the appropriate Twilio endpoint.
5. Verify that the URL is active.
6. Select the appropriate CSP Context.
7. Set the CSP Directive to **connect-src (scripts)**.
8. Select **Save & New**.
9. Repeat these steps for each remaining trusted URL in the list.
10. Save your changes.

#### See Also

- [Manage Trusted URLs](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_manage.htm&language=en_US)