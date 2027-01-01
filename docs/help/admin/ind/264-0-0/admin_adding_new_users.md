---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bfee585e587097859bfdd8760b3bc48a49f393a7c1ff3159abde0afb08c480c0
title: Add Health Cloud Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_adding_new_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_adding_new_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7284ada08a729d3f649744b778a77bb9c45e46651fd850d50be3a9d6ef5da40
description: You can add internal Salesforce users one at a time or in batches of up to 10 users.
products:
  - Health
release: "264"
---
# Add Health Cloud Users

You can add internal Salesforce users one at a time or in batches of up to 10 users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Click **New User** to add a single user.
3. Enter a first name, last name, email, and a unique username in the form of an email address.
    
    Your username must be unique across all Salesforce orgs, including trial and Sandbox orgs.
4. Select a user license and a profile. For example, select Salesforce as the user license and Standard User as the profile.
    
    The user license determines the available profiles. A profile specifies the user’s minimum permissions and access settings.
5. Select **Service Cloud User** to assign the Service Cloud User feature license to users who need access to Salesforce consoles for service.
6. To email a login name and temporary password to each new user, select **Generate new password and notify user immediately**.
7. Specify more details for the user as needed.
8. Save your changes.

#### See Also

- [_Salesforce Help:_ Add Multiple Users](https://help.salesforce.com/s/articleView?id=platform.users_adding_multiple.htm&type=5&language=en_US)