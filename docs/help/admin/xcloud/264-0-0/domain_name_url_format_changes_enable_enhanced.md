---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 687b98747223c52f646b65d1e9c3eb3c44f72ad630bada6ad060cbe709c85c72
title: My Domain URL Format Changes with Enhanced Domains Deployment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/domain_name_url_format_changes_enable_enhanced.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.domain_name_url_format_changes_enable_enhanced.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d94241ef904ce2cd40403f261407dddd33853298f13769b737cda68b8e699467
description: Understand how login and application URL formats changed when enhanced domains, the latest version of My Domain, were deployed. These changes apply only to orgs created in June 2022 or earlier.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# My Domain URL Format Changes with Enhanced Domains Deployment

Understand how login and application URL formats changed when enhanced domains, the latest version of My Domain, were deployed. These changes apply only to orgs created in June 2022 or earlier.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and<strong> Developer</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Enhanced domains are the current version of My Domain that meets the latest browser requirements. That feature is enforced and you can’t disable it. The information in this topic is designed to assist customers with testing for the end of non-enhanced redirections. For more information, see [Prepare for the End of Redirections for Non-Enhanced Domains](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_redirections_non_enhanced.htm&release=264.0.0&type=5 "After enhanced domains deployment, your previous non-enhanced host names were redirected. In Winter ’25, Salesforce stopped redirections for legacy (non-enhanced) My Domain URLs in Developer Edition orgs, patch orgs, scratch orgs, Trailhead Playgrounds, and existing sandboxes. Redirections for those legacy URLs stopped in Spring ’26 in all orgs, including production orgs. If your org was created before October 2020, Salesforce also stopped redirections for host names that contained your instance name but not your My Domain. And in Winter ’27, support ends for incorrect instanced URLs in API calls. Review the affected host names and how to test for the end of these redirections.").

With enhanced domains, all application URLs start with your org’s My Domain name. When enhanced domains were deployed, instance names were removed from all My Domain URLs, and package names were removed from some URLs. With no instance names, enhanced My Domain URLs are easier for users to remember and remain stabilized when your org is moved to another Salesforce instance.

To better understand the purpose of each host name type and whether it applies to you, see [My Domain Host Names](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_hostnames.htm&release=264.0.0&type=5 "Understand the purpose of each host name that Salesforce serves for your org.").

## Production Org URL Format Changes

