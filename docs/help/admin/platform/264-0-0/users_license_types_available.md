---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 413d6109992c532798e617a13250eee846750ed8a2f351d8dc70731f191a4061
title: Standard User Licenses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/users_license_types_available.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.users_license_types_available.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9407a9a75a7dfb6f7d83bd8a24a1f6ae6465234272e7af90919fe564f033f678
description: Standard user licenses provide internal users access to Salesforce. These licenses include the Salesforce and Platform user licenses. Salesforce user licenses are for users who need full access to Salesforce CRM objects and AppExchange apps. Platform user licenses are for users who need access to custom apps but don’t need full access to standard CRM objects.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Standard User Licenses

Standard user licenses provide internal users access to Salesforce. These licenses include the Salesforce and Platform user licenses. Salesforce user licenses are for users who need full access to Salesforce CRM objects and AppExchange apps. Platform user licenses are for users who need access to custom apps but don’t need full access to standard CRM objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Edition requirements vary for each user license type.</td></tr></tbody></table>

## Seat-Based and Login-Based Licenses

The Salesforce Platform and Salesforce Platform Login licenses offer the same access and functionality, but with different pricing options. The Salesforce Platform license is a seat-based license that allows you to purchase one seat per user. This license provides the user full access to the license for an extent of the contract. The Salesforce Platform Login license is for users who need the same access to custom apps, but only on an occasional basis. To use the login-based license, purchase the number of logins to be used during a contract period.

Users who are associated with a login-based license consume one login each time they log into Salesforce. After they’re logged in, they don’t consume extra logins if they log in multiple times within the same day.

## Salesforce and Platform User Licenses

Salesforce packages licenses in stock-keeping units (SKUs) to sell to customers. SKUs contain one or more licenses and capabilities. Generally, the name of the SKU and the license match, but not always. For example, the Platform - Login and Dev (10,000 Credits) SKU contains both the Salesforce Platform Login user license and the Salesforce Platform permission set license (PSL). When combined, this user license and PSL allows users who only use Salesforce on occasion, to access Salesforce standard objects.

After they’re purchased, license names (not SKU names) appear in Setup > Company Information. Your Salesforce org also lists licenses that are supported but no longer available for purchase.

To learn which SKU and license combination is the best fit for your business needs or to purchase user licenses, contact your Salesforce account representative. To purchase user licenses, contact your Salesforce account executive.

