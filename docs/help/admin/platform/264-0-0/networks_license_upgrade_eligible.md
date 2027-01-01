---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f645594a5d62f33da1bbe5525df596366f9184de5b479ceb0f40f3b636abca8b
title: Experience Cloud Licenses Eligible for Upgrades
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/networks_license_upgrade_eligible.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.networks_license_upgrade_eligible.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dda5990df2611f9998dcfaf9da4b5b3b1f4646ba18b198fb3f6d13088345db2d
description: In general, you can upgrade from most customer licenses to the Customer Community Plus or Partner Community licenses.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Experience Cloud Licenses Eligible for Upgrades

In general, you can upgrade from most customer licenses to the Customer Community Plus or Partner Community licenses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR, Aura, and Visualforce sites</a></td></tr></tbody></table>

Specifically, we support license upgrades for all users where their `UserType` equals `CSPLitePortal` (in the Salesforce API) to `PowerPartner` or `PowerCustomerSuccess`.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note Community licenses are used to access Experience Cloud sites.

You can upgrade the following licenses to the Customer Community Plus or Partner Community licenses.

- Customer Community
- External Identity (enables access to the Salesforce Customer Identity product)
- High Volume Customer Portal
- Overage High Volume Customer Portal
- Authenticated Website User Overage
- Authenticated Website User

There are other customer licenses associated with the `CSPLitePortal` user type that support license upgrades, but with some loss of data access. For example, the user can lose access to some objects they previously had access to, or the new license might not include one or more user permissions available with the previous license. For example, the Modify All Records and View All Records permissions aren’t available with Customer Community Plus or Partner Community licenses.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_warning.png)

Warning

_We strongly recommend that you explore what permissions are affected before you upgrade a user’s license. The user’s new license, profile, role, and permission set assignments should provide at least the same or comparable level of data access as previous assignments._

## Considerations When Upgrading a User’s License

- Self-registration with a Customer Community license is twice as fast as self-registration using a Customer Community Plus license. If your site requires a large number of users to register at a time, configure self-registration to use micro-batching for Customer Community Plus sites.
- The Customer Community Plus and Partner Community licenses require the user to have a role, which imposes a few restrictions. We recommend that you use account role optimization for role-based licenses to help avoid performance and scale issues.
    - An upgrade to a license that requires a role is irreversible.
    - If the user belongs to an account that doesn’t have roles, we create one for you.
    - If the account does have roles and you don’t specify one, we associate the user with the lowest role in the hierarchy: Partner <Account Name> User or Customer <Account Name> User.
    - Users can own up to 50,000 person accounts. If more person accounts are needed, create a Person Account Owner Power User. A Person Account Owner Power User can own more than 50,000 accounts.
- Before upgrading a user to the Partner Community license, enable the user’s account as a partner account. A partner account can be associated with both customer and partner users, so customer users on the same account aren’t affected.
- A license upgrade automatically removes sharing sets, permission sets, and permission set license assignments previously associated with the user.
- License upgrades are subject to most limits that apply to new users, such as the maximum number of licenses and roles in your org and username uniqueness requirements.
- Consider the scale of your org when upgrading your license. For example, a Customer Community license can support 100 million users, whereas a Customer Community Plus license can support 10 million.
- Changes in profiles and permission sets can affect site membership. Ensure that upgraded users have access to the intended Experience Cloud sites.
- We recalculate sharing rules that apply to the upgraded user, for example through their public groups, criteria-based sharing, and record ownership (implicit sharing).
- Users upgraded to the Customer Community Plus are automatically associated with the All Customer Portal Users public group. Similarly, users upgraded to the Partner Community licenses are associated with the All Partner Users public group.

