---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b4eb16f825034812d928fd7271aca5a3709e8b1ce1620479c5fcc0f51d9eafeb
title: Set Language Options
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/community_builder_multilingual_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.community_builder_multilingual_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 80cd3d0bd13c2978da98e419645c4e33b116283603b0b20d1e34857dae966f55
description: After you add Experience Builder sites languages, you can define separate settings for each language.
products:
  - Experiences
release: "264"
---
# Set Language Options

After you add Experience Builder sites languages, you can define separate settings for each language.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Experience Builder sites accessed through Lightning Experience, Salesforce Classic, and mobile devices, and is available in <strong>Essentials</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d54419e67">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54419e67 ">To customize or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54419e67 ">
              <ul>
                <li>Create and Set Up Experiences AND View Setup and Configuration AND be a member
                  of the site<p>OR</p>
                </li>

                <li>View Setup and Configuration AND be a member of the site AND have appropriate
                  <a href="https://help.salesforce.com/s/articleView?id=experience.networks_access_control_overview.htm&amp;language=en_US" target="_blank">role-based site access</a>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In Experience Builder, click **![Settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_builder_settings.png)** | **Languages**.
2. Under Site Languages, select a language.
3. Update any of the following settings:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d54419e142">Option</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d54419e145">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d54419e142 ">Active</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54419e145 ">If you add a Language Selector component to your active site, this checkbox controls
                  whether the selected language appears in the list. Use this setting to hide a language
                  until you’re ready to release the associated content to your site visitors.</td>

              </tr>
              <tr class="">
                <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d54419e142 ">Fallback Language</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54419e145 ">
                  <p>The fallback language appears when no content is available for the currently
                    selected language. For example, imagine that a site visitor chooses Japanese from the
                    language selector but your site doesn’t have a Japanese translation for that page. In that
                    case, content is shown in the fallback language. </p>
                  <p style="margin-bottom:0;">Only one level of fallback language is
                    supported for LWR sites. For example, if French (Canadian) falls back to French, then
                    your site’s default language is the only fallback language allowed for French.
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d54419e142 ">Display Label</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54419e145 ">You can define a display label for each language. The display label appears in any
                  Language Selector components that you add to your site and in the Experience Builder’s
                  built-in language menu.</td>

              </tr>
            </tbody>
          </table>

#### See Also

- [Add Languages to Your Aura Sites](https://help.salesforce.com/s/articleView?id=experience.community_builder_multilingual_add.htm&release=264.0.0&type=5 "Add the languages that you want your site to support.")
- [Set the Default Language for Your Aura Site](https://help.salesforce.com/s/articleView?id=experience.community_builder_multilingual_default.htm&release=264.0.0&type=5 "The default language is the language that’s used in a site before a user has selected another language. By default, the default language is set to English (US).")