---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 019c074f2d2f11cd2132cbd8629e2a5e589959eda3b8f3f12cb31ee746d7f279
title: Dynamically Add Emoji to a Message
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_gc_dynamically_add_emoji_to_a_message.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_gc_dynamically_add_emoji_to_a_message.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 80cdea2882137a520c1a9281e18927d75d492bee5cdcd84eb92cf63054b96f84
description: To add an emoji dynamically in GroupConnect, use AMPscript. The condition determines which emoji is included in the message.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Dynamically Add Emoji to a Message

To add an emoji dynamically in GroupConnect, use AMPscript. The condition determines which emoji is included in the message.

Refer to the Emoji Values table in this document for a list of values.

## Use AMPscript

AMPscript requires the use of escaped Unicode characters. This example AMPscript block places the escaped Unicode value into a variable that you can use to insert the correct emoji into a GroupConnect message. Include these values in AMPscript to substitute different emojis depending on how you assign the values.

```
%%[
     SET @emoji_001 = '\udbc0\udc78'
     SET @value = '<INSERT A STRING OR LOOKUP() FOR MESSAGE TEXT> {emoji001}' 
     SET @value = REPLACE(@value,'{emoji001}',@emoji_001)
]%%
%%=v(@value)=%%
```

## Emoji Values

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" id="d10516e54">Emoji</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" id="d10516e57">Name</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" id="d10516e60">Escaped Unicode
              Value</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_001.png" alt="emoji_001"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">emoji_001</td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 "> \udbc0\udc78 </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_002.png" alt="emoji_002"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">emoji_002</td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 "> \udbc0\udc79 </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_003.png" alt="emoji_003"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 "> emoji_003 </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 "> \udbc0\udc7a </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_004.png" alt="emoji_004"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 "> emoji_004 </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 "> \udbc0\udc7b </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_005.png" alt="emoji_005"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 "> emoji_005 </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 "> \udbc0\udc7c </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_006.png" alt="emoji_006"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 "> emoji_006 </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 "> \udbc0\udc7d </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_007.png" alt="emoji_007"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 "> emoji_007 </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 "> \udbc0\udc7e </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_008.png" alt="emoji_008"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 "> emoji_008 </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 "> \udbc0\udc8c </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_009.png" alt="emoji_009"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 "> emoji_009 </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 "> \udbc0\udc8d </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_010.png" alt="emoji_010"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_010
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc8e
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_011.png" alt="emoji_011"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_011
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc8f
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_012.png" alt="emoji_012"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_012
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc90
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_013.png" alt="emoji_013"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_013
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc91
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_014.png" alt="emoji_014"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_014
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc92
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_015.png" alt="emoji_015"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_015
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc93
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_016.png" alt="emoji_016"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_016
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc94
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_017.png" alt="emoji_017"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_017
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc95
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_018.png" alt="emoji_018"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_018
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc7f
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_019.png" alt="emoji_019"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_019
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc80
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_020.png" alt="emoji_020"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_020
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc81
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_021.png" alt="emoji_021"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_021
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc82
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_022.png" alt="emoji_022"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_022
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc83
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_023.png" alt="emoji_023"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_023
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc96
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_024.png" alt="emoji)024"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_024
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc97
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_025.png" alt="emoji_025"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_025
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc98
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_026.png" alt="emoji_026"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_026
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc99
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_027.png" alt="emoji_027"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_027
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc9a
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_028.png" alt="emoji_028"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_028
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc9b
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_029.png" alt="emoji_029"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_029
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc9c
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_030.png" alt="emoji_030"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_030
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc9d
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_031.png" alt="emoji_031"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_031
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc9e
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_032.png" alt="emoji_032"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_032
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc84
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_033.png" alt="emoji_033"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_033
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc85
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_034.png" alt="emoji_034"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_034
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc86
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_035.png" alt="emoji_035"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_035
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc87
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_036.png" alt="emoji_036"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_036
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc88
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_037.png" alt="emoji_037"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_037
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc89
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_038.png" alt="emoji_038"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_038
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc8a
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_039.png" alt="emoji_039"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_039
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc8b
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_040.png" alt="emoji_040"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_040
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc9f
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_041.png" alt="emoji_041"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_041
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc01
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_042.png" alt="emoji_042"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_042
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc02
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_043.png" alt="emoji_043"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_043
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc03
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_044.png" alt="emoji_044"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_044
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc04
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_045.png" alt="emoji_045"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_045
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc05
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_046.png" alt="emoji_046"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_046
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc06
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_047.png" alt="emoji_047"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_047
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc07
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_048.png" alt="emoji_048"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_048
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc08
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_049.png" alt="emoji_049"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_049
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc09
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_050.png" alt="emoji_050"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_050
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc0a
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_051.png" alt="emoji_051"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_051
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc0b
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_052.png" alt="emoji_052"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_052
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc0c
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_053.png" alt="emoji_053"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_053
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc0d
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_054.png" alt="emoji_054"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_054
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc0e
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_055.png" alt="emoji_055"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_055
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc0f
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_056.png" alt="emoji_056"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_056
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc10
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_057.png" alt="emoji_057"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_057
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc11
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_058.png" alt="emoji_058"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_058
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc12
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_059.png" alt="emoji_059"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_059
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc13
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_060.png" alt="emoji_060"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_060
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc14
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_061.png" alt="emoji_061"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_061
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc15
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_062.png" alt="emoji_062"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_062
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc16
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_063.png" alt="emoji_063"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_063
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc17
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_064.png" alt="emoji_064"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_064
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc18
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_065.png" alt="emoji_065"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_065
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc19
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_066.png" alt="emoji_066"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_066
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc1a
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_067.png" alt="emoji_067"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_067
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc1b
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_068.png" alt="emoji_068"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_068
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc1c
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_069.png" alt="emoji_069"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_069
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc1d
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_070.png" alt="emoji_070"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_070
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc1e
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_071.png" alt="emoji_071"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_071
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc1f
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_072.png" alt="emoji_072"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_072
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc20
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_073.png" alt="emoji_073"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_073
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc21
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_074.png" alt="emoji_074"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_074
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc22
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_075.png" alt="emoji_075"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_075
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc23
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_076.png" alt="emoji_076"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_076
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc5d
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_077.png" alt="emoji_077"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_077
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc5f
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_078.png" alt="emoji_078"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_078
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc5e
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_079.png" alt="emoji_079"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_079
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udca0
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_080.png" alt="emoji_080"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_080
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udca1
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_081.png" alt="emoji_081"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_081
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc24
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_082.png" alt="emoji_082"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_082
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udca2
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_083.png" alt="emoji_083"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_083
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udca3
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_084.png" alt="emoji_084"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_084
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udca4
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_085.png" alt="emoji_085"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_085
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udca5
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_086.png" alt="emoji_086"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_086
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udca6
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_087.png" alt="emoji_087"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_087
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udca7
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_088.png" alt="emoji_088"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_088
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc26
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_089.png" alt="emoji_089"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_089
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc27
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_090.png" alt="emoji_090"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_090
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc29
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_091.png" alt="emoji_091"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_091
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc2a
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_092.png" alt="emoji_092"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_092
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc2b
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_093.png" alt="emoji_093"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_093
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc2c
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_094.png" alt="emoji_094"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_094
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc2d
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_095.png" alt="emoji_095"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_095
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc2e
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_096.png" alt="emoji_096"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_096
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc2f
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_097.png" alt="7"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_097
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc3a
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_098.png" alt="emoji_098"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_098
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udca8
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_099.png" alt="emoji_099"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_099
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udca9
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_100.png" alt="emoji_100"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_100
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udcaa
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_101.png" alt="emoji_101"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_101
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udcab
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_102.png" alt="emoji_102"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_102
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udcac
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_103.png" alt="emoji_103"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_103
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc33
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_104.png" alt="emoji_104"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_104
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udcad
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_105.png" alt="emoji_105"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_105
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc30
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_106.png" alt="emoji_106"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_106
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc31
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_107.png" alt="emoji_107"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_107
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc32
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_108.png" alt="emoji_108"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_108
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udcae
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_109.png" alt="emoji_109"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_109
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc35
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_110.png" alt="emoji_110"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_110
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc36
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_111.png" alt="emoji_111"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_111
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc39
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_112.png" alt="emoji_112"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_112
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc37
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_113.png" alt="emoji_113"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_113
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc38
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_114.png" alt="emoji_114"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_114
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udcaf
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_115.png" alt="emoji_115"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_115
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udcb0
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_116.png" alt="emoji_116"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_116
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udcb1
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_117.png" alt="emoji_117"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_117
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udcb2
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_118.png" alt="emoji_118"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_118
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udcb3
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_119.png" alt="emoji_119"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_119
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc3b
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_120.png" alt="emoji_120"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_120
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc3c
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_121.png" alt="emoji_121"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_121
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc3d
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_122.png" alt="emoji_122"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_122
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udcb4
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_123.png" alt="emoji_123"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_123
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc40
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_124.png" alt="emoji_124"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_124
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc41
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_125.png" alt="emoji_125"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_125
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc42
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_126.png" alt="emoji_126"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_126
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc43
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_127.png" alt="emoji_127"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_127
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc44
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_128.png" alt="emoji_128"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_128
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc45
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_129.png" alt="emoji_129"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_129
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udcb5
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_130.png" alt="emoji_130"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_130
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc47
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_131.png" alt="emoji_131"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_131
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc49
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_132.png" alt="emoji_132"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_132
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc4a
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_133.png" alt="emoji_13"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_133
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc4b
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_134.png" alt="emoji_134"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_134
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc4c
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_135.png" alt="emoji_135"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_135
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc4d
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_136.png" alt="emoji_136"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_136
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc4e
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_137.png" alt="emoji_137"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_137
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc4f
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_138.png" alt="emoji_138"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_138
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc50
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_139.png" alt="emoji_139"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_139
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc51
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_140.png" alt="emoji_140"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_140
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc53
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_141.png" alt="emoji_141"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_141
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc54
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_142.png" alt="emoji_142"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_142
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc55
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_143.png" alt="emoji_143"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_143
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc56
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_144.png" alt="emoji_144"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_144
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udcb6
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_145.png" alt="emoji_145"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_145
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc57
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_146.png" alt="emoji_146"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_146
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc58
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_147.png" alt="emoji_147"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_147
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc59
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_148.png" alt="emoji_148"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_148
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udcb7
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_149.png" alt="emoji_149"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_149
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc5b
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_150.png" alt="emoji_150"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_150
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc5c
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_151.png" alt="emoji_151"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_151
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc60
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_152.png" alt="emoji_152"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_152
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc61
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_153.png" alt="emoji_153"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_153
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc62
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_154.png" alt="emoji_154"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_154
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udcb8
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_155.png" alt="emoji_155"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_155
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udcb9
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_156.png" alt="emoji_156"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_156
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc64
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_157.png" alt="emoji_151"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_157
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc65
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_158.png" alt="emoji_158"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_158
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc66
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_159.png" alt="emoji_159"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_159
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc67
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_160.png" alt="emoji_160"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_160
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc68
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_161.png" alt="emoji_161"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_161
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc69
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_162.png" alt="emoji_162"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_162
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc6a
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_163.png" alt="emoji_163"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_163
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc6b
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_164.png" alt="emoji_164"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_164
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc6c
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_165.png" alt="emoji_165"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_165
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc6d
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_166.png" alt="emoji_166"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_166
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc6e
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_167.png" alt="emoji_167"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_167
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc6f
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_168.png" alt="emoji_168"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_168
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc70
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_169.png" alt="emoji_169"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_169
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc71
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_170.png" alt="emoji_170"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_170
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc72
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_171.png" alt="emoji_171"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_171
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc73
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_172.png" alt="emoji_172"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_172
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc74
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_173.png" alt="emoji_173"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_173
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc75
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_174.png" alt="emoji_174"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_174
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc76
            </td>

          </tr>
          <tr class="">
            <td data-label="Emoji" class="slds-cell-wrap" style="vertical-align:top;" headers="d10516e54 ">
              <div class="slds-align_absolute-center"><img src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/emoji_175.png" alt="emoji_175"></div>
            </td>

            <td data-label="Name" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e57 ">
              emoji_175
            </td>

            <td data-label="Escaped Unicode Value" class="slds-cell-wrap" style="text-align:center;vertical-align:middle;" headers="d10516e60 ">
              \udbc0\udc77
            </td>

          </tr>
        </tbody>
      </table>