These URL formats changed when enhanced domains were deployed in a production org.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note If you deploy a My Domain in a Developer Edition org, the My Domain name ends in `-dev-ed`. For example: `https://example-dev-ed.my.salesforce.com`. If that org uses partitioned domains, see [Partitioned Domains for Developer Edition Orgs](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_partitioned_domains_de.htm&release=264.0.0&type=5 "Review the login and application domains that Salesforce hosts for Developer Edition orgs with partitioned domains. New Developer Edition and patch orgs are partitioned by default.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:10%">
          <col style="width:70%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67707e132">URL TYPE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67707e135">FORMAT</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67707e138">URL FORMAT</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e132 ">Login</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e135 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e138 ">
              <code><var>MyDomainName</var>.my.salesforce.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e135 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e138 ">This URL didn’t change when enhanced domains were deployed unless
              your My Domain name or suffix also changed as part of that
              deployment.</td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e132 ">Application Page or Tab</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e135 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e138 ">
              <code><var>MyDomainName</var>.my.salesforce.com/<var>pageID</var></code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e135 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e138 ">This URL didn’t change when enhanced domains were deployed unless
              your My Domain name or suffix also changed as part of that
              deployment.</td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e132 ">Content Management System (CMS) public
              channels</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e135 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e138 ">
              <code><var>MyDomainName</var>.cdn.salesforce-experience.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e135 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e138 ">This URL didn’t change when enhanced domains were deployed unless
              your My Domain name or suffix also changed as part of that
              deployment.</td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e132 ">Email tracking (reserved for future use)</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e135 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e138 ">
              <code><var>MyDomainName</var>.my.sfdcopens.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e135 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e138 ">This URL is reserved for future use. No updates are required for
              enhanced domains deployment.</td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e132 ">Lightning</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e135 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e138 ">
              <code><var>MyDomainName</var>.lightning.force.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e135 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e138 ">This URL didn’t change when enhanced domains were deployed unless
              your My Domain name or suffix also changed as part of that
              deployment.</td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e132 ">Experience Cloud sites</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e135 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e138 ">
              <code><var>ExperienceCloudSitesSubdomainName</var>.force.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e135 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e138 ">
              <code><var>MyDomainName</var>.my.site.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e132 ">Lightning Container Component</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e135 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e138 ">
              <code><var>MyDomainName</var>--<var>PackageName</var>.container.lightning.com<sup>1</sup></code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e135 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e138 ">
              <code><var>MyDomainName</var>--<var>PackageName</var>.container.force.com<sup>1</sup></code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e132 ">Salesforce Sites</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e135 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e138 ">
              <code><var>SitesSubdomainName</var>.secure.force.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e135 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e138 ">
              <code><var>MyDomainName</var>.my.salesforce-sites.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e132 ">Salesforce Sites (HTTP only)</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e135 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e138 ">
              <code><var>SitesSubdomainName</var>.force.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e135 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e138 ">
              <code><var>MyDomainName</var>.my.salesforce-sites.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e132 ">Setup Pages</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e135 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e138 ">This URL requires enhanced domains. No updates are required for
              enhanced domains deployment.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e135 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e138 ">
              <code><var>MyDomainName</var>.my.salesforce-setup.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e132 ">Service Cloud Real-Time</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e135 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e138 ">
              <code><var>LiveAgentPool</var>.salesforceliveagent.com
                                </code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e135 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e138 ">This URL didn’t change when enhanced domains were
              deployed.</td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e132 ">Next generation Omni-Channel engagement (examples:
              voice and messaging)</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e135 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e138 ">
              <code><var>MyDomainName</var>.my.salesforce-scrt.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e135 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e138 ">This URL didn’t change when enhanced domains were deployed unless
              your My Domain name or suffix also changed as part of that
              deployment.</td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e132 ">User Content</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e135 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e138 ">
              <code><var>MyDomainName</var>--<var>UniqueID</var>.a.forceusercontent.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e135 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e138 ">
              <code><var>MyDomainName</var>--<var>UniqueID</var>.my.force-user-content.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e132 ">User Content on a Government Cloud org</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e135 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e138 ">
              <code><var>MyDomainName</var>--<var>UniqueID</var>.c.my.force-user-content.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e135 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e138 ">
              <code><var>MyDomainName</var>--<var>UniqueID</var>.gia.force-user-content.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e132 ">User Image (reserved for future use)</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e135 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e138 ">
              <code><var>MyDomainName</var>--<var>UniqueID</var>.file.force-user-content.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e135 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e138 ">This URL is reserved for future use. No updates are required for
              enhanced domains deployment.</td>

          </tr>
        </tbody>
      </table>

If the **Stabilize URLs for Visualforce, Experience Builder, Site.com Studio, and content files** setting was enabled when enhanced domains were deployed, these production formats change.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:10%">
          <col style="width:70%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67707e621">URL TYPE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67707e624">FORMAT</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67707e627">URL FORMAT</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e621 ">Content (Files)</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e624 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e627 ">
              <code><var>MyDomainName</var>--c.documentforce.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e624 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e627 ">
              <code><var>MyDomainName</var>.file.force.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e621 ">Experience Builder</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e624 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e627 ">
              <code><var>MyDomainName</var>.builder.salesforce-communities.com
                                </code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e624 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e627 ">
              <code><var>MyDomainName</var>.builder.salesforce-experience.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e621 ">Experience Builder Live Preview</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e624 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e627 ">
              <code><var>MyDomainName</var>.livepreview.salesforce-communities.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e624 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e627 ">
              <code><var>MyDomainName</var>.live-preview.salesforce-experience.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e621 ">Experience Builder Preview</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e624 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e627 ">
              <code><var>MyDomainName</var>.preview.salesforce-communities.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e624 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e627 ">
              <code><var>MyDomainName</var>.preview.salesforce-experience.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e621 ">Visualforce</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e624 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e627 ">
              <code><var>MyDomainName</var>--<var>PackageName</var>.visualforce.com</code>
              <sup>1</sup>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e624 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e627 ">
              <code><var>MyDomainName</var>--<var>PackageName</var>.vf.force.com</code>
              <sup>1</sup>
            </td>

          </tr>
        </tbody>
      </table>