## License Conversion and Upgrade Compatibility

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" id="d61903e196">Original license</th>
            <th scope="colgroup" class="slds-cell-wrap" colspan="3" style="vertical-align:top;" id="d61903e199">Convert to...</th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d61903e205">Customer Community (Named User or Login Based)</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d61903e208">Customer Community Plus (Named User or Login Based)</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d61903e211">Partner Community (Named User or Login Based)</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Customer Community (Named User or Login Based)" class="slds-cell-wrap" style="vertical-align:top;" headers="d61903e196 ">
              <p>Partner</p>
              <p>Gold Partner</p>
              <p>Silver Partner</p>
              <p style="margin-bottom:0;">Bronze Partner</p>
            </td>

            <td data-label="Customer Community Plus (Named User or Login Based)" class="slds-cell-wrap" style="vertical-align:top;" headers="d61903e199 d61903e205 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/crossmark.png" alt="Icon indicating false"></span>
              </p>
              <p>Switching from a partner portal license to a
                Customer Community license results in a loss in functionality.</p>
              <p style="margin-bottom:0;" id="networks_license_upgrade_eligible__AdminRecreateUser"><a name="networks_license_upgrade_eligible__AdminRecreateUser"><!-- --></a>An admin must disable the contact as a Partner User and
                re-enable as a Customer User.</p>
            </td>

            <td data-label="Partner Community (Named User or Login Based)" class="slds-cell-wrap" style="vertical-align:top;" headers="d61903e199 d61903e208 ">
              <p><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/crossmark.png" alt="Icon indicating false"></span></p>
              <p style="margin-bottom:0;">Switching from a partner portal license to a
                Customer Community Plus license results in a loss of functionality.</p>
              <p style="margin-bottom:0;">An admin
                must disable the contact as a Partner User and re-enable as a Customer User.</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61903e199 d61903e211 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
              </p>
              <p style="margin-bottom:0;" id="networks_license_upgrade_eligible__AdminCanChange"><a name="networks_license_upgrade_eligible__AdminCanChange"><!-- --></a>An admin can change the license type and
                profile on the user record.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Customer Community (Named User or Login Based)" class="slds-cell-wrap" style="vertical-align:top;" headers="d61903e196 ">
              <p>Customer Portal Manager Custom</p>
              <p>Customer Portal Manager Standard</p>
              <p>Overage
                Customer Portal Manager Custom</p>
              <p style="margin-bottom:0;">Overage Customer Portal Manager
                Standard</p>
            </td>

            <td data-label="Customer Community Plus (Named User or Login Based)" class="slds-cell-wrap" style="vertical-align:top;" headers="d61903e199 d61903e205 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/crossmark.png" alt="Icon indicating false"></span>
              </p>
              <p>Switching from a customer portal license to a
                Customer Community license results in a loss in functionality.</p>
              <p style="margin-bottom:0;" id="networks_license_upgrade_eligible__AdminRecreateCustUser"><a name="networks_license_upgrade_eligible__AdminRecreateCustUser"><!-- --></a>An admin must disable the contact as a Customer User,
                and then re-enable as a Customer User to create a user record and associate it
                with the new license.</p>
            </td>

            <td data-label="Partner Community (Named User or Login Based)" class="slds-cell-wrap" style="vertical-align:top;" headers="d61903e199 d61903e208 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
              </p>
              <p style="margin-bottom:0;">An admin can convert a Customer Portal Manager Custom,
                Customer Portal Manager Standard, Overage Customer Portal Manager Custom, or
                Overage Customer Portal Manager Standard license (for a named user) to a Customer
                Community Plus license and vice versa, by changing the license type and profile on
                user record.</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61903e199 d61903e211 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/crossmark.png" alt="Icon indicating false"></span>
              </p>
              <p style="margin-bottom:0;" id="networks_license_upgrade_eligible__EnableAsPartnerComm"><a name="networks_license_upgrade_eligible__EnableAsPartnerComm"><!-- --></a>An admin must disable the
                contact as a Customer User, ensure the account is enabled as a Partner Account,
                and then enable the contact as a Partner User.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Customer Community (Named User or Login Based)" class="slds-cell-wrap" style="vertical-align:top;" headers="d61903e196 ">
              <p>External Identity</p>
              <p>High Volume Customer Portal</p>
              <p>Overage High Volume
                Customer Portal</p>
              <p>Authenticated Website User Overage</p>
              <p style="margin-bottom:0;">Authenticated
                Website User</p>
            </td>

            <td data-label="Customer Community Plus (Named User or Login Based)" class="slds-cell-wrap" style="vertical-align:top;" headers="d61903e199 d61903e205 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span> An admin can change the license type and profile on the user
              record.</td>

            <td data-label="Partner Community (Named User or Login Based)" class="slds-cell-wrap" style="vertical-align:top;" headers="d61903e199 d61903e208 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span> An admin can change the license type and profile on the user
              record.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61903e199 d61903e211 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span> An admin can change the license type and profile on the user
              record.</td>

          </tr>
          <tr class="">
            <td data-label="Customer Community (Named User or Login Based)" class="slds-cell-wrap" style="vertical-align:top;" headers="d61903e196 ">Customer Community </td>

            <td data-label="Customer Community Plus (Named User or Login Based)" class="slds-cell-wrap" style="vertical-align:top;" headers="d61903e199 d61903e205 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
              </p>
              <p style="margin-bottom:0;">An admin can convert a Customer Community license (for a named
                user) to a Customer Community Login license and vice versa, by changing the
                license type and profile on user record.</p>
            </td>

            <td data-label="Partner Community (Named User or Login Based)" class="slds-cell-wrap" style="vertical-align:top;" headers="d61903e199 d61903e208 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span> An admin can change the license type and profile on the user
              record.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61903e199 d61903e211 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span> An admin can change the license type and profile on the user
              record.</td>

          </tr>
          <tr class="">
            <td data-label="Customer Community (Named User or Login Based)" class="slds-cell-wrap" style="vertical-align:top;" headers="d61903e196 ">Customer Community Plus</td>

            <td data-label="Customer Community Plus (Named User or Login Based)" class="slds-cell-wrap" style="vertical-align:top;" headers="d61903e199 d61903e205 ">
              <p><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/crossmark.png" alt="Icon indicating false"></span></p>
              <p style="margin-bottom:0;">Switching from a Customer Community Plus license
                to a Customer Community license results in a loss in functionality.</p>
              <p style="margin-bottom:0;">An admin
                must disable the contact as a Customer User, and then re-enable as a Customer User
                to create a user record and associate it with the new license.</p>
            </td>

            <td data-label="Partner Community (Named User or Login Based)" class="slds-cell-wrap" style="vertical-align:top;" headers="d61903e199 d61903e208 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
              </p>
              <p style="margin-bottom:0;">An admin can convert a Customer Community Plus license (for a
                named user) to a Customer Community Plus Login license and vice versa, by changing
                the license type and profile on user record.</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61903e199 d61903e211 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/crossmark.png" alt="Icon indicating false"></span> An admin must disable the contact as a Customer
              User, ensure the account is enabled as a Partner Account, and then enable the
              contact as a Partner User.</td>

          </tr>
          <tr class="">
            <td data-label="Customer Community (Named User or Login Based)" class="slds-cell-wrap" style="vertical-align:top;" headers="d61903e196 ">Partner Community</td>

            <td data-label="Customer Community Plus (Named User or Login Based)" class="slds-cell-wrap" style="vertical-align:top;" headers="d61903e199 d61903e205 ">
              <p><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/crossmark.png" alt="Icon indicating false"></span></p>
              <p style="margin-bottom:0;">Switching from a Partner Community license to a
                Customer Community license results in a loss of functionality.</p>
              <p style="margin-bottom:0;">An admin must
                disable the contact as a Partner User and re-enable as a Customer User.</p>
            </td>

            <td data-label="Partner Community (Named User or Login Based)" class="slds-cell-wrap" style="vertical-align:top;" headers="d61903e199 d61903e208 ">
              <p><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/crossmark.png" alt="Icon indicating false"></span></p>
              <p style="margin-bottom:0;">Switching from a Partner Community license to a
                Customer Community Plus license results in a loss of functionality.</p>
              <p style="margin-bottom:0;">An admin
                must disable the contact as a Partner User and re-enable as a Customer User.</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61903e199 d61903e211 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
              </p>
              <p style="margin-bottom:0;">An admin can convert a Partner Community license (for a named
                user) to a Partner Community Login license and vice versa, by changing the license
                type and profile on the user record.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Customer Community (Named User or Login Based)" class="slds-cell-wrap" style="vertical-align:top;" headers="d61903e196 ">External Apps</td>

            <td data-label="Customer Community Plus (Named User or Login Based)" class="slds-cell-wrap" style="vertical-align:top;" headers="d61903e199 d61903e205 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
              </p>
              <p style="margin-bottom:0;">An admin can convert a Customer Community license (for a named
                user) to a Customer Community Login license and vice versa, by changing the
                license type and profile on user record.</p>
            </td>

            <td data-label="Partner Community (Named User or Login Based)" class="slds-cell-wrap" style="vertical-align:top;" headers="d61903e199 d61903e208 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span> An admin can change the license type and profile on the user
              record.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61903e199 d61903e211 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span> An admin can change the license type and profile on the user
              record.</td>

          </tr>
        </tbody>
      </table>

To upgrade users with other license types, you must deactivate them, create user identities for them, migrate their data over, and associate it with their new user records.