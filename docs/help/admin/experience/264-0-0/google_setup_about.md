---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ce098b90aeacf234715169a0380daf6354a1121a1349cf6baf586d590766742
title: Set Up Google Apps in Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/google_setup_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.google_setup_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0a3c64f793207a3fc7ca505da8e90ae3c4a4dedd176a3ca4f7a515bfa769678
description: Edit domain settings and modify Google Apps services.
products:
  - Experiences
release: "264"
---
# Set Up Google Apps in Salesforce

Edit domain settings and modify Google Apps services.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions except <strong>Database.com</strong></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note Not all Google Apps features are available in Lightning Experience. Those that are available may not look the same as they do in Salesforce Classic.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42799e64">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42799e64 ">To edit Google Apps domain settings and activate or deactivate services:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42799e64 ">Customize Application</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42799e64 ">To install or uninstall AppExchange packages:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42799e64 ">Download AppExchange packages</td>

        </tr>
      </tbody>
    </table>

From Setup, enter Google Apps Settings in the Quick Find box, then select **Google Apps Settings** to edit your Google Apps domain settings, activate or deactivate Google Apps services in Salesforce, or install or uninstall Google-related Salesforce AppExchange packages.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_important.png)

Important You cannot use Salesforce and Google Apps until a Google Apps account has been created for your organization and your Google Apps domain settings are configured in Salesforce.

## Editing Google Apps Domain Settings

Domain settings consist of two values: the user chosen to administer your organization's Google Apps account and the domain your organization registered with Google. Both fields are required to enable Google Apps in Salesforce. To edit your domain settings:

- In the Configure Google Apps Domain section, click **Edit**.
- Optionally, choose a new user for the Google Apps Administrative Contact field. This person is the point of contact for Google Apps users in your organization; specifically, if a user cannot access a Google Apps service, he or she is directed to contact the Google Apps Administrative Contact. The Google Apps Administrative Contact does not need to be the same person who is registered as your organization's Google Apps administrator with Google, but only the Google Apps administrator can create new Google Apps users on your domain.
- Optionally, modify the Google Apps Domain that is registered with Google for your organization's Google Apps account. Your Google Apps Domain is typically your company's domain; for example, acme.com.

## Modifying Google Apps Services

This section lists Google Apps services that are integrated with Salesforce and also provides links to several Google-related Salesforce AppExchange apps that can be easily installed from AppExchange.

To activate or deactivate an integrated service, click **Edit** next to the service name.

To install or uninstall an AppExchange app, click **Install** or **Uninstall** next to the appropriate name. To view all Google-related AppExchange offerings, visit [https://appexchange.salesforce.com](https://appexchange.salesforce.com).

## Implementation Tips

- For detailed information about Google Apps, refer to [Google's online help](http://www.google.com/a/help/intl/en/admins/tour.html).
- Google Apps in Salesforce is available for Google business accounts but not consumer accounts. You can identify a consumer account by the “gmail.com” domain in an email address; for example, myname@gmail.com is a consumer account. The Google Apps domain you set up in Salesforce must be the domain you registered with Google for your organization; for example, mycompany.com is a business rather than consumer account.
- After creating a Google Apps account for your organization, create Google Apps accounts for your Salesforce users. From Setup, enter Users in the Quick Find box, select **Users**, and then click **Export to Google Apps**.
- Notify users of their Google Apps usernames and passwords.
- Notify users about the changes they will see in Salesforce when Google Apps services are activated.
- To view all the Google apps available on Salesforce AppExchange, visit [https://appexchange.salesforce.com](https://appexchange.salesforce.com).
- By default, Google Apps users on your organization's domain can share Google docs with Google Apps accounts outside your domain. The control panel for your Google Apps account contains sharing settings that enable you to restrict document sharing to within your domain.
- When the Add Google Docs to Salesforce service is deactivated, Google docs can’t be accessed from Salesforce records. In addition, any Google docs in users' Recycle Bins that were deleted from a record are permanently removed from Salesforce. If the Add Google Docs to Salesforce service is reactivated within 30 days, Google docs that were associated with Salesforce records before the deactivation are restored to their previous location. Deactivating the Add Google Docs to Salesforce service does not affect Google docs in Salesforce CRM Content libraries. Deactivation doesn’t remove Google docs associations in libraries and doesn’t permanently delete Google docs in Recycle Bins.
- Customer Portal and partner portal users with access to the Contribute tab in Salesforce CRM Content can create new Google docs and associate existing Google docs to a Salesforce library. Portal users without access to Salesforce CRM Content can associate an existing Google doc to a record, but they cannot create new Google docs from within a record because they do not have access to the Google Docs, Notes, and Attachments related list in the portal. Portal users cannot use the **Add Google Doc to Salesforce** browser button.
- Customer Portal and partner portal users cannot access Gmail Buttons and Links.
- If your organization purchased the Salesforce for Google Apps Supported feature, see [Get Started With Salesforce and Google Apps Supported](https://help.salesforce.com/s/articleView?id=experience.google_setup_premier.htm&release=264.0.0&type=5 "The Salesforce and Google Apps Supported feature includes a Google Apps Premier Edition account for your organization. In Salesforce, you can create that account or upgrade from an existing Google Apps Standard Edition account to Google Apps Premier Edition.").

## Best Practices

- Test your Google Apps integration using a sandbox or Developer Edition organization.
- Manage Google Apps users as you would Salesforce users. For example, if you deactivate a Salesforce user, also deactivate his or her Google Apps account in the control panel for your organization's Google Apps account. For information about administering your organization's Google Apps account, refer to [Google's online help](http://www.google.com/a/help/intl/en/admins/admin_features.html).
- To locate a Google doc quickly in Salesforce, search for the doc using search.

#### See Also

- [Get Started with Salesforce and Google Apps](https://help.salesforce.com/s/articleView?id=experience.google_setup_getstart.htm&release=264.0.0&type=5 "Google Apps is a suite of on-demand communication and collaboration services hosted by Google and designed for business users.")