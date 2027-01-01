---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 371be055a4d82e83fba603f80e457522622e6c8348159d5a1eb1834ef7450fa1
title: Field Service Mobile App Updates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_updates_continuous_delivery.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_updates_continuous_delivery.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc66403620d0ef08b627a1b0ec1ba75e28349bff2fe87c6ec4b56f532bfb6aa2
description: Stay in the know about the Field Service mobile app releases. This topic includes information on the mobile app release cadence for major, patch, and daily releases (also known as emergency releases), plus information on testing and beta periods.
products:
  - Field Service
release: "264"
---
# Field Service Mobile App Updates

Stay in the know about the Field Service mobile app releases. This topic includes information on the mobile app release cadence for major, patch, and daily releases (also known as emergency releases), plus information on testing and beta periods.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note For users with the Access Lightning Web Components (LWCs) permission set, you must update the mobile app to ensure LWCs function properly. The app must be no more than two major releases behind the Salesforce platform for the app to continue to work with LWCs. For example, when your org updates to Summer '25, any versions from Summer '24 and earlier will stop working. Note that the Spring '24 release will reach its end of life early with the Winter '25 release. Additionally, you must update the app to the latest major version to access new features or bug fixes.

## Release Maintenance Types

The Field Service mobile app has three types of releases, which align with Salesforce maintenance types: major releases, patch releases, and daily releases. So you can best prepare for changes, here’s a description for each type of release, including the length of their associated beta testing period.

  
| Release Type | Description | Frequency |
| --- | --- | --- |
| Major release | Updates Salesforce Field Service mobile app with new features. The beta period is approximately 30 days. | Three times per year |
| Patch release | Deploys changes and fixes as needed to address significant, but nonemergency, customer impacting issues. The beta period is 7 days. | As needed |
| Daily release (also known as emergency release) | Deploys fixes to emergency customer-impacting issues as needed. No beta period, because daily releases are deployed on an emergency basis. | As needed |

## Mobile Release Calendar and Communication

Here are the approximate dates for the next three major releases and patch releases. Release dates are occasionally delayed to maintain customer trust.

  
| Spring ’27 Release | Beta | Generally Available |
| --- | --- | --- |
| Beta | January 13, 2027 | N/A |
| Major Release (Patch 1) | February 24, 2027 | March 3, 2027 |
| Patch 2 | April 1, 2027 | April 8, 2027 |
| Patch 3 | May 5, 2027 | May 12, 2027 |

  
| Winter ’27 Release | Beta | Generally Available |
| --- | --- | --- |
| Beta | September 2, 2026 | N/A |
| Major Release (Patch 1) | October 7, 2026 | October 14, 2026 |
| Patch 2 | November 11, 2026 | November 18, 2026 |
| Patch 3 | January 6, 2027 | January 13, 2027 |

  
| Summer ’26 Release | Beta | Generally Available |
| --- | --- | --- |
| Beta | May 13, 2026 | N/A |
| Major Release (Patch 1) | June 17, 2026 | June 24, 2026 |
| Patch 2 | July 22, 2026 | July 29, 2026 |
| Patch 3 | August 26, 2026 | September 2, 2026 |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note We deploy major and patch releases over several days to ensure stability. The updates aren’t necessarily available for all users until 7 days after the app becomes generally available.

![Timeline for Field Service Mobile App releases](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/FieldServiceAppReleaseTimeline_updated.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Use the current APK file for emergency installation during beta testing periods, and use the APK file from the previous release for emergency installation during major releases.

And here’s where and when you can find communication about each release.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100248e417">Release Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100248e420">Where</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100248e423">When</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Release Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d100248e417 ">Major release</td>

            <td data-label="Where" class="slds-cell-wrap" style="vertical-align:top;" headers="d100248e420 ">
              <p>Learn more about major releases and new mobile app features in our standard
                Salesforce Field Service <a href="https://help.salesforce.com/s/articleView?id=release-notes.rn_fieldservice_mobile.htm&amp;language=en_US" target="_blank">release notes.</a></p>
              <p style="margin-bottom:0;">You also receive notification through your Trailblazer group.</p>
            </td>

            <td data-label="When" class="slds-cell-wrap" style="vertical-align:top;" headers="d100248e423 ">
              <p style="margin-bottom:0;">Release notes offer a preview of new features approximately two months before the
                release. And you get notification via your Trailblazer group when beta and major
                releases go live.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Release Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d100248e417 ">Patch release</td>

            <td data-label="Where" class="slds-cell-wrap" style="vertical-align:top;" headers="d100248e420 ">Find information about patch releases through the <a href="https://trailhead.salesforce.com/trailblazer-community/groups/0F94S000000GwNLSA0?tab=discussion&amp;sort=LAST_MODIFIED_DATE_DESC" target="_blank">Field Service Mobile Trailblazer</a> group and
              on the <a href="https://help.salesforce.com/s/articleView?id=release-notes.rn_fieldservice_mobile_updates.htm&amp;language=en_US" target="_blank">Field Service Mobile Updates</a> page.</td>

            <td data-label="When" class="slds-cell-wrap" style="vertical-align:top;" headers="d100248e423 ">
              <p>When we identify a need, we inform you. You receive a second announcement when
                the release goes live, approximately 7 days later.</p>
              <p style="margin-bottom:0;">The first announcement includes a brief description of each issue resolved to
                help you focus your testing.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Release Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d100248e417 ">Daily release (emergency)</td>

            <td data-label="Where" class="slds-cell-wrap" style="vertical-align:top;" headers="d100248e420 ">Find information about daily releases through the <a href="https://trailhead.salesforce.com/trailblazer-community/groups/0F94S000000GwNLSA0?tab=discussion&amp;sort=LAST_MODIFIED_DATE_DESC" target="_blank">Field Service Mobile Trailblazer</a>
              group.</td>

            <td data-label="When" class="slds-cell-wrap" style="vertical-align:top;" headers="d100248e423 ">
              <p style="margin-bottom:0;">When we identify a need, we inform you at least a day before a daily release. You
                receive a second announcement when the release goes live.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Testing Best Practices

Test features before they’re generally available by using the [Field Service Mobile Beta and Early Adopters Program](https://help.salesforce.com/s/articleView?id=service.mfs_beta_program_about.htm&language=en_US). If you have issues with a beta version, log a case immediately so that it can be reviewed before the generally available (GA) release.

If you have complex security or compliance requirements and require greater control over what updates go out, you can use Mobile Device Management (MDM).