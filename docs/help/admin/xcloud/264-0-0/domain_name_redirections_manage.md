---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2317eb906e1dc3fb594fa61997ca6c6f9fa7c8572b78072b9e3ef71a65616306
title: Manage My Domain Redirections
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/domain_name_redirections_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.domain_name_redirections_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0889447d56be0cf9b6e57155e802b99ed2d56c3d6c59d262ad2410e3dc908304
description: Control whether to redirect users who visit your previous My Domain URLs to the current My Domain URL. To help your users adopt the new URLs after a My Domain change, optionally turn on a brief message during My Domain URL redirections. And test the end of support for incorrect instanced URLs in API traffic.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Manage My Domain Redirections

Control whether to redirect users who visit your previous My Domain URLs to the current My Domain URL. To help your users adopt the new URLs after a My Domain change, optionally turn on a brief message during My Domain URL redirections. And test the end of support for incorrect instanced URLs in API traffic.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and<strong> Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20482e82">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20482e82 ">To edit My Domain settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20482e82 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_important.png)

Important In Summer ’26, support ends for incorrect instanced URLs in API calls, even if your My Domain redirection settings allow those redirections. For more information, see [Prepare for the End of Redirections for Non-Enhanced Domains](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_redirections_non_enhanced.htm&release=264.0.0&type=5 "After enhanced domains deployment, your previous non-enhanced host names were redirected. In Winter ’25, Salesforce stopped redirections for legacy (non-enhanced) My Domain URLs in Developer Edition orgs, patch orgs, scratch orgs, Trailhead Playgrounds, and existing sandboxes. Redirections for those legacy URLs stopped in Spring ’26 in all orgs, including production orgs. If your org was created before October 2020, Salesforce also stopped redirections for host names that contained your instance name but not your My Domain. And in Winter ’27, support ends for incorrect instanced URLs in API calls. Review the affected host names and how to test for the end of these redirections.").

1. From Setup, in the Quick Find box, enter My Domain, and then select **My Domain**.
2. In the Redirections section, click **Edit**.
3. To redirect users who visit your previous My Domain URLs, select **Redirect previous My Domain URLs to your current My Domain**. This option is enabled by default after you deploy a My Domain change.
    
    If a previous My Domain URL (1) isn’t listed, the Redirect previous My Domain URLs to your current My Domain setting (2) is unavailable.
    
    ![The Redirections settings with the relevant sections circled.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/my_domain_redirections_previous.png)
4. To notify users about the updated URL when they visit a previous My Domain URL, select **Notify users before redirecting to the current My Domain URL**.
    
    This setting applies only when redirections for your previous My Domain URLs or redirections for legacy (non-enhanced) My Domain host names are enabled.
    
    Here’s an example of the message that users see when they visit a previous My Domain URL and both options are enabled.
    
    ![Example notification message](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/my_domain_redirections_message.png)
5. To verify that API traffic to this org uses the recommended URL or the correct instanced URL, select **Block API traffic that uses an incorrect instanced URL**.
    
    Use this setting to disable that traffic before it stops permanently shortly after your org gets Winter ’27.
    
    ![The Instanced URLs redirections options with the setting for API calls circled in orange](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/my_domain_redirections_api.png)
    
    To prevent disruption after infrastructure updates that change your instance name, use your My Domain URL in all API calls.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_warning.png)
    
    Warning If you enable “Block API traffic that uses an incorrect instanced URL” before the related [known issue](https://help.salesforce.com/s/issue?id=a02Ka00000jhXdQ) is resolved, SOAP login URLs via Visualforce pages can return a 400 Bad Request error. Salesforce plans to deploy a fix for that issue June 16–18, 2026, so we recommend that you test this change after June 18, 2026.
    
    For more information, see [End-of-Support Schedule for Incorrect Instanced URLs in API Traffic](https://help.salesforce.com/s/articleView?id=005228941&type=1&language=en_US).
6. Save your changes.

#### See Also

- [My Domain Redirections](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_redirections.htm&release=264.0.0&type=5 "When you deploy a change to your My Domain, Salesforce redirects multiple host names automatically. Learn about the types of redirections, how to log redirections for the host names that Salesforce hosts for your org, and how you can control these redirections.")
- [Disable or Remove Your Previous My Domain](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_remove_previous.htm&release=264.0.0&type=5 "Each time that you deploy a change to your My Domain, Salesforce redirects requests from your previous My Domain URLs to your current My Domain. Optionally, disable redirections from your previous My Domain. We recommend that you use that option when you test a My Domain change. Or, to use your previous My Domain in a different Salesforce org, remove your previous My Domain.")