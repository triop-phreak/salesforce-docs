---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 161f7b67093369ff06bc7c7e15742008ac3aa1c3e04401d416c184cee41933e8
title: Add Team Members as Users in the DevOps Center Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_add_team_member.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_add_team_member.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba40981aecfa9ed584e2a96bf6bb1fe63a1e637446efc4796964db3737dde248
description: Add any team members who aren’t already users in the DevOps Center org. For each team member, specify the appropriate license and profile based on their role.
products:
  - Salesforce Platform
release: "264"
---
# Add Team Members as Users in the DevOps Center Org

Add any team members who aren’t already users in the DevOps Center org. For each team member, specify the appropriate license and profile based on their role.

The listed licenses and profiles are the minimum required to use DevOps Center for the associated roles. Users can also have a more fully featured license or profile that provides them access beyond the minimum requirements for DevOps Center. However, be aware of what access you are delegating to your users in your org.

Minimum Required Licenses and Profiles   
| Role | License | Profile |
| --- | --- | --- |
| Project Manager, Release Manager (anyone who manages and add environments to DevOps Center) | Salesforce | Standard User |
| Team members | Salesforce Limited Access - Free | Limited Access User |

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center_setup-264-0-0-production-enus/308a6233-ce3c-4fbd-9e2a-df8ba0305afc/images/icon_tip.png)

Tip This procedure generates an email inviting the new users into the org. But until you’re finished setting up DevOps Center, there’s not much for them to do in the org. We recommend that you let your team know that you’re setting up DevOps Center and to wait until they hear from you before logging in.

1. Log in to the DevOps Center org.
2. From Setup, enter Users in the Quick Find box, then select **Users**.
3. Click **New User** or **Add Multiple Users**.
4. Select the appropriate license type and profile based on the user’s role.
5. Select the **Generate passwords and notify user via email** checkbox.
6. Click **Save**.

#### See Also

- [_Salesforce Help_: View and Manage Users](https://help.salesforce.com/s/articleView?id=platform.admin_users.htm&type=5&language=en_US)
- [_Salesforce Help_: Standard Profiles](https://help.salesforce.com/s/articleView?id=platform.standard_profiles.htm&type=5&language=en_US)
- [_Salesforce Help_: User Licenses](https://help.salesforce.com/s/articleView?id=platform.users_understanding_license_types.htm&type=5&language=en_US)
- [_Salesforce DX Developer Guide_: Free Limited Access License](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/dev_hub_license.htm)