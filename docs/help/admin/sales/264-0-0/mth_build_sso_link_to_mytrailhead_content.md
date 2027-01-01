---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2364fe5edfb306abf9f44b8414433deae04b67fc5044b501001bfe9182ab6e5
title: Create SSO Links to Enablement Site Content (Trailblazer.me)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mth_build_sso_link_to_mytrailhead_content.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mth_build_sso_link_to_mytrailhead_content.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7737ffce7b7ad4dae228675169bbd38f94f70d76ef4523e7a4c1515bbe089a8
description: If your enablement site’s authentication provider is Trailblazer.me (TBID), by default your users must log in with their TBID credentials to access your site. You can give users one-click access to your site by creating links that incorporate single sign-on (SSO).
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Create SSO Links to Enablement Site Content (Trailblazer.me)

If your enablement site’s authentication provider is Trailblazer.me (TBID), by default your users must log in with their TBID credentials to access your site. You can give users one-click access to your site by creating links that incorporate single sign-on (SSO).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3809e63">User Roles and
              Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d3809e63 ">
              <strong>Enablement Site User Roles</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3809e63 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d3809e63 ">This topic supports these enablement site roles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3809e63 ">Salesforce Admins</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d3809e63 ">
              <strong>Required System Permissions</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3809e63 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d3809e63 ">To access content on your enablement site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3809e63 ">Permission to access at least one content collection</td>

          </tr>
        </tbody>
      </table>

Let's say that you work at the Pure Aloe company, and you want to give users one-click access to a module titled Demo Design. Start with the public URL for the module, and then include the necessary relays that authenticate a user and then navigate to the module.

Some parts of an SSO URL that you create depend on whether the link to your enablement site comes from your Salesforce org or from an Experience Cloud site.

1. On your enablement site, find the content that you want to link to. In this example, it’s the Demo Design module.
2. Copy the content’s public URL, such as https://purealoe.my.trailhead.com/content/purealoe/modules/demo-design, to a text file so you can reference it. Divide the URL into two parts, which you use later in this process:
    
    Domain
    
    The part of the URL, after the https:// protocol, that specifies your subdomain name on Trailhead, such as purealoe.my.trailhead.com.
    
    Path
    
    The part of the URL, after the domain, that starts with /content and points to the trail or module that you want to link to, such as /content/purealoe/modules/demo-design.
3. To create an SSO link, start with the https:// protocol and add the online location of the relay service: trailblazer.me.
    
    Here’s your SSO link so far:
    
    ```
    https://trailblazer.me
    ```
4. Add the relay /relay? parameter, which initiates SSO authentication.
    
    ```
    https://trailblazer.me/relay?
    ```
5. Add the community=domain argument, where domain is the domain portion of the original content URL that you copied, such as purealoe.my.trailhead.
    
    Your SSO link so far is:
    
    ```
    https://trailblazer.me/relay?community=purealoe.my.trailhead
    ```
6. Add an ampersand character, and then one of these arguments.
    
    Link is from your Salesforce org
    
    Add &mydomain=MyDomainName, where MyDomainName is your My Domain name, such as purealoe. In this case, your SSO link so far is:
    
    ```
    https://trailblazer.me/relay?community=purealoe.my.trailhead&mydomain=purealoe
    ```
    
    Link is from an Experience Cloud site
    
    Add &communitydomain=ExperienceCloudSiteURL, where ExperienceCloudSiteURL is your Experience Cloud site URL without the https:// protocol, such as https://purealoe.my.site.com/partnercentral. In this case, your SSO link so far is:
    
    ```
    https://trailblazer.me/relay?community=purealoe.my.trailhead&communitydomain=purealoe.my.site.com/partnercentral
    ```
7. Add another ampersand, and then add the &path= argument.
    
    Link is from your Salesforce org
    
    Your SSO link so far is:
    
    ```
    https://trailblazer.me/relay?community=purealoe.my.trailhead&mydomain=purealoe&path=
    ```
    
    Link is from an Experience Cloud site
    
    Your SSO link so far is:
    
    ```
    https://trailblazer.me/relay?community=purealoe.my.trailhead&communitydomain=purealoe.my.site.com/partnercentral&path=
    ```
8. Finally, add the path argument’s value, which is the path portion of the original content URL that you copied, such as /content/purealoe/modules/demo-design.
    
    Link is from your Salesforce org
    
    Your completed SSO link is:
    
    ```
    https://trailblazer.me/relay?community=purealoe.my.trailhead&mydomain=purealoe&path=/content/purealoe/modules/demo-design
    ```
    
    Link is from an Experience Cloud site
    
    Your completed SSO link is:
    
    ```
    https://trailblazer.me/relay?community=purealoe.my.trailhead&communitydomain=purealoe.my.site.com/partnercentral&path=/content/purealoe/modules/demo-design
    ```

#### See Also

- [Enablement Site User Profile](https://help.salesforce.com/s/articleView?id=sales.mth_create_a_mytrailhead_user_profile.htm&release=264.0.0&type=5 "When a user logs in to your enablement site for the first time, the authentication provider that you configured determines whether the user must create a profile to access your site.")
- [Enablement Site User Menu Items](https://help.salesforce.com/s/articleView?id=sales.mth_user_menu.htm&release=264.0.0&type=5 "The menu that appears when a user clicks their avatar contains items for navigating different parts of your enablement site.")
- [API Names for Trails, Modules, and Units](https://help.salesforce.com/s/articleView?id=sales.mth_api_names_on_mytrailhead.htm&release=264.0.0&type=5 "Each content collection, release, trail, module, and unit on your enablement site has its own API name, which is a globally unique ID that references a content path in URLs.")
- [Enable External Learners for Your Enablement Site](https://help.salesforce.com/s/articleView?id=sales.mth_mytrailhead_and_communities.htm&release=264.0.0&type=5 "Enable learners from outside your company as users for your enablement site by linking an Experience Cloud site. For example, guide partners to content that teaches them how to manage leads and opportunities. Or, guide customers to content that teaches them how to use your products.")