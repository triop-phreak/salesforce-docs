---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91f2695c7bdb082db48dd54935159b5d7ecbeefb57773154137e9cab6b800efa
title: Control Access to Chatter Desktop
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_desktop_admin.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_desktop_admin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4581760bfaaf8abee4aa0fa2b2f80de62dcc80d9dc65c1c1298577a463a536f
description: Chatter Desktop is enabled for most organizations, but administrators can control access to Chatter Desktop.
products:
  - Experiences
release: "264"
---
# Control Access to Chatter Desktop

Chatter Desktop is enabled for most organizations, but administrators can control access to Chatter Desktop.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>,
                <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>,
                <strong>Developer</strong>, and <strong>Database.com</strong> Editions
              </p>
              <p style="margin-bottom:0;">Salesforce CRM, Approvals,
                Chatter email notifications, Chatter Invitations, and customer invitations are not
                available in <strong>Database.com</strong>.</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_important.png)

Important Chatter Desktop was retired in June 2018. For more information, see [Chatter Desktop Retirement](https://help.salesforce.com/articleView?id=000267581&type=1&language=en_US).

1. From Setup, enter Chatter Desktop Settings in the Quick Find box, then select **Chatter Desktop Settings**.
2. To allow users to access Chatter data from Chatter Desktop, select Enable Chatter Desktop.
    
    To block access to the Chatter Desktop self-installation page and prevent all instances of Chatter Desktop from accessing Chatter data, deselect this option.
3. To prevent non-administrators from installing Chatter Desktop, select Allow Chatter Desktop Managed Installations Only.
    
    For example, select this option if your IT department plans to deploy Chatter Desktop to your organization.
4. Save your changes.

#### See Also

- [Salesforce Chatter](https://help.salesforce.com/s/articleView?id=experience.collab_setting_up.htm&release=264.0.0&type=5 "With Chatter, users can collaborate on sales opportunities, service cases, campaigns, and projects with embedded apps and custom actions. Salesforce channels, which bring Slack into Salesforce, are another way to collaborate on records. In new orgs created in Summer ’26 and later, Salesforce channels are enabled by default, and Chatter is disabled. You can enable Chatter in these orgs if necessary, and you can continue to use Chatter in existing orgs.")
- [Install Chatter Desktop Managed Version](https://help.salesforce.com/s/articleView?id=experience.collab_desktop_installing_managed_version.htm&release=264.0.0&type=5 "Salesforce provides two Chatter Desktop installers: a standard version for individual installations and a managed version for enterprise deployments.")
- [Configure Chatter Desktop Managed Version](https://help.salesforce.com/s/articleView?id=experience.collab_desktop_configuring_managed_version.htm&release=264.0.0&type=5 "Control Chatter Desktop settings by deploying an XML-based configuration file to each user's machine. The configuration in the file overrides the user's settings.")