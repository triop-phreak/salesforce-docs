---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 88560c99edabd60ec0bdf0906bf835a763d1577843d9354e79580634db55ddcb
title: Experience Cloud User Licenses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/users_license_types_communities.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.users_license_types_communities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e07037fd88f2ee9a45baf2777777269d6d812af9981d2611f41abfcb4df32ec
description: "The following licenses are used for external users: Customer Community, Customer Community Plus, Partner Community, External Apps, External Identity, and Channel Account."
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Experience Cloud User Licenses

The following licenses are used for external users: Customer Community, Customer Community Plus, Partner Community, External Apps, External Identity, and Channel Account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_important.png)

Important Experience Cloud sites use community user licenses.

This topic is intended for Salesforce administrators who want to learn more about the differences between the user licenses intended for external users.

Salesforce packages licenses in specific stock keeping units (SKUs) to sell to customers. SKUs contain one or more licenses and capabilities. Generally, the name of the SKU and the license match, but not always. For example, there are two SKUs that sell the Partner Community license: the Partner Relationship Management SKU and the External Apps SKU. While both SKUs sell the Partner Community license, the External Apps SKU offers more platform capacity in the form of custom objects, file and data storage, and APIs.

After they’re purchased, license names (not SKU names) appear in Setup > Company Information.

To learn which SKU and license combination is the best fit for your business needs, contact your Salesforce account executive.

A community license works like a standard Salesforce internal license: external users with a member-based license (that is, a license that is assigned to a specific user) are able to access a community as many times as they want. However, external users don’t have access to the internal org.