If the **Stabilize URLs for Visualforce, Experience Builder, Site.com Studio, and content files** setting wasn’t enabled when enhanced domains were deployed, these production URL formats change.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:10%">
          <col style="width:70%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67707e825">URL TYPE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67707e828">FORMAT</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67707e831">URL FORMAT</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e825 ">Content (Files) in a non-Hyperforce org</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e828 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e831 ">
              <code><var>MyDomainName</var>--c.<var>InstanceName</var>.content.force.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e828 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e831 ">
              <code><var>MyDomainName</var>.file.force.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e825 ">Content (Files) in a Hyperforce org</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e828 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e831 ">
              <code><var>MyDomainName</var>--c.<var>InstanceName</var>.content.sfdc-<var>HyperforceInstanceName</var>.force.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e828 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e831 ">
              <code><var>MyDomainName</var>.file.force.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e825 ">Experience Builder in a non-Hyperforce org</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e828 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e831 ">
              <code><var>MyDomainName</var>--sitestudio.<var>InstanceName</var>.force.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e828 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e831 ">
              <code><var>MyDomainName</var>.builder.salesforce-experience.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e825 ">Experience Builder in a Hyperforce org</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e828 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e831 ">
              <code><var>MyDomainName</var>--sitestudio.<var>InstanceName</var>.sfdc-<var>HyperforceInstanceName</var>.force.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e828 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e831 ">
              <code><var>MyDomainName</var>.builder.salesforce-experience.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e825 ">Experience Builder Live Preview in a non-Hyperforce
              org</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e828 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e831 ">
              <code><var>MyDomainName</var>--livepreview.<var>InstanceName</var>.force.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e828 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e831 ">
              <code><var>MyDomainName</var>.live-preview.salesforce-experience.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e825 ">Experience Builder Live Preview in a Hyperforce
              org</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e828 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e831 ">
              <code><var>MyDomainName</var>--livepreview.<var>InstanceName</var>.sfdc-<var>HyperforceInstanceName</var>.force.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e828 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e831 ">
              <code><var>MyDomainName</var>.live-preview.salesforce-experience.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e825 ">Experience Builder Preview in a non-Hyperforce
              org</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e828 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e831 ">
              <code><var>MyDomainName</var>--sitepreview.<var>InstanceName</var>.force.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e828 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e831 ">
              <code><var>MyDomainName</var>.preview.salesforce-experience.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e825 ">Experience Builder Preview in a Hyperforce
              org</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e828 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e831 ">
              <code><var>MyDomainName</var>--sitepreview.<var>InstanceName</var>.sfdc-<var>HyperforceInstanceName</var>.force.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e828 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e831 ">
              <code><var>MyDomainName</var>.preview.salesforce-experience.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e825 ">Visualforce in a non-Hyperforce org</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e828 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e831 ">
              <code><var>MyDomainName</var>--<var>PackageName</var>.<var>InstanceName</var>.visual.force.com</code>
              <sup>1</sup>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e828 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e831 ">
              <code><var>MyDomainName</var>--<var>PackageName</var>.vf.force.com</code>
              <sup>1</sup>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e825 ">Visualforce in a Hyperforce org in a Hyperforce
              org</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e828 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e831 ">
              <code><var>MyDomainName</var>--<var>PackageName</var>.<var>InstanceName</var>.visual.sfdc-<var>HyperforceInstanceName</var>.force.com</code>
              <sup>1</sup>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e828 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e831 ">
              <code><var>MyDomainName</var>--<var>PackageName</var>.vf.force.com</code>
              <sup>1</sup>
            </td>

          </tr>
        </tbody>
      </table>

1 If your installed package is unmanaged, the package name is `c`.

## Sandbox Org URL Format Changes

