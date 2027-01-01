---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7981f30ac29c65f9705cd64596a2d6970f9e01f6012ddcc3fad2883124ef0cd8
title: Choose an Upgrade Path for Insurance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_choose_an_upgrade_path_246.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_choose_an_upgrade_path_246.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cdc011115b18b66eee7a85051e3568a0a7426a5da11826ed1e18025c2755bc89
description: Insurance releases are cumulative. That is, the Winter ’25 major release contains everything from the Summer ’24 major release and all of the contents of the Summer ’24 minor releases. Plus, it has all of the new features and enhancements for Winter ’25.
products:
  - Insurance
release: "264"
---
# Choose an Upgrade Path for Insurance

Insurance releases are cumulative. That is, the Winter ’25 major release contains everything from the Summer ’24 major release and all of the contents of the Summer ’24 minor releases. Plus, it has all of the new features and enhancements for Winter ’25.

The same goes for minor releases. For example, the latest Winter ’25 minor release contains everything in the Winter ’25 major release plus all the enhancements made for all the Winter ’25 minor releases.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_tip.png)

Tip If you're upgrading from one major release back, we recommend that you install just the latest minor release, if one's available. By doing it this way, you get all the features of the latest major release plus all the features of all the minor releases built on the latest major release.

## Example: Upgrade From One Release Back

If you've been keeping up with major release updates, your upgrade path is simple. Install the latest available release, even if it's a minor one. All releases are cumulative, so you get all the latest features.

   
| Current Org | Next Major Release | Available Versions | Upgrades To Do |
| --- | --- | --- | --- |
| Summer ’24 (major or minor release) | Winter ’25 | Winter ’25 major release and minor releases | Winter ’25 (latest minor release) |

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)

Important If you're upgrading from just one major release back (or a minor version of it), don't upgrade to the major release first, and then to a minor release. Skip the major release entirely and upgrade directly to the latest minor release.

![Diagram that shows upgrade from one release back](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/w-z/insurance_winter_25_upgrade_path.png)

## Example: Upgrade From a Winter ‘22 or Earlier Release

If you've skipped several major release upgrades, don't jump straight to the most recent release. First, upgrade to the Spring ‘22 major release, then install the latest available version of the new release.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)

Important You must install the Spring ‘22 release before you upgrade to the latest available release. There are important configuration processes delivered in the Spring '22 release.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d149417e125"> Current Installed Release </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d149417e128"> Release You Want to Upgrade To</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d149417e131"> Upgrades To Do </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Current Installed Release" class="slds-cell-wrap" style="vertical-align:top;" headers="d149417e125 "> Winter ‘22 (major or minor release) </td>

            <td data-label="Release You Want to Upgrade To" class="slds-cell-wrap" style="vertical-align:top;" headers="d149417e128 ">
              <p style="margin-bottom:0;">Winter ’25</p>
            </td>

            <td data-label="Upgrades To Do" class="slds-cell-wrap" style="vertical-align:top;" headers="d149417e131 ">
              <ol>
                <li>Spring ’22 (major release). Complete all the <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_complete_installation_assistant_tasks_manually.htm&amp;release=264.0.0&amp;type=5" title="If you're upgrading from several versions back, you can simplify your upgrade by focusing on changes between releases and by completing certain tasks only one time.">Installation Assistant Tasks</a> labeled for Spring ‘22. </li>

                <li id="insurance_choose_an_upgrade_path_246__uuid-731ad9f4-0dbe-df7d-d589-b8b2c5e4bf86_listitem-idm3303288406924614"><a name="insurance_choose_an_upgrade_path_246__uuid-731ad9f4-0dbe-df7d-d589-b8b2c5e4bf86_listitem-idm3303288406924614"><!-- --></a>Winter ’25 (major release or latest minor release, if one is available). Complete all the <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_complete_installation_assistant_tasks_manually.htm&amp;release=264.0.0&amp;type=5" title="If you're upgrading from several versions back, you can simplify your upgrade by focusing on changes between releases and by completing certain tasks only one time.">Installation Assistant Tasks</a> labeled for Summer ‘22. (There haven't been any new tasks since the Summer ‘22 release). </li>

              </ol>
            </td>

          </tr>
        </tbody>
      </table>

![Diagram that shows upgrades from several releases back.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/w-z/insurance_winter_25_skip_upgrade_path.png)