## Salesforce User Licenses

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20.077972709551652%">
          <col style="width:55.94541910331383%">
          <col style="width:23.9766081871345%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66824e92">License Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66824e95">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66824e98">Available in</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d66824e92 ">
              <samp class="parmname">Salesforce</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d66824e95 ">
              <p>Designed for users who require full access to standard CRM and AppExchange
                apps. Users with this user license are entitled to access any standard or custom
                app.</p>
              <p style="margin-bottom:0;" id="users_license_types_available__SuppStorageLicense"><a name="users_license_types_available__SuppStorageLicense"><!-- --></a>Each license provides more storage for Enterprise,
                Unlimited, and Performance Edition users.</p>
            </td>

            <td data-label="Available in" class="slds-cell-wrap" style="vertical-align:top;" headers="d66824e98 ">All editions</td>

          </tr>
          <tr class="">
            <td data-label="License Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d66824e92 ">
              <samp class="parmname">Knowledge Only User</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d66824e95 ">
              <p>Designed for users who only need access to the Salesforce Knowledge app. This
                license provides access to custom objects, custom tabs, and these standard tabs.</p><a name="users_license_types_available__ul_nt4_wmy_vcc"><!-- --></a>
              <ul id="users_license_types_available__ul_nt4_wmy_vcc">
                <li>Articles</li>

                <li>Article Management</li>

                <li>Chatter</li>

                <li>Files</li>

                <li>Home</li>

                <li>Profile</li>

                <li>Reports</li>

                <li>Custom objects</li>

                <li>Custom tabs</li>

              </ul>
              <p>The Knowledge Only User license includes a Knowledge Only profile that grants
                access to the Articles tab. To view and use the Article Management tab, a user must
                have the Manage Articles permission.</p>
              <p style="margin-bottom:0;">To view articles, a user must have the
                AllowViewKnowledge permission on their profile. But this permission is off for
                default profiles. To give a user the AllowViewKnowledge permission on their
                profile, activate the permission on a cloned profile and assign the cloned profile
                to the user.</p>
            </td>

            <td data-label="Available in" class="slds-cell-wrap" style="vertical-align:top;" headers="d66824e98 "><strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Performance</strong> Editions</td>

          </tr>
          <tr class="">
            <td data-label="License Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d66824e92 ">
              <span id="users_license_types_available__Identity"><a name="users_license_types_available__Identity"><!-- --></a>Identity Only</span>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d66824e95 ">
              <p>Provides extra licenses for employees to access only identity services, such as
                single sign-on (SSO). For example, some of your employees don’t need access to all
                the solutions included with a Salesforce license. But you want these employees to be
                able to sign in to a custom Your Benefits web app directly from your Salesforce org
                by using SSO. You can purchase the Identity Only license for them. This license
                provides access to the same identity services that are included with your other paid
                licenses in the Enterprise, Unlimited, Performance, and Developer Editions.</p>
              <p style="margin-bottom:0;">For
                more information about Salesforce identity services, see <a href="https://help.salesforce.com/articleView?id=identity_overview.htm&amp;language=en_US" target="_blank">Identify Your Users and Manage
                  Access</a>.</p>
            </td>

            <td data-label="Available in" class="slds-cell-wrap" style="vertical-align:top;" headers="d66824e98 ">
              <p><strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Performance</strong>, and <strong>Developer</strong>
                Editions</p>
              <p style="margin-bottom:0;">Ten free Identity user licenses are included with each new
                <strong>Developer</strong> Edition org.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="License Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d66824e92 ">
              <samp class="parmname">External Identity</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d66824e95 ">Access to Salesforce Customer Identity, which enables customers and partners to
              self-register, log in, update their profile, and securely access web and mobile apps
              with a single identity. Plus, you can customize Customer Identity to your specific
              business process and brand by using the power of the Salesforce Platform. For more
              information, see <a href="https://help.salesforce.com/articleView?id=identity_licenses.htm&amp;language=en_US" target="_blank">Salesforce Identity Licenses</a>.</td>

            <td data-label="Available in" class="slds-cell-wrap" style="vertical-align:top;" headers="d66824e98 ">
              <p><strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Performance</strong>, and <strong>Developer</strong>
                Editions</p>
              <p style="margin-bottom:0;">Five free External Identity user licenses are included with each new
                <strong>Developer</strong> Edition org.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="License Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d66824e92 ">Salesforce Integration</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d66824e95 ">
              <p>Grants access to Salesforce data and features only through the API. This
                license is designed for system-to-system integrations. It can’t be used for human
                users that must access Salesforce data or features through any user interface.</p>
              <p style="margin-bottom:0;">For
                more information, see <a href="https://help.salesforce.com/s/articleView?id=platform.integration_user.htm&amp;type=5&amp;language=en_US" target="_blank">Give Integration Users API Only
                  Access</a>.</p>
            </td>

            <td data-label="Available in" class="slds-cell-wrap" style="vertical-align:top;" headers="d66824e98 ">
              <p><strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Performance</strong>, and <strong>Developer</strong>
                Editions</p>
              <p style="margin-bottom:0;">Five Salesforce Integration user licenses are included in each
                <strong>Enterprise</strong>. <strong>Unlimited</strong>, and <strong>Performance</strong> Edition org. One
                Salesforce Integration license is included in each <strong>Developer</strong> Edition
                org.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="License Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d66824e92 ">
              <samp class="parmname">WDC Only User</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d66824e95 ">
              <p>Designed for users who don’t have a Salesforce license and need access to
                WDC.</p>
              <p style="margin-bottom:0;">Chatter must be enabled for WDC features to fully function.</p>
            </td>

            <td data-label="Available in" class="slds-cell-wrap" style="vertical-align:top;" headers="d66824e98 "><strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Performance</strong>,
              and <strong>Developer</strong> Editions</td>

          </tr>
          <tr class="">
            <td data-label="License Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d66824e92 ">Unified Employee</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d66824e95 ">
              <p>Designed for every employee user at your company. Users have access to employee
                agents in Slack and Experience Cloud sites. This license starts with a basic
                employee profile configuration that can be ‌enriched with add-ons, allowing you to
                standardize your licensing and still meet diverse business needs. </p>
              <p>With the
                exception of the Identity user profile, all standard user profiles are restricted
                from being changed to a Unified Employee profile.</p>
              <p style="margin-bottom:0;" dir="ltr">For more
                information, see <a href="https://help.salesforce.com/s/articleView?id=platform.users_license_types_salesforce_unified_employee.htm&amp;type=5&amp;language=en_US" target="_blank">Unified Employee License Details</a>
              </p>
            </td>

            <td data-label="Available in" class="slds-cell-wrap" style="vertical-align:top;" headers="d66824e98 "><strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and
              <strong>Performance</strong> Editions
            </td>

          </tr>
        </tbody>
      </table>