These URL formats changed when enhanced domains were deployed in a sandbox.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:10%">
          <col style="width:70%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67707e1254">URL TYPE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67707e1257">FORMAT</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67707e1260">URL FORMAT</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e1254 ">Login</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1257 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1260 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>.my.salesforce.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1257 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1260 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>.sandbox.my.salesforce.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e1254 ">Application Page or Tab</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1257 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1260 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>.my.salesforce.com​/<var>PageID</var></code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1257 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1260 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>.sandbox.my.salesforce.com​/<var>PageID</var></code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e1254 ">Email tracking (reserved for future use)</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1257 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1260 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>.sandbox.my.sfdcopens.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1257 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1260 ">This URL is reserved for future use. No updates are required for
              enhanced domains deployment.</td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e1254 ">Experience Cloud sites</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1257 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1260 ">
              <code><var>SandboxName</var>-<var>ExperienceCloudSitesSubdomainName</var>.<var>InstanceName</var>.force.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1257 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1260 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>.sandbox.my.site.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e1254 ">My Domain Login (old format)</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1257 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1260 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>.<var>InstanceName</var>.my.salesforce.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1257 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1260 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>.sandbox.my.salesforce.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e1254 ">Lightning</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1257 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1260 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>.lightning.force.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1257 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1260 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>.sandbox.lightning.force.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e1254 ">Lightning Container Component</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1257 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1260 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>--<var>PackageName</var>.container.lightning.com</code>
              <sup>1</sup>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1257 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1260 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>--<var>PackageName</var>.sandbox.container.force.com</code>
              <sup>1</sup>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e1254 ">Salesforce Sites</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1257 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1260 ">
              <code><var>SandboxName</var>-<var>SitesSubdomainName</var>.<var>InstanceName</var>.force.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1257 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1260 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>.sandbox.my.salesforce-sites.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e1254 ">Setup Pages</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1257 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1260 ">This URL requires enhanced domains. No updates are required for
              enhanced domains deployment.</td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1257 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1260 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>.sandbox.my.salesforce-setup.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e1254 ">Service Cloud Real-Time</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1257 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1260 ">
              <code><var>LiveAgentPool</var>.salesforceliveagent.com
                                </code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1257 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1260 ">This URL didn’t change with enhanced domains deployment.</td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e1254 ">Next generation Omni-Channel engagement (examples:
              voice and messaging)</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1257 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1260 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>.my.salesforce-scrt.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1257 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1260 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>.sandbox.my.salesforce-scrt.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e1254 ">User Content</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1257 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1260 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>--<var>UniqueID</var>.b.forceusercontent.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1257 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1260 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>--<var>UniqueID</var>.sandbox.my.force-user-content.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e1254 ">User Content on a Government Cloud org</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1257 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1260 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>--<var>UniqueID</var>.c.forceusercontent.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1257 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1260 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>--<var>UniqueID</var>.sandbox.gia.force-user-content.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e1254 ">User Image (reserved for future use)</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1257 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1260 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>--<var>UniqueID</var>.sandbox.file.force-user-content.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1257 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1260 ">This URL is reserved for future use. No updates are required for
              enhanced domains deployment.</td>

          </tr>
        </tbody>
      </table>

If the Stabilize URLs for Visualforce, Experience Builder, Site.com Studio, and content files setting was enabled when enhanced domains were deployed, these sandbox URL formats change.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:10%">
          <col style="width:70%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67707e1814">URL TYPE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67707e1817">FORMAT</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67707e1820">URL FORMAT</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e1814 ">Content (Files)</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1817 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1820 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>--c.documentforce.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1817 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1820 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>.sandbox.file.force.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e1814 ">Experience Builder</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1817 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1820 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>.builder.salesforce-communities.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1817 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1820 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>.sandbox.builder.salesforce-experience.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e1814 ">Experience Builder Live Preview</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1817 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1820 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>.livepreview.salesforce-communities.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1817 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1820 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>.sandbox.live-preview.salesforce-experience.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e1814 ">Experience Builder Preview</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1817 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1820 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>.preview.salesforce-communities.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1817 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1820 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>.sandbox.preview.salesforce-experience.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e1814 ">Visualforce</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1817 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1820 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>--<var>PackageName</var>.visualforce.com</code>
              <sup>1</sup>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1817 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e1820 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>--<var>PackageName</var>.sandbox.vf.force.com</code>
              <sup>1</sup>
            </td>

          </tr>
        </tbody>
      </table>

