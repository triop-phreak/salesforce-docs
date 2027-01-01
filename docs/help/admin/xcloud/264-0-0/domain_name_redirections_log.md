---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58e0148e7b97422aca4c7ae4527ac082e2b48edc2c2ad2295b0ff4c0844ae82c
title: Log My Domain Host Name Redirections
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/domain_name_redirections_log.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.domain_name_redirections_log.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e858e8ca5c696fc57404fb057676127c926b25c0494c38a9a54d95a3be0297e6
description: To reduce disruption, Salesforce redirects multiple host names automatically when you deploy a change to your My Domain. To track blocked and successful redirections for your My Domain host names, enable event logging for these redirections.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Log My Domain Host Name Redirections

To reduce disruption, Salesforce redirects multiple host names automatically when you deploy a change to your My Domain. To track blocked and successful redirections for your My Domain host names, enable event logging for these redirections.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and<strong> Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d125598e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d125598e70 ">To edit My Domain settings:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d125598e70 ">Customize Application</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d125598e70 ">To access and download event log files:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d125598e70 ">
              <p> View All Data</p>
              <p>OR</p>
              <p style="margin-bottom:0;">View Event Log Files AND API Enabled </p>
            </td>
          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note The Hostname Redirects event is available at no additional cost to all customers with a 24-hour data retention period. This event is available in the API but not in the Event Monitoring Analytics app. You can also download the Hostname Redirects event log file on the My Domain page.

1. From Setup, in the Quick Find box, enter My Domain, and then select **My Domain**.
2. In the Redirections section, click **Edit**.
3. Select **Log redirections** and save your changes.
    
    ![My Domain Redirections settings in edit mode with the Log redirections option circled.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/my_domain_redirections_log.png)

After you save your changes, Salesforce produces a log for the Hostname Redirects event type in the next daily run. Salesforce uploads event log files after they’re generated. Most dataset uploads finish around the same time each day. Exact finish times vary depending on dataset size and content.

You can also download the latest incremental daily Hostname Redirects log by clicking **Download Redirections Log** from the My Domain Setup page.

![The My Domain Redirections section in view mode with the download button circled.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/my_domain_redirections_log_download.png)

The log file includes a summary of blocked and successful redirections for your previous My Domain host names. It contains that information for the last 24 hours at the time that the background process generates the file. After you enable this feature, the next log file includes only the redirections that occurred after you enabled redirection logging.

If your last My Domain change included enabling and deploying enhanced domains, the log includes blocked and successful redirections of the old host names listed on [Prepare for the End of Redirections for Non-Enhanced Domains](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_redirections_non_enhanced.htm&release=264.0.0&type=5 "After enhanced domains deployment, your previous non-enhanced host names were redirected. In Winter ’25, Salesforce stopped redirections for legacy (non-enhanced) My Domain URLs in Developer Edition orgs, patch orgs, scratch orgs, Trailhead Playgrounds, and existing sandboxes. Redirections for those legacy URLs stopped in Spring ’26 in all orgs, including production orgs. If your org was created before October 2020, Salesforce also stopped redirections for host names that contained your instance name but not your My Domain. And in Winter ’27, support ends for incorrect instanced URLs in API calls. Review the affected host names and how to test for the end of these redirections.").

Even though Salesforce no longer redirects those legacy (non-enhanced) host names, the Hostname Redirects event type still captures blocked attempts to access the host names. For these events, the REDIRECT\_REASON is `Redirection was blocked because redirections for the legacy SOURCE_HOSTNAME are no longer supported.`

Only one hostname redirects log file is available at a time. When the daily incremental event log file is generated during the daily background process, the new file replaces the existing file. When you download the redirections log from the My Domain Setup page, you get the latest daily log file in CSV format.

If the log file doesn’t exist, either the log generation process hasn’t run yet or there’s no redirection data to report for that 24-hour window. The log file is generated only when at least one redirection occurred for the day.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note To keep the size of the log file manageable, the log includes one entry for each redirected host name and path combination within an hour. As a result, the log includes all redirected host names and path combinations, but only includes the first redirection within each hour.

For example, if https://MyCompany.my.site.com/shop is redirected at 02:01 PM and https://MyCompany.my.site.com/shop?q=sneakers is redirected for another user at 02:02 PM, only the redirection that occurred at 02:01 PM is captured for MyCompany.my.site.com/shop for that hour. But if https://MyCompany.my.site.com/help is redirected at 2:05 PM, that redirection is captured on a new line because the MyCompany.my.site.com/help host name and path combination differs from MyCompany.my.site.com/shop.

Similarly, if the redirection of https://MyCompany.my.site.com/contactUs is blocked at 07:02 AM and https://MyCompany.my.site.com/contactUs is redirected at 07:11 AM, only the blocked redirection for MyCompany.my.site.com/contactUs is captured in the log for that hour.

To help you identify the locations where your URL is used, the log includes the referrer and origin sent in the corresponding HTTP headers with each request that Salesforce redirects. The requester controls the values passed in these HTTP Headers, so fields can contain a null value. For details about this behavior and about other fields within the log file, see Hostname Redirects in the Object Reference for the Salesforce Platform.

To collect host name redirection logs for multiple days, schedule a daily query of the Hostname Redirects event type via REST API. For example, you can configure a cron job in Unix or a scheduled task in Windows to run the query.

#### See Also

- [My Domain Redirections](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_redirections.htm&release=264.0.0&type=5 "When you deploy a change to your My Domain, Salesforce redirects multiple host names automatically. Learn about the types of redirections, how to log redirections for the host names that Salesforce hosts for your org, and how you can control these redirections.")
- [_Object Reference for the Salesforce Platform_: Hostname Redirects Event Type](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_eventlogfile_hostnameredirects.htm)
- [_Trailhead_: Event Monitoring](https://trailhead.salesforce.com/content/learn/modules/event_monitoring)
- [_REST API Developer Guide_: Using Event Monitoring](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/using_resources_event_log_files.htm)