The External Identity license is a standalone license that you can buy to deliver identity services, like single sign-on and passwordless login, to your customers and partners. To expand user access and capabilities, you can upgrade your External Identity license to a community license at any time. For more information, see [External Identity License Details](https://help.salesforce.com/articleView?id=users_license_types_external_identity.htm&language=en_US).

## Frequently Asked Questions About External Licenses

## Do I need communities licenses in my org to create Experience Cloud sites?

In Enterprise, Performance, and Unlimited orgs, you can create up to 100 Experience Cloud sites without buying communities licenses. However, you must purchase licenses to use specific templates and functionality. For example, to create sites using the Partner Central template, you must purchase at least one Partner Community license. You must have an active community license in your org to use the Archive Site functionality.

You can have up to 100 Experience Cloud sites in your Salesforce org. Active, inactive, and preview sites, including Visualforce sites, count against this limit.

## Do I need communities licenses in my org to give access to Experience Cloud sites?

There are two types of access to Experiences Cloud sites: authenticated and unauthenticated access. Authenticated users log in to the site, whereas unauthenticated users are considered guest users. Even without community licenses, guest users have some access to your sites (such as to login and error pages). Purchase licenses for external users to allow members to log in or give access to Salesforce objects based on your business needs. Purchasing external licenses also allows you to create external profiles (beyond the guest user profile) to access your sites.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note If a community license contract isn’t renewed and the license is removed from your org, existing members continue to have access to sites they’ve been added to. Deactivate sites that you wish to discontinue to ensure security.

If you intend to use your Experience Cloud site as a public knowledge base for unauthenticated users, you don’t have to purchase community licenses. For example, guest users can access publicly available Experience Cloud site pages to read knowledge articles.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note If your org has legacy portal licenses for authenticated users, you don’t have to purchase or convert to community licenses for your authenticated users. You can use legacy portal licenses for sites created with Experience Cloud.

We highly discourage the use of internal licenses for external use cases. External user licenses are the only licenses suited to securely access an external-facing portal or site.

## Are community licenses associated with users or a site?

Communities licenses are associated with users, not a specific site. If needed, you can move users with these licenses between sites, and users with community licenses can access multiple sites simultaneously. If you have unused licenses, you can assign them to users in any Experience Cloud site in your org.

Here's another way to think about it: Your Experience Cloud site is like an extension of your Salesforce org that allows users (external and internal) to interact and have selected access to data and functionality. A user’s exact access depends on what the license allows.

In addition to supporting communities licenses, Experience Cloud sites support all internal and portal licenses, including existing Customer Portal, Authenticated Website, and partner portal licenses.

Check out [Experience Cloud Sites and Users in Your Salesforce Org](http://salesforce.vidyard.com/watch/5kixavmXPC372dCZ37Z2dv), a quick video about how Salesforce Experiences live in an org, the differences between licenses, and how Salesforce accounts and site users are associated with one another.

## How is a license used in an employee community?

Two underlying licenses support Employee Community licenses—the Salesforce Platform user license and the Company Community for Lightning Platform permission set license. To assign a Lightning Platform Starter or Lightning Platform Plus license to a user, first assign the Salesforce Platform user license. Then assign them the Company Community for Lightning Platform permission set license. (Sometimes, you have to create the permission set before you can assign the license.)

When you upgrade from Lightning Platform Starter license to Lightning Platform Plus license, you get more custom objects, and you don’t have to make changes in Setup. [Lightning Platform and Lightning Platform Plus License Details](https://help.salesforce.com/s/articleView?id=platform.users_license_types_PUL_PLL.htm&release=264.0.0&type=5 "The Lightning Platform and Lightning Platform Plus licenses contain the Salesforce Platform license. The Salesforce Platform license is designed for users who need access to custom apps but not to standard CRM functionality. This license is offered on a fixed per user/per month basis. The Salesforce Platform Login license with the Salesforce Platform permission set license gives users the same functionality and access as the Salesforce Platform license. But with this combination, you have the flexibility to pay per login, instead of paying a fixed amount per user, per month.") has more about what is included with these licenses.

## How are Channel Licenses used?

Channel Licenses are optimized for use with partners, and give you the power to buy a specific number of licenses for your partner accounts. Each partner account with an assigned license is given up to 40 partner users. User licenses are pooled, making it less likely for individual partners to exceed their user limits. More users, beyond the typical 40, can be purchased if necessary.

## How do community licenses compare to legacy portal licenses?

Here’s a quick correlation of the new communities licenses with their older portal counterparts and their main use case.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_important.png)

Important Users who have portal licenses can access your site as long as you include them by adding the profiles or permission sets that they’re associated with to your site. You don’t have to purchase new licenses for them, or swap them for communities licenses.

  
| License Name | Best Used For | Comparable Portal License |
| --- | --- | --- |
| External Apps | Custom digital experiences to engage any external stakeholder, including Brand Engagement and Customer Loyalty. Limited access to CRM objects. The External Apps license can be used with person accounts. | High Volume Customer Portal, Service Cloud Portal, Authenticated Sites Portal |
| Customer Community | Business-to-consumer experiences with large numbers of external users who need access to case objects or knowledge. The Customer Community can be used with person accounts. | High Volume Customer Portal, Service Cloud Portal, Authenticated Sites Portal |
| Customer Community Plus | Business-to-consumer experiences with external users who need access to reports and dashboards and need [standard sharing](https://help.salesforce.com/s/articleView?id=experience.networks_sharing_CRM_data_cheatsheet.htm&type=5&language=en_US). The Customer Community Plus can be used with person accounts. | Customer Portal — Enterprise Administration, Customer Portal Manager Standard, Customer Portal Manager Custom |
| Partner Community | Business-to-business experiences that need access to sales data such as partner relationship management. The Partner Community can’t be used with person accounts. | Gold Partner |
| Channel Account | Business-to-business sites and portals that calculate their usage based on the number of partners instead of the number of individual users. | Gold Partner |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note Different license types can access your Experience Cloud sites. Your site isn’t limited to just one type of license.

## What are login-based licenses?

Each community license can be either a member-based license or a login-based license. To use a login-based license, you first purchase a specific number of logins to be used every month. External users associated with that license consume one login each time they log into a site. However, logging in multiple times during the same day still only consumes one login and, after they’re logged in, switching between sites doesn’t consume extra logins. This type of login is referred to as a daily unique login.

 
| Member-based Licenses | Login-Based Licenses |
| --- | --- |
| Customer Community | Customer Community Login |
| Customer Community Plus | Customer Community Plus Login |
| Partner Community | Partner Community Login |
| External Apps | External Apps Login |
| Channel Account | Channel Account Login |

The ratio between the number of monthly logins you purchase and the number of login licenses that are provisioned in your org is 1–20. For example, if you purchase 1,000 monthly logins, then 20,000 login licenses are provisioned in your org. If you want to assign more than 20,000 login licenses, purchase more logins. Why the large ratio? We want to make sure that you have enough licenses to assign to all the login-based users you potentially create.

The timeout period for a session is configurable up to a maximum of 24 hours.

## How are login overages calculated?

Login overages are calculated over a 12-month period from the start date of the contract. Entitlements roll over from month to month. If you purchase 1,000 monthly logins, you’re entitled to a total of 12,000 annual logins.

In November 2017, we introduced the concept of daily unique logins and beginning on April 1, 2018, they’re used to calculate overages.

## How can you monitor your login consumption?

You can monitor your login consumption checking the LoginHistory table. In Salesforce Classic, the table is in **Setup** | **Administer** | **Manage Users**. In Lightning Experience, **Setup** | **Identity**.

If you want to check your aggregated login consumption for the current month, use the Usage-based Entitlements list. In Salesforce Classic, find it in **Setup** | **Administer** | **Company Information**. In Lightning Experience, it’s in **Setup** | **Company Information**.

 
| Usage-based Entitlement Resource | Description |
| --- | --- |
| Customer Community Logins | The number of logins consumed by external users with a Customer Community Login license during the current period. |
| Power Customer Community Logins | The number of logins consumed by external users with a Customer Community Plus login license during the current period. |
| Partner Community Logins | The number of logins consumed by external users with a Partner Community Login license during the current period. |
| External Apps Logins | The number of logins consumed by external users with an External Apps Login license during the current period. |
| Customer Community Daily Unique Logins | The number of unique daily logins consumed by external users with a Customer Community Login license during the current period. |
| Power Customer Community Daily Unique Logins | The number of unique daily logins consumed by external users with a Customer Community Plus Login license during the current period. |
| Partner Community Daily Unique Logins | The number of unique logins consumed by external users with a Partner Community Login license during the current period. |
| External Apps Daily Unique Logins | The number of unique logins consumed by external users with an External Apps login license during the current period. |

## Is an extra license required to use Experience Builder?

Sites, portals, and communities using a component-based template use Experience Builder to add and edit custom, branded pages. Users with the “Create and Set Up Experiences” permission automatically have full site administrator access to Experience Builder

## Do Experience Cloud sites have user or role limits?

For a standard Experience Cloud site, we recommend using the following license types based on the expected number of users.

 
| License Type | Number of Users Per Org |
| --- | --- |
| Partner Community, Channel Account, or Customer Community Plus | 1+ million |
| Partner Community, Channel Account, or Customer Community Plus with Account Role Optimization (ARO)[1](#fntarg_1) | 10+ million |
| Customer Community or External Apps | 100+ million |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note Experience Cloud can support a larger scale of users per org for any of our license types if your community, site, or portal needs more users. To find out if your site needs an in-depth review, consult with your Salesforce account representative. If so, we can provide [performance recommendations](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_perf_tools.htm&type=5&language=en_US) to ensure your site scales properly to meet your demands.

Some licenses, such as Customer Community Plus and Partner Community, require roles associated with an external user record. An increase in the number of roles in your org degrades performance, so make sure that you don’t use more roles than necessary. The default number of roles used in an org’s portals or communities is 50,000. This limit includes roles associated with all of the organization’s customer portals, partner portals, or communities. When you reach your portal role limit, you can’t create more users. Salesforce emails you when you reach 95% of your limit, so you have time to make adjustments before you run out of roles. To prevent reaching this limit, which can impact performance, review and reduce the number of roles. If you’re expecting a high-volume of users, enable account role optimization (ARO). ARO delays the account role creation process until there’s a second user on an account, and roles become necessary to support sharing data between them. You can also delete unused roles.

If you’ve enabled account role optimization and still require more roles for your site, you can increase the number of roles by designating person account owner power users. Person account owner power users can own a large number of either customer or partner users. They can’t change their role, look up to a parent role, or reparent their role. Person account owner power user objects can't be created if deferred sharing is turned on for your org. Create a PersonAccountOwnerPowerUser object via API. Enter the user ID of the power user and the type of users that they can own, `Customer` or `Partner`.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note Only users at the highest level of a hierarchy can be added to the PersonAccountOwnerPowerUser object.

## Are guest users counted against my licenses?

Not at all! Unauthenticated or guest users who access your Experience Cloud site don’t use up any of your external licenses.

Here are the page view limits for guest users, based on your Salesforce edition. Overages are calculated on a yearly basis. If your growing community exceeds this number of guest user page views, contact your Salesforce account representative to increase your page view limits.

 
| Salesforce Edition | Number of Page Views |
| --- | --- |
| Enterprise Edition | 500,000/month |
| Unlimited Edition | One million/month |

For example, a site set up in an Enterprise Edition org can have up to 6 million page views over the course of a year. Overages will be calculated after the annual limit has been reached. See [Experience Cloud Site Usage Limits](https://help.salesforce.com/articleView?id=limits_communities_sites_limits.htm&language=en_US) for more information about page view and other user limits.

## License Details

By design, the out-of-the-box object permissions of user profiles associated with community licenses are rather restricted. In this table, we outline user profile settings that are available to profiles with Customer Community, Customer Community Plus, Partner Community, External Apps, or Channel Account licenses.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note As a best practice, always clone the standard profile associated with a community license, and change object permissions as needed. If you want to limit the number of cloned profiles, use permission sets to assign object permissions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.051364365971107%">
          <col style="width:16.051364365971107%">
          <col style="width:17.81701444622793%">
          <col style="width:16.693418940609952%">
          <col style="width:16.693418940609952%">
          <col style="width:16.693418940609952%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20042e713">License Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20042e716">External Apps License<a name="fnsrc_2" href="#fntarg_2"><sup>2</sup></a></th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d20042e721">Customer Community License</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d20042e724">Customer Community Plus
              License</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d20042e727">Partner Community License<a name="fnsrc_3" href="#fntarg_3"><sup>3</sup></a></th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d20042e733">Channel Account License</th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20042e739">SKU Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20042e742">Commerce Portals SKU</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d20042e745">Customer Community SKU</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d20042e748">Customer Community Plus SKU</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d20042e751">
              <ul>
                <li>Partner Relationship Management (PRM) SKU </li>

                <li>External Apps SKU</li>

              </ul>
            </th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d20042e764">Channel Account SKU</th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20042e770">Use Case</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d20042e773">B2C</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d20042e776">B2C</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d20042e779">B2B</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d20042e782">B2B</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d20042e786">B2B</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="6" style="vertical-align:top;" headers="d20042e713 d20042e716 d20042e721 d20042e724 d20042e727 d20042e733 d20042e739 d20042e742 d20042e745 d20042e748 d20042e751 d20042e764 d20042e770 d20042e773 d20042e776 d20042e779 d20042e782 d20042e786 ">
              <strong>Salesforce Standard
                Objects</strong>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">Account Contact Relationships (Contacts to Multiple
              Accounts)<a name="fnsrc_4" href="#fntarg_4"><sup>4</sup></a></td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">Accounts</td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Edit</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">Assets</td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;" id="users_license_types_communities__CRU"><a name="users_license_types_communities__CRU"><!-- --></a>Read, Create, Edit</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">Campaigns</td>

            <td data-label="B2C" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">&nbsp;</td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">&nbsp;</td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">&nbsp;</td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, and Edit<a name="fnsrc_5" href="#fntarg_5"><sup>5</sup></a></p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, and Edit<a name="fnsrc_6" href="#fntarg_6"><sup>6</sup></a></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">Cases</td>

            <td data-label="B2C" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read</p>
            </td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p>Read, Create, Edit</p>
              <p style="margin-bottom:0;"><a name="fnsrc_7" href="#fntarg_7"><sup>7</sup></a></p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p>Read, Create, Edit</p>
              <p style="margin-bottom:0;"><a name="fnsrc_8" href="#fntarg_8"><sup>8</sup></a><a name="fnsrc_9" href="#fntarg_9"><sup>9</sup></a></p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p>Read, Create, Edit</p>
              <p style="margin-bottom:0;">
                <a name="fnsrc_10" href="#fntarg_10"><sup>10</sup></a>
                <a name="fnsrc_11" href="#fntarg_11"><sup>11</sup></a>
              </p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">Contacts</td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit </p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">Contracts</td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">Dashboards</td>

            <td data-label="B2C" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">&nbsp;</td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">&nbsp;</td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read Only</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">Documents</td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read Only</p>
            </td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read Only</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read Only</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read Only</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read Only</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">Entitlements</td>

            <td data-label="B2C" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">&nbsp;</td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">External Objects (Salesforce Connect)</td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">Events and Calendar</td>

            <td data-label="B2C" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">&nbsp;</td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p>Read</p>
              <p style="margin-bottom:0;">
                <a name="fnsrc_12" href="#fntarg_12"><sup>12</sup></a>
              </p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p>Read, Create, Edit, Delete</p>
              <p style="margin-bottom:0;">
                <a name="fnsrc_13" href="#fntarg_13"><sup>13</sup></a>
              </p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">Ideas</td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">Leads</td>

            <td data-label="B2C" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">&nbsp;</td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">&nbsp;</td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">&nbsp;</td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">List Views</td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">Notes and Attachments</td>

            <td data-label="B2C" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">&nbsp;</td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p>Exceptions apply</p>
              <p style="margin-bottom:0;">
                <a name="fnsrc_14" href="#fntarg_14"><sup>14</sup></a>
              </p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">Opportunities</td>

            <td data-label="B2C" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">&nbsp;</td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">&nbsp;</td>

            <td data-label="B2B" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">&nbsp;</td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">Orders </td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">Price Books</td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read Only</p>
            </td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read Only</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read Only</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read Only</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read Only</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">Products</td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read Only</p>
            </td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read Only</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read Only</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read Only</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read Only</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">Quotes</td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">Reports<a name="fnsrc_15" href="#fntarg_15"><sup>15</sup></a></td>

            <td data-label="B2C" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">&nbsp;</td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">&nbsp;</td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Create and Manage </p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Create and Manage</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Create and Manage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">Return Orders</td>

            <td data-label="B2C" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">&nbsp;</td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">Salesforce CMS Functionality <a name="fnsrc_16" href="#fntarg_16"><sup>16</sup></a></td>

            <td data-label="B2C" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">&nbsp;</td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">Service Appointment</td>

            <td data-label="B2C" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">&nbsp;</td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

          </tr>

          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">Task</td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">Read Only</td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p>Read, Create, Edit, Delete</p>
              <p style="margin-bottom:0;">
                <a name="fnsrc_17" href="#fntarg_17"><sup>17</sup></a>
              </p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit, Delete</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">Work Order</td>

            <td data-label="B2C" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">&nbsp;</td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">Work Order Line Item</td>

            <td data-label="B2C" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">&nbsp;</td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read, Create, Edit</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="6" style="vertical-align:top;" headers="d20042e713 d20042e716 d20042e721 d20042e724 d20042e727 d20042e733 d20042e739 d20042e742 d20042e745 d20042e748 d20042e751 d20042e764 d20042e770 d20042e773 d20042e776 d20042e779 d20042e782 d20042e786 ">
              <strong>Salesforce Features,
                Capability, and Custom Objects</strong>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">Extra Data Storage</td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">10 MB per user (member-based license)</td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">&nbsp;</td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">
              <p>2 MB per user (member-based license)</p>
              <p style="margin-bottom:0;">1 MB per
                user (login-based license)</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">
              <p>When purchased with the PRM SKU: </p>
              <ul>
                <li>5 MB per user (member-based license)</li>

                <li>1 MB per user (login-based license)</li>

              </ul>
              <p>When purchased with the External Apps SKU:</p>
              <ul>
                <li>45 MB per user (member-based license)</li>

                <li>20 MB per login (login-based license) </li>

              </ul>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">
              <p>5 MB per user (member-based license)</p>
              <p style="margin-bottom:0;">1 MB per
                user (login-based license)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">API Calls per Day (by Org)</td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">
              <ul>
                <li>200 calls per day per user (member-based license)</li>

                <li>400 calls per day per user (login-based license)</li>

              </ul>
            </td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">0</td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">
              <ul>
                <li>200 calls per day per user (member-based license)</li>

                <li>10 calls per day per user (login-based license)</li>

              </ul>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">
              <p>When purchased with the PRM SKU: </p>
              <ul>
                <li>200 calls per day per user (member-based license)</li>

                <li>10 calls per day per user (login-based license)</li>

              </ul>
              <p>When purchased with the External Apps SKU:</p>
              <ul>
                <li>1000 calls per day per user (member-based license)</li>

                <li>400 calls per day per user (login-based license)</li>

              </ul>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">
              <ul>
                <li>200 calls per day per user (member-based license)</li>

                <li>10 calls per day per user (login-based license)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">Chatter (People, Groups, Feeds, Private Messages) </td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">Custom Objects</td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">100
                custom objects per license (custom objects in managed packages
                don’t count towards this limit, as long as they’re made
                publicly available on AppExchange)</p>
            </td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">10
                custom objects per license (custom objects in managed packages
                don’t count towards this limit, as long as they’re made
                publicly available on AppExchange)</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">10
                custom objects per license (custom objects in managed packages
                don’t count towards this limit, as long as they’re made
                publicly available on AppExchange)</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p>When purchased with the PRM SKU: 10 custom objects per
                license</p>
              <p>When purchased with the External Apps SKU: 100
                custom objects per license</p>
              <p style="margin-bottom:0;">Custom objects in managed
                packages don’t count towards this limit, as long as they’re made
                publicly available on AppExchange.</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">10
                custom objects per license (custom objects in managed packages
                don’t count towards this limit, as long as they’re made
                publicly available on AppExchange))</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">Delegated Administration</td>

            <td data-label="B2C" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">&nbsp;</td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">&nbsp;</td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">Einstein Lead Scoring and Einstein Opportunity Scoring<a name="fnsrc_18" href="#fntarg_18"><sup>18</sup></a></td>

            <td data-label="B2C" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">&nbsp;</td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">&nbsp;</td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">&nbsp;</td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">Einstein Sales Emails<a name="fnsrc_19" href="#fntarg_19"><sup>19</sup></a></td>

            <td data-label="B2C" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">&nbsp;</td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">&nbsp;</td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">&nbsp;</td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">&nbsp;</td>

            <td data-label="B2C" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">&nbsp;</td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">&nbsp;</td>

            <td data-label="B2B" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">&nbsp;</td>

            <td data-label="B2B" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">&nbsp;</td>

            <td data-label="B2B" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">Enhanced List Views for Sales objects: Contact Intelligence View, Lead
              Intelligence View, and Pipeline Inspection<a name="fnsrc_20" href="#fntarg_20"><sup>20</sup></a></td>

            <td data-label="B2C" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">&nbsp;</td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">&nbsp;</td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">&nbsp;</td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">Files<a name="fnsrc_21" href="#fntarg_21"><sup>21</sup></a><a name="fnsrc_22" href="#fntarg_22"><sup>22</sup></a></td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Content Libraries aren't available with External Apps
                licenses.</p>
            </td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Content Libraries aren't available with
                Customer Community licenses.</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Create, Read, Edit, Delete</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Create, Read, Edit, Delete</p>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Create, Read, Edit, Delete</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">Knowledge</td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">Market Development Funds</td>

            <td data-label="B2C" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">&nbsp;</td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">&nbsp;</td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">&nbsp;</td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">
              <a href="https://help.salesforce.com/s/articleView?id=experience.networks_sharing_CRM_data_cheatsheet.htm&amp;type=5&amp;language=en_US" target="_blank">Roles and Standard Sharing</a>
            </td>

            <td data-label="B2C" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">&nbsp;</td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">&nbsp;</td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">Sharing Sets<a name="fnsrc_23" href="#fntarg_23"><sup>23</sup></a></td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">Salesforce App</td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">Send Email<a name="fnsrc_24" href="#fntarg_24"><sup>24</sup></a></td>

            <td data-label="B2C" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">&nbsp;</td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">&nbsp;</td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              <a name="fnsrc_25" href="#fntarg_25"><sup>25</sup></a>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">Territory Management</td>

            <td data-label="B2C" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">&nbsp;</td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">&nbsp;</td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">Recognition Badges<a name="fnsrc_26" href="#fntarg_26"><sup>26</sup></a></td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e713 d20042e739 d20042e770 ">Workflow Approvals</td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e716 d20042e742 d20042e773 ">&nbsp;</td>

            <td data-label="B2C" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e721 d20042e745 d20042e776 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              <a name="fnsrc_27" href="#fntarg_27"><sup>27</sup></a>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e724 d20042e748 d20042e779 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e727 d20042e751 d20042e782 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="B2B" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d20042e733 d20042e764 d20042e786 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note Starting with Summer ’13, the Customer Portal user license isn’t available for new orgs. You can create a customer portal using the Customer Account Portal Lightning template in Experience Builder.

Existing orgs using Customer Portal licenses may continue to use their licenses.

If you’re still working with the Customer Portal, see the [Customer Portal Guide](https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/customer_portal_guide.pdf) for more information.

#### See Also

- [User Licenses](https://help.salesforce.com/s/articleView?id=platform.users_understanding_license_types.htm&release=264.0.0&type=5 "Every user requires a user license to access Salesforce. Depending on your product, edition, and add-ons, there are various types of user licenses available. See how user licenses work to ensure you’re allocating them appropriately and effectively.")
- [When to Use an Internal or External License](https://help.salesforce.com/s/articleView?id=platform.users_internal_external_license_types.htm&release=264.0.0&type=5 "The Salesforce platform supports multiple use cases and stakeholders, such as employees, partners, brokers, and end customers. Salesforce has built purpose-driven applications and licenses to account for the differences in features, user experiences, sharing requirements, data security, and the needs of various roles. Learn about the various use cases and available licenses to make informed license purchasing decisions.")
- [Upgrade Experience Cloud User Licenses](https://help.salesforce.com/s/articleView?id=platform.networks_upgrade_licenses.htm&release=264.0.0&type=5 "Upgrading an Experience Cloud user license allows you to give them access to more data within your site. With the right combination of permissions via the user’s new license, profile, role, and permission sets, you can preserve the user’s record and Chatter history.")
- [Create Experience Cloud Site Users](https://help.salesforce.com/s/articleView?id=platform.networks_create_external_users.htm&release=264.0.0&type=5 "Create site users to access Experience Cloud sites.")
- [Authenticated Website User Licenses](https://help.salesforce.com/s/articleView?id=platform.users_license_types_platformportal.htm&release=264.0.0&type=5 "Platform portal users have the Authenticated Website license, which is designed to be used with Salesforce Sites. It gives named sites users unlimited logins to your Platform Portal to access customer support information.")
- [Legacy Portal Licenses](https://help.salesforce.com/s/articleView?id=platform.users_license_types_portal.htm&release=264.0.0&type=5 "The following licenses are used in portals: Gold Partner, Customer Portal Manager Standard, and Customer Portal Manager Custom. These licenses are no longer sold because Partner Portals and Customer Portals are no longer available for orgs that aren’t currently using them. Instead, use Experience Cloud sites.")
- [Salesforce Platform License and Salesforce Platform Login License](https://help.salesforce.com/s/articleView?id=platform.users_license_types_PUL_PLL.htm&release=264.0.0&type=5 "The Lightning Platform and Lightning Platform Plus licenses contain the Salesforce Platform license. The Salesforce Platform license is designed for users who need access to custom apps but not to standard CRM functionality. This license is offered on a fixed per user/per month basis. The Salesforce Platform Login license with the Salesforce Platform permission set license gives users the same functionality and access as the Salesforce Platform license. But with this combination, you have the flexibility to pay per login, instead of paying a fixed amount per user, per month.")

[1](#fnsrc_1) If you're expecting a high-volume of users, we recommend that you enable account role optimization (ARO). From the Spring ’22 release onward, ARO optimization is enabled by default for new orgs. You can also enable it for existing orgs.

[2](#fnsrc_2) The External Apps license can be purchased using a variety of SKUs, including the Commerce Portals SKU. After purchasing the Commerce Portals SKU, you see External Apps licenses in your org. A SKU includes licenses and additional functionality.

[3](#fnsrc_3) The Partner Community license can be purchased using a variety of SKUs, including the External Apps SKU. After purchasing the External Apps SKU, you see Partner Community licenses in your org. A SKU includes licenses and additional functionality.

[4](#fnsrc_4) To view or create relationships between accounts and contacts, you must have “Read” on accounts and contacts. To edit or delete relationships between account and contacts, you must have “Read” on accounts and “Edit” on contacts.

[5](#fnsrc_5) For the Partner Community license, to read, create, and edit campaigns in the user interface, the partner user also needs the “Marketing User” permission. With these permissions, a partner user can: search for and add their contacts or leads as campaign members, access reports on their campaigns, and mass-assign their contacts and leads on a campaign.

[6](#fnsrc_6) For the Channel Account license, to read, create, and edit campaigns in the user interface, the partner user also needs the “Marketing User” permission. With these permissions, a partner user can: search for and add their contacts or leads as campaign members, access reports on their campaigns, and mass-assign their contacts and leads on a campaign.

[7](#fnsrc_7) Depending on external license type, permissions, and context, Salesforce may automatically reset `Case.ContactId` to the logged-in external user’s related contact during case creation in Experience Cloud.

[8](#fnsrc_8) Depending on external license type, permissions, and context, Salesforce may automatically reset `Case.ContactId` to the logged-in external user’s related contact during case creation in Experience Cloud.

[9](#fnsrc_9) Customer Community Plus users can’t change the account or contact on a case they own. The owner of the case must be an internal or Partner Community user to make the change.

[10](#fnsrc_10) Customer Community Plus users can’t change the account or contact on a case they own. The owner of the case must be an internal or Partner Community user to make the change.

[11](#fnsrc_11) Depending on external license type, permissions, and context, Salesforce may automatically reset `Case.ContactId` to the logged-in external user’s related contact during case creation in Experience Cloud.

[12](#fnsrc_12) Customer Community license users can’t add invitees to calendar events.

[13](#fnsrc_13) Customer Community Plus license users can’t add invitees to calendar events.

[14](#fnsrc_14)

Only internal users can create notes and only in Salesforce Classic. Notes appear in the Notes & Attachment section of the record. After a note is created, both internal and Experience Cloud site users can access it. The site user's level of access on the note depends on their level of access on the record.

Both internal and Experience Cloud site users (with Customer Community, Customer Community Plus, and Partner Community licenses) can create Enhanced Notes using the New Note quick action on the record detail page in Experience Builder sites. Notes are available in the Notes related list. Enhanced Notes aren’t available in sites created using Salesforce Tabs + Visualforce.

[15](#fnsrc_15) To create and edit reports, the user also needs the “Create and Customize Reports,” “Report Builder,” and “Edit My Reports” permissions. For more information see, [Set Up Report Management for External Users—Create and Edit Reports](https://help.salesforce.com/apex/HTViewHelpDoc?id=networks_reporting_external_users_report_mgmt.htm&language=en_US). The Customer Community Plus license doesn't include support for report subscriptions.

[16](#fnsrc_16) Functionality includes creating content types, previewing headless content in the site, scheduling headless content, and the Microsites LWR site template and its associated components.

[17](#fnsrc_17) Customer Community Users can’t send email messages via Apex class when the parameter is set to setSaveAsActivity = true.

[18](#fnsrc_18) See editions and license requirements for [Einstein Lead Scoring and Einstein Opportunity Scoring](https://help.salesforce.com/s/articleView?id=ai.einstein_sales_scoring_parent.htm&type=5&language=en_US).

[19](#fnsrc_19) See editions and license requirements for [Einstein Sales Emails for Partners](https://help.salesforce.com/s/articleView?id=slack.salesforce_prm_setup_gen_ai_sales_emails.htm&type=5&language=en_US)

[20](#fnsrc_20) Some Enhanced List View features require Sales Cloud Einstein. See which editions support [Sales Cloud Einstein.](https://help.salesforce.com/s/articleView?id=ai.einstein_sales_productivity_parent.htm&type=5&language=en_US)

[21](#fnsrc_21) Salesforce Files with Chatter enabled lets you share files in a group, feed, and post a file to a record. With Salesforce CRM Content enabled, Files gives you access to Libraries, content deliveries, and file tagging.

[22](#fnsrc_22) Library administrators can manage library permissions to determine the level of access users have to content libraries.

[23](#fnsrc_23) Sharing sets aren’t supported by reports and dashboards. Permission sets can be used in tandem with sharing sets to allow customers to access reports and dashboards.

[24](#fnsrc_24) If Email-to-Case is enabled and the Related Record ID is set as a Case ID by the flow, Customer Community users can't create an EmailMessage record. If Email-to-Case isn’t enabled, the EmailMessage record is created when Enhanced Email is enabled.

[25](#fnsrc_25) Channel Account users can’t see emails in the case feed.

[26](#fnsrc_26) Recognition Badges is only available in Lightning Communities.

[27](#fnsrc_27) Customer Community license holders can submit for approval and can be assigned as the approver, but they can’t be assigned tasks or email alerts via approval workflows.