## Platform User Licenses

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20.077972709551652%">
          <col style="width:55.94541910331383%">
          <col style="width:23.9766081871345%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66824e383">License type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66824e386">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66824e389">Available in</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License type" class="slds-cell-wrap" style="vertical-align:top;" headers="d66824e383 ">
              <samp class="parmname">Salesforce Platform</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d66824e386 ">
              <p>Seat-based license, designed for users who need access to custom apps but not
                to standard CRM functionality. Users with this user license can use custom apps
                developed in your organization or installed from AppExchange. <span id="users_license_types_available__appexchange_license_addition"><a name="users_license_types_available__appexchange_license_addition"><!-- --></a>Also, they can access core platform
                  functionality, such as accounts, contacts, reports, dashboards, documents, and
                  custom tabs. These users aren’t entitled to some user permissions and standard
                  apps, including standard tabs and objects, such as forecasts, leads, campaigns,
                  and opportunities.</span> Users with this license can also use Connect
                Offline.</p>
              <p>Users with a Salesforce Platform user license can access all the custom
                apps in your organization and can access the Lightning Console app if
                enabled.</p>
              <p>Each license provides more storage for Enterprise, Unlimited, and
                Performance Edition users.</p>
              <p style="margin-bottom:0;">To view articles, a user must have the
                AllowViewKnowledge permission on their profile. But this permission is off for
                default profiles. To give a user the AllowViewKnowledge permission on their
                profile, activate the permission on a cloned profile and assign the cloned profile
                to the user.</p>
            </td>

            <td data-label="Available in" class="slds-cell-wrap" style="vertical-align:top;" headers="d66824e389 "><strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Performance</strong>, and <strong>Developer</strong>
              Editions</td>

          </tr>
          <tr class="">
            <td data-label="License type" class="slds-cell-wrap" style="vertical-align:top;" headers="d66824e383 ">
              <samp class="parmname">Salesforce Platform Login</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d66824e386 ">
              <p>This license is available October 15, 2024.</p>
              <p>Login-based license, designed
                for users who need occasional access to custom apps but not to standard CRM
                functionality. The Salesforce Platform Login license has the same features and
                functionality as the Salesforce Platform license, but with a flexible, usage-based,
                pricing option instead of a fixed per user/per month cost. For more detailed
                information about which features and functionality are available with this license,
                see <a href="https://help.salesforce.com/s/articleView?id=platform.users_license_types_PUL_PLL.htm&amp;language=en_US" target="_blank">Salesforce Platform License and Salesforce Platform
                  Login License</a>.</p>
              <p dir="ltr">For more detailed information about how the
                Salesforce Platform Login license works, see <a href="https://help.salesforce.com/s/articleView?id=platform.users_license_types_PUL_PLL.htm&amp;language=en_US" target="_blank">Salesforce Platform License and Salesforce
                  Platform Login License</a>. </p>
              <p>Use <a href="https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&amp;language=en_US" target="_blank">Digital Wallet</a> to track daily unique login
                usage of Platform Login and Dev Credits.</p>
              <p style="margin-bottom:0;">You can also monitor your login
                activity by checking the LoginHistory table. In Salesforce Classic, the table is
                in <span class="menucascade"><strong class="uicontrol">Setup</strong> | <strong class="uicontrol">Administer</strong> | <strong class="uicontrol">Manage Users</strong></span>. In Lightning Experience, <span class="menucascade"><strong class="uicontrol">Setup</strong> | <strong class="uicontrol"> Identity</strong></span>. Also, monthly account summary emails are sent to the primary
                billing contact and any other contact who is entitled to receive this information
                from your contract.</p>
            </td>

            <td data-label="Available in" class="slds-cell-wrap" style="vertical-align:top;" headers="d66824e389 "><strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Performance</strong>, and <strong>Developer</strong>
              Editions</td>

          </tr>
          <tr class="">
            <td data-label="License type" class="slds-cell-wrap" style="vertical-align:top;" headers="d66824e383 ">
              <samp class="parmname">Lightning Platform - One App</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d66824e386 ">
              <p>Designed for users who need access to one custom app but not to standard CRM
                functionality. Lightning Platform - One App users are entitled to most of the same
                rights as Salesforce Platform users, plus they have access to an unlimited number of
                custom tabs. But they’re limited to one custom app, which is defined as up to 10
                custom objects. They’re also limited to read-only access of the Accounts and
                Contacts objects. Push Topic object read permission isn’t available. </p>
              <p>Users with
                this license can only view dashboards if the running user also has the same
                license.</p>
              <p>Each license provides an extra 20 MB of data storage and 100 MB of
                file storage, regardless of the Salesforce edition.</p>
              <p style="margin-bottom:0;">To view articles, a user
                must have the AllowViewKnowledge permission on their profile. But this permission
                is off for default profiles. To give a user the AllowViewKnowledge permission on
                their profile, activate the permission on a cloned profile and assign the cloned
                profile to the user.</p>
            </td>

            <td data-label="Available in" class="slds-cell-wrap" style="vertical-align:top;" headers="d66824e389 "><strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td>

          </tr>
          <tr class="">
            <td data-label="License type" class="slds-cell-wrap" style="vertical-align:top;" headers="d66824e383 ">
              <samp class="parmname">Force.com - App Subscription</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d66824e386 ">
              <p>
                <span>Grants users access to a Lightning Platform Light App or Lightning Platform
                  Enterprise App. CRM functionality isn’t included.</span>
              </p>
              <p>A Lightning Platform Light App has up to 10 custom objects and 10 custom tabs,
                has read-only access to accounts and contacts, and supports object-level and
                field-level security. A Lightning Platform Light App can’t use the Bulk API or
                Streaming API.</p>
              <p>A Lightning Platform Enterprise App has up to 10 custom objects and 10 custom
                tabs. It has the permissions of a Lightning Platform Light App, plus it supports
                record-level sharing, can use the Bulk API and Streaming API, and has read/write
                access to accounts and contacts.</p>
              <p>Assign users with this license with a profile or permission set that allows
                access only to 10 custom objects and 10 custom tabs.</p>
              <p>Users with this license can only view dashboards if the running user also has the
                same license.</p>
              <p>Each license provides 20-MB more data storage per user for Enterprise Edition and
                120-MB more data storage per user for Unlimited and Performance Editions, as well
                as 2 GB of file storage regardless of the edition.</p>
              <p style="margin-bottom:0;">To view articles, a user must have the AllowViewKnowledge permission on their
                profile. But this permission is off for default profiles. To give a user the
                AllowViewKnowledge permission on their profile, activate the permission on a
                cloned profile and assign the cloned profile to the user.</p>
            </td>

            <td data-label="Available in" class="slds-cell-wrap" style="vertical-align:top;" headers="d66824e389 "><strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Performance</strong> Editions</td>

          </tr>
          <tr class="">
            <td data-label="License type" class="slds-cell-wrap" style="vertical-align:top;" headers="d66824e383 ">
              <samp class="parmname">Company Community User</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d66824e386 ">
              <p>This license is an internal user license for employee communities. It’s designed
                for users to access custom tabs, Salesforce Files, Chatter (people, groups,
                feeds), and an Experience Cloud site.</p>
              <p>Company Community users have read-only access to Salesforce Knowledge articles.
                They can also:</p><a name="users_license_types_available__ul_lpq_rzd_f2c"><!-- --></a>
              <ul id="users_license_types_available__ul_lpq_rzd_f2c">
                <li>Access up to 10 custom objects and 10 custom tabs</li>

                <li>Use Content, Ideas, Assets, and Identity features</li>

                <li>Use activities, tasks, calendar, and events</li>

                <li>Have access to accounts, contacts, cases, and documents</li>

              </ul>
            </td>

            <td data-label="Available in" class="slds-cell-wrap" style="vertical-align:top;" headers="d66824e389 "><strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Performance</strong>, and <strong>Developer</strong>
              Editions</td>

          </tr>
          <tr class="">
            <td data-label="License type" class="slds-cell-wrap" style="vertical-align:top;" headers="d66824e383 ">
              <samp class="parmname">Developer</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d66824e386 ">
              <p>Designed for users whose role is to build customizations or applications. This
                license provides access to development tools and environments. It comes with one
                Developer sandbox, one scratch org, and access to the Dev Hub. In the production
                org, this license restricts access to standard and custom objects. For example,
                users can’t access the Account object within the Sales app. And because of the
                restriction to custom objects, users can’t be assigned access to custom apps or
                AppExchange apps.</p>
              <p style="margin-bottom:0;">The development environments provide access to Salesforce
                features. With a Developer sandbox, you can use all the features that exist in the
                production org. The org Salesforce admin can create the Developer sandbox that was
                provisioned with the Developer license. A scratch org, which can be configured to
                your specifications by using a scratch org definition file, gives you access to
                features on a trial basis. For example, you can use a scratch org to work with
                Financial Services Cloud or to play with Sales Cloud Einstein features. The
                Developer license provides access to the Dev Hub, enabling users to create scratch
                orgs on a self-service basis.</p>
            </td>

            <td data-label="Available in" class="slds-cell-wrap" style="vertical-align:top;" headers="d66824e389 "><strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Performance</strong> Editions</td>

          </tr>
          <tr class="">
            <td data-label="License type" class="slds-cell-wrap" style="vertical-align:top;" headers="d66824e383 ">
              <samp class="parmname">Salesforce Limited Access - Free</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d66824e386 ">Similar to the Developer license, the Salesforce Limited Access -Free license
              is for users whose role is to build customizations or applications, but this free
              license doesn’t include access to a Developer sandbox, or scratch org. This license
              provides access to development tools and to the Dev Hub. In the production org, this
              license restricts access to standard and custom objects. For example, users can’t
              access the Account object within the Sales app. And because of the restriction to
              custom objects, users can’t be assigned access to custom apps or AppExchange
              apps.</td>

            <td data-label="Available in" class="slds-cell-wrap" style="vertical-align:top;" headers="d66824e389 "><strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Performance</strong> Editions</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [When to Use an Internal or External License](https://help.salesforce.com/s/articleView?id=platform.users_internal_external_license_types.htm&release=264.0.0&type=5 "The Salesforce platform supports multiple use cases and stakeholders, such as employees, partners, brokers, and end customers. Salesforce has built purpose-driven applications and licenses to account for the differences in features, user experiences, sharing requirements, data security, and the needs of various roles. Learn about the various use cases and available licenses to make informed license purchasing decisions.")
- [User Licenses](https://help.salesforce.com/s/articleView?id=platform.users_understanding_license_types.htm&release=264.0.0&type=5 "Every user requires a user license to access Salesforce. Depending on your product, edition, and add-ons, there are various types of user licenses available. See how user licenses work to ensure you’re allocating them appropriately and effectively.")