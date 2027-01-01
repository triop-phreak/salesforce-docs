---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 301fa22a69fc6b22ef3bb747579a46a9f8e12bb69aa9cc536238fd7a65f3b38b
title: Can I use the same domain name for my Salesforce Sites and my Experience Cloud Sites?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/faq_sites_migrate_to_community_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.faq_sites_migrate_to_community_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33c7497bbeae6e303a33b931f11e86ae888a2997d1cc95b22e1dc6d022adcadc
description: With enhanced domains, your Salesforce org’s My Domain name is the subdomain for Salesforce Sites and Experience Cloud sites. If enhanced domains aren’t deployed in your org, you can’t use the same domain name for Salesforce Sites and Experience Cloud sites.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Can I use the same domain name for my Salesforce Sites and my Experience Cloud Sites?

With enhanced domains, your Salesforce org’s My Domain name is the subdomain for Salesforce Sites and Experience Cloud sites. If enhanced domains aren’t deployed in your org, you can’t use the same domain name for Salesforce Sites and Experience Cloud sites.

Here are the URL formats for Experience Cloud sites and Salesforce Sites in orgs with and without enhanced domains.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:14.285714285714285%">
        <col style="width:42.857142857142854%">
        <col style="width:42.857142857142854%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d155071e41">URL Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d155071e44">Format</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d155071e47">Format Without Enhanced Domains</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="URL Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d155071e41 ">Experience Cloud sites</td>

          <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d155071e44 ">
            <code><var>MyDomainName</var>.my.site.com</code>
          </td>

          <td data-label="Format Without Enhanced Domains" class="slds-cell-wrap" style="vertical-align:top;" headers="d155071e47 ">
            <code><var>ExperienceCloudSitesSubdomainName</var>.force.com</code>
          </td>

        </tr>
        <tr class="">
          <td data-label="URL Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d155071e41 ">Salesforce Sites</td>

          <td data-label="Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d155071e44 ">
            <code><var>MyDomainName</var>.my.salesforce-sites.com</code>
          </td>

          <td data-label="Format Without Enhanced Domains" class="slds-cell-wrap" style="vertical-align:top;" headers="d155071e47 ">
            <p>
              <code><var>SitesSubdomainName</var>.secure.force.com</code>
            </p>
            <p>or</p>
            <p style="margin-bottom:0;">
              <code><var>SitesSubdomainName</var>.force.com</code>
            </p>
          </td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Enhanced Domains](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_enhanced.htm&type=5&language=en_US)