If the Stabilize URLs for Visualforce, Experience Builder, Site.com Studio, and content files setting wasn’t enabled when enhanced domains were deployed, these sandbox URL formats change.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:10%">
          <col style="width:70%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67707e2046">URL TYPE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67707e2049">FORMAT</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67707e2052">URL FORMAT</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e2046 ">Content (Files) in a non-Hyperforce org</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2049 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2052 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>--c.<var>InstanceName</var>.content.force.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2049 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2052 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>.sandbox.file.force.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e2046 ">Content (Files) in a Hyperforce org</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2049 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2052 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>--c.<var>InstanceName</var>.content.sfdc-<var>HyperforceInstanceName</var>.force.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2049 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2052 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>.sandbox.file.force.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e2046 ">Experience Builder in a non-Hyperforce org</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2049 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2052 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>--sitestudio.<var>InstanceName</var>.force.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2049 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2052 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>.sandbox.builder.salesforce-experience.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e2046 ">Experience Builder in a Hyperforce org</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2049 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2052 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>--sitestudio.<var>InstanceName</var>.sfdc-<var>HyperforceInstanceName</var>.force.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2049 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2052 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>.sandbox.builder.salesforce-experience.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e2046 ">Experience Builder Live Preview in a non-Hyperforce
              org</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2049 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2052 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>--livepreview.<var>InstanceName</var>.force.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2049 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2052 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>.sandbox.live-preview.salesforce-experience.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e2046 ">Experience Builder Live Preview in a Hyperforce
              org</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2049 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2052 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>--livepreview.<var>InstanceName</var>.sfdc-<var>HyperforceInstanceName</var>.force.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2049 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2052 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>.sandbox.live-preview.salesforce-experience.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e2046 ">Experience Builder Preview in a non-Hyperforce
              org</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2049 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2052 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>--sitepreview.<var>InstanceName</var>.force.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2049 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2052 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>.sandbox.preview.salesforce-experience.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e2046 ">Experience Builder Preview in a Hyperforce
              org</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2049 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2052 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>--sitepreview.<var>InstanceName</var>.sfdc-<var>HyperforceInstanceName</var>.force.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2049 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2052 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>.sandbox.preview.salesforce-experience.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e2046 ">Visualforce in a non-Hyperforce org</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2049 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2052 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>--<var>PackageName</var>.<var>InstanceName</var>.visual.force.com</code>
              <sup>1</sup>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2049 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2052 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>--<var>PackageName</var>.sandbox.vf.force.com</code>
              <sup>1</sup>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e2046 ">Visualforce in a Hyperforce org</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2049 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2052 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>--<var>PackageName</var>.<var>InstanceName</var>.visual.sfdc-<var>HyperforceInstanceName</var>.force.com</code>
              <sup>1</sup>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2049 ">New</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2052 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>--<var>PackageName</var>.sandbox.vf.force.com</code>
              <sup>1</sup>
            </td>

          </tr>
        </tbody>
      </table>

1 If your installed package is unmanaged, the package name is `c`.

## Changes to Instanced URLs Without My Domain

