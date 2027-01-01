---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79027246569a5b5266be3ea6d705c9a77747982050248f3763e0906ad852c08d
title: Allowlisted Third-Party Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_facade_uri_allowlist.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_facade_uri_allowlist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c76f00b99fcc39a26d6931ff07bac7fe316332a639c78eb1166c853669be96a
description: You can launch third-party apps using the Consumer Goods Cloud offline mobile app, only if their URI schemes are allowlisted on the iOS platform.
products:
  - Consumer Goods
release: "264"
---
# Allowlisted Third-Party Apps

You can launch third-party apps using the Consumer Goods Cloud offline mobile app, only if their URI schemes are allowlisted on the iOS platform.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

The table lists the third-party apps allowlisted on the iOS platform with information about how to launch them using the Facade.startThirdPartyAsync(url) method.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50103e71">Application Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50103e74">Allowlisted Schemes</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d50103e77">Usage</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Application Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e71 ">Apple maps</td>

            <td data-label="Allowlisted Schemes" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e74 ">maps</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e77 ">Facade.startThirdPartyAsync("maps://")</td>

          </tr>
          <tr class="">
            <td data-label="Application Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e71 ">Augment</td>

            <td data-label="Allowlisted Schemes" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e74 ">augment</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e77 ">Facade.startThirdPartyAsync("augment://")</td>

          </tr>
          <tr class="">
            <td data-label="Application Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e71 ">Datazen</td>

            <td data-label="Allowlisted Schemes" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e74 ">datazen</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e77 ">Facade.startThirdPartyAsync("datazen://")</td>

          </tr>
          <tr class="">
            <td data-label="Application Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e71 ">EasyPicky</td>

            <td data-label="Allowlisted Schemes" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e74 ">easypicky</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e77 ">Facade.startThirdPartyAsync("easypicky://")</td>

          </tr>
          <tr class="">
            <td data-label="Application Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e71 ">Einstein Analytics</td>

            <td data-label="Allowlisted Schemes" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e74 ">sfanalytics</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e77 ">Facade.startThirdPartyAsync("sfanalytics://")</td>

          </tr>
          <tr class="">
            <td data-label="Application Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e71 ">Facebook</td>

            <td data-label="Allowlisted Schemes" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e74 ">fb</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e77 ">Facade.startThirdPartyAsync("fb://")</td>

          </tr>
          <tr class="">
            <td data-label="Application Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e71 ">Google Maps</td>

            <td data-label="Allowlisted Schemes" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e74 ">
              <p>comgooglemaps</p>
              <p>comgooglemaps-x-callback</p>
              <p style="margin-bottom:0;">comgooglemapsurl</p>
            </td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e77 ">Facade.startThirdPartyAsync("comgooglemaps://")</td>

          </tr>
          <tr class="">
            <td data-label="Application Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e71 ">GoSpotCheck</td>

            <td data-label="Allowlisted Schemes" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e74 ">gospotcheck</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e77 ">Facade.startThirdPartyAsync("gospotcheck://")</td>

          </tr>
          <tr class="">
            <td data-label="Application Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e71 ">LinkedIn</td>

            <td data-label="Allowlisted Schemes" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e74 ">linkedin</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e77 ">Facade.startThirdPartyAsync("linkedin://")</td>

          </tr>
          <tr class="">
            <td data-label="Application Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e71 ">&nbsp;</td>

            <td data-label="Allowlisted Schemes" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e74 ">mailto</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e77 ">Facade.startThirdPartyAsync("mailto://")</td>

          </tr>
          <tr class="">
            <td data-label="Application Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e71 ">MicroStrategy Library</td>

            <td data-label="Allowlisted Schemes" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e74 ">dossier</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e77 ">Facade.startThirdPartyAsync("dossier://”)</td>

          </tr>
          <tr class="">
            <td data-label="Application Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e71 ">MS OneDrive</td>

            <td data-label="Allowlisted Schemes" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e74 ">ms-onedrive</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e77 ">Facade.startThirdPartyAsync("ms-onedrive://")</td>

          </tr>
          <tr class="">
            <td data-label="Application Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e71 ">MS Outlook</td>

            <td data-label="Allowlisted Schemes" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e74 ">ms-outlook</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e77 ">Facade.startThirdPartyAsync("ms-outlook://")</td>

          </tr>
          <tr class="">
            <td data-label="Application Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e71 ">MS Powerpoint</td>

            <td data-label="Allowlisted Schemes" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e74 ">ms-powerpoint</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e77 ">Facade.startThirdPartyAsync("ms-powerpoint://")</td>

          </tr>
          <tr class="">
            <td data-label="Application Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e71 ">Planorama</td>

            <td data-label="Allowlisted Schemes" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e74 ">
              <p>pma</p>
              <p style="margin-bottom:0;">pmb</p>
            </td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e77 ">
              <p>Facade.startThirdPartyAsync("pma://")</p>
              <p style="margin-bottom:0;">Facade.startThirdPartyAsync("pmb://")</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Application Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e71 ">Power BI</td>

            <td data-label="Allowlisted Schemes" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e74 ">mspbi</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e77 ">Facade.startThirdPartyAsync("mspbi://app/")</td>

          </tr>
          <tr class="">
            <td data-label="Application Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e71 ">Roambi Analytics</td>

            <td data-label="Allowlisted Schemes" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e74 ">roambi</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e77 ">Facade.startThirdPartyAsync("roambi://")</td>

          </tr>
          <tr class="">
            <td data-label="Application Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e71 ">Salesforce1</td>

            <td data-label="Allowlisted Schemes" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e74 ">salesforce1</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e77 ">Facade.startThirdPartyAsync("salesforce1://")</td>

          </tr>
          <tr class="">
            <td data-label="Application Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e71 ">Salesforce Analytics</td>

            <td data-label="Allowlisted Schemes" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e74 ">sfanalytics</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e77 ">Facade.startThirdPartyAsync("sfanalytics://")</td>

          </tr>
          <tr class="">
            <td data-label="Application Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e71 ">Showpad</td>

            <td data-label="Allowlisted Schemes" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e74 ">showpad</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e77 ">Facade.startThirdPartyAsync("showpad://")</td>

          </tr>
          <tr class="">
            <td data-label="Application Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e71 ">Slack</td>

            <td data-label="Allowlisted Schemes" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e74 ">slack</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e77 ">Facade.startThirdPartyAsync("slack://")</td>

          </tr>
          <tr class="">
            <td data-label="Application Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e71 ">Star PassPRNT</td>

            <td data-label="Allowlisted Schemes" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e74 ">passprnt</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e77 ">Facade.startThirdPartyAsync("passprnt://")</td>

          </tr>
          <tr class="">
            <td data-label="Application Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e71 ">Tableau</td>

            <td data-label="Allowlisted Schemes" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e74 ">tableau</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e77 ">Facade.startThirdPartyAsync("tableau://")</td>

          </tr>
          <tr class="">
            <td data-label="Application Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e71 ">TBW Mobile</td>

            <td data-label="Allowlisted Schemes" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e74 ">tbwmobile</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e77 ">Facade.startThirdPartyAsync("tbwmobile://")</td>

          </tr>
          <tr class="">
            <td data-label="Application Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e71 ">Trax Retail</td>

            <td data-label="Allowlisted Schemes" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e74 ">com.traxretail.traxretail</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e77 ">Facade.startThirdPartyAsync("com.traxretail.traxretail://")</td>

          </tr>
          <tr class="">
            <td data-label="Application Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e71 ">Whatsapp</td>

            <td data-label="Allowlisted Schemes" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e74 ">whatsapp</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e77 ">Facade.startThirdPartyAsync("whatsapp://")</td>

          </tr>
          <tr class="">
            <td data-label="Application Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e71 ">
              <p>Workplace from Meta</p>
              <p style="margin-bottom:0;">(Supported on iOS only)</p>
            </td>

            <td data-label="Allowlisted Schemes" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e74 ">
              <p>fbatwork</p>
              <p style="margin-bottom:0;">fbatworksso</p>
            </td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e77 ">
              <p>Facade.startThirdPartyAsync("fbatwork://")</p>
              <p style="margin-bottom:0;">Facade.startThirdPartyAsync("fbatworksso://”)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Application Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e71 ">Yammer</td>

            <td data-label="Allowlisted Schemes" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e74 ">yammer</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e77 ">Facade.startThirdPartyAsync("https://www.yammer.com/")</td>

          </tr>
          <tr class="">
            <td data-label="Application Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e71 ">Yandex Maps</td>

            <td data-label="Allowlisted Schemes" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e74 ">
              <p>yandexmaps</p>
              <p style="margin-bottom:0;">yandexnavi</p>
            </td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e77 ">
              <p>Facade.startThirdPartyAsync("yandexmaps://")</p>
              <p style="margin-bottom:0;">Facade.startThirdPartyAsync("yandexnavi://")</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Application Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e71 ">Yooba Slides</td>

            <td data-label="Allowlisted Schemes" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e74 ">yoobaviewer</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e77 ">Facade.startThirdPartyAsync("yoobaviewer://")</td>

          </tr>
          <tr class="">
            <td data-label="Application Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e71 ">YouTube</td>

            <td data-label="Allowlisted Schemes" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e74 ">youtube</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d50103e77 ">Facade.startThirdPartyAsync("youtube://")</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note

Salesforce Wave Analytics doesn’t support URL scheme.