If your org was created before October 2020, you didn’t get a My Domain by default. In that case, your users accessed Salesforce with these URLs that contained your instance name or a region identifier but not your My Domain name. These URLs changed when enhanced domains were deployed.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:15%">
          <col style="width:15%">
          <col style="width:70%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67707e2535">URL TYPE</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67707e2538">FORMAT</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d67707e2541">URL FORMAT</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d67707e2535 ">Content (Files)</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2538 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2541 ">
              <code>c.<var>InstanceName</var>.content.force.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2538 ">New in production</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2541 ">
              <code><var>MyDomainName</var>.file.force.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2538 ">New in sandbox</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2541 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>.sandbox.file.force.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d67707e2535 ">Experience Builder (format 1)</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2538 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2541 ">
              <code><var>ExperienceCloudSiteSubdomainName</var>--builder.<var>InstanceName</var>.force.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2538 ">New in production</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2541 ">
              <code><var>MyDomainName</var>.builder.salesforce-experience.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2538 ">New in sandbox</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2541 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>.sandbox.builder.salesforce-experience.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d67707e2535 ">Experience Builder (format 2)</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2538 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2541 ">
              <code>sitestudio.<var>InstanceName</var>.force.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2538 ">New in production</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2541 ">
              <code><var>MyDomainName</var>.builder.salesforce-experience.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2538 ">New in sandbox</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2541 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>.sandbox.builder.salesforce-experience.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d67707e2535 ">Experience Builder Live Preview (format 1)</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2538 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2541 ">
              <code><var>ExperienceCloudSiteSubdomainName</var>--live.<var>InstanceName</var>.force.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2538 ">New in production</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2541 ">
              <code><var>MyDomainName</var>.live-preview.salesforce-experience.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2538 ">New in sandbox</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2541 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>.sandbox.live-preview.salesforce-experience.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d67707e2535 ">Experience Builder Live Preview (format 2)</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2538 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2541 ">
              <code>livepreview.<var>InstanceName</var>.force.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2538 ">New in production</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2541 ">
              <code><var>MyDomainName</var>.live-preview.salesforce-experience.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2538 ">New in sandbox</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2541 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>.sandbox.live-preview.salesforce-experience.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d67707e2535 ">Experience Builder Preview (format 1)</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2538 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2541 ">
              <code><var>ExperienceCloudSiteSubdomainName</var>--preview.<var>InstanceName</var>.force.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2538 ">New in production</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2541 ">
              <code><var>MyDomainName</var>.preview.salesforce-experience.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2538 ">New in sandbox</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2541 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>.sandbox.preview.salesforce-experience.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d67707e2535 ">Experience Builder Preview (format 2)</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2538 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2541 ">
              <code>sitepreview.<var>InstanceName</var>.force.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2538 ">New in production</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2541 ">
              <code><var>MyDomainName</var>.preview.salesforce-experience.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2538 ">New in sandbox</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2541 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>.sandbox.preview.salesforce-experience.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d67707e2535 ">Lightning page</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2538 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2541 ">
              <code><var>InstanceName</var>.lightning.force.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2538 ">New in production</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2541 ">
              <code><var>MyDomainName</var>.lightning.force.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2538 ">New in sandbox</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2541 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>.sandbox.lightning.force.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d67707e2535 ">Next generation Omni-Channel engagement (examples:
              voice and messaging)</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2538 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2541 ">
              <code><var>Region</var>.scrt.sfdc.sh</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2538 ">New in production</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2541 ">
              <code><var>MyDomainName</var>.my.salesforce-scrt.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2538 ">New in sandbox</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2541 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>.sandbox.my.salesforce-scrt.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e2535 ">User Content</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2538 ">Old in production</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2541 ">
              <code><var>InstanceName</var>--<var>UniqueID</var>.a.forceusercontent.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2538 ">New in production</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2541 ">
              <code><var>MyDomainName</var>--<var>UniqueID</var>.my.force-user-content.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d67707e2535 ">User Content in a sandbox</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2538 ">Old in sandbox</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2541 ">
              <code><var>InstanceName</var>--<var>UniqueID</var>.b.forceusercontent.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2538 ">New in sandbox</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2541 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>--<var>UniqueID</var>.sandbox.my.force-user-content.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d67707e2535 ">User Content in a Government Cloud org</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2538 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2541 ">
              <code><var>InstanceName</var>--<var>UniqueID</var>.c.forceusercontent.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2538 ">New in production</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2541 ">
              <code><var>MyDomainName</var>--<var>UniqueID</var>.gia.force-user-content.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2538 ">New in sandbox</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2541 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>--<var>UniqueID</var>.sandbox.gia.force-user-content.com</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="URL TYPE" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d67707e2535 ">Visualforce</td>

            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2538 ">Old</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2541 ">
              <code><var>PackageName</var>.<var>InstanceName</var>.visual.force.com</code>
              <sup>1</sup>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2538 ">New in production</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2541 ">
              <code><var>MyDomainName</var>--<var>PackageName</var>.vf.force.com</code>
              <sup>1</sup>
            </td>

          </tr>
          <tr class="">
            <td data-label="FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2538 ">New in sandbox</td>

            <td data-label="URL FORMAT" class="slds-cell-wrap" style="vertical-align:top;" headers="d67707e2541 ">
              <code><var>MyDomainName</var>--<var>SandboxName</var>--<var>PackageName</var>.sandbox.vf.force.com</code>
              <sup>1</sup>
            </td>

          </tr>
        </tbody>
      </table>

1 If your installed package is unmanaged, the package name is `c`.

#### See Also

- [My Domain](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_overview.htm&release=264.0.0&type=5 "Showcase your company’s brand with a customer-specific subdomain name in your Salesforce org URLs. With My Domain, you can include your company name in your URLs, for example, https://mycompany.my.salesforce.com. With these org-specific URLs, you can set up a custom login page, set a custom login policy, offer single sign-on, and allow users to log in with a social account. My Domain also allows you to work in multiple Salesforce orgs in the same browser at the same time.")
- [What Determines Your URL Formats](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_url_formats_what_determines.htm&release=264.0.0&type=5 "Understand how your My Domain affects the login and application URLs for your Salesforce org, and learn about enhanced domains. Review the impact of stabilizing certain URL formats when you have a My Domain.")
- [Update Your Org for My Domain Changes](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_guidelines.htm&release=264.0.0&type=5 "When you deploy a change your My Domain, your Salesforce org’s login URL and application URLs change. URLs that are dynamically constructed—for example, URLs generated via the DomainCreator Apex class—use the new URLs automatically. However, some Salesforce functionality requires an update to work with your new URLs. Similarly, custom code, your network configuration, and third-party integrations that use the old URLs require updates. To ensure a smooth transition to your new URLs, update references to your old URLs.")
- [Custom Domains](https://help.salesforce.com/s/articleView?id=platform.domain_mgmt.htm&type=5&